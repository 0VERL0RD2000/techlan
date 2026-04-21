<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

require __DIR__ . '/config/db.php';
require __DIR__ . '/sendMail.php';

if (!isset($_SESSION['user_id']) || ($_SESSION['role'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['ok' => false, 'message' => 'Acceso denegado']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Método no permitido']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true) ?? $_POST;

$ticketId = (int)($data['ticket_id'] ?? 0);
$estado = trim($data['estado'] ?? '');
$comentario = trim($data['comentario'] ?? '');

$estadosValidos = [
    'pendiente',
    'en_revision',
    'esperando_pieza',
    'reparado',
    'entregado',
    'cancelado'
];

if ($ticketId <= 0 || !in_array($estado, $estadosValidos, true)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Datos no válidos']);
    exit;
}

$stmtTicket = $pdo->prepare("
    SELECT id, cliente_email, cliente_nombre, titulo, estado
    FROM tickets
    WHERE id = ?
    LIMIT 1
");
$stmtTicket->execute([$ticketId]);
$ticket = $stmtTicket->fetch();

if (!$ticket) {
    http_response_code(404);
    echo json_encode(['ok' => false, 'message' => 'Ticket no encontrado']);
    exit;
}

$estadoAnterior = $ticket['estado'];

$stmt = $pdo->prepare("UPDATE tickets SET estado = ? WHERE id = ?");
$stmt->execute([$estado, $ticketId]);

$actorNombre = $_SESSION['nombre'] ?? 'Administrador';

$stmt = $pdo->prepare("
    INSERT INTO ticket_updates (ticket_id, admin_id, estado_nuevo, estado_anterior, comentario, actor_nombre)
    VALUES (?, ?, ?, ?, ?, ?)
");
$stmt->execute([
    $ticketId,
    $_SESSION['user_id'],
    $estado,
    $estadoAnterior,
    $comentario,
    $actorNombre
]);

$estadoLabel = [
    'pendiente' => 'Pendiente',
    'en_revision' => 'En revisión',
    'esperando_pieza' => 'Esperando pieza',
    'reparado' => 'Reparado',
    'entregado' => 'Entregado',
    'cancelado' => 'Cancelado'
];

$title = 'Actualización de ticket';
$message = 'Tu ticket "' . $ticket['titulo'] . '" ha cambiado a estado: ' . ($estadoLabel[$estado] ?? $estado) . '.';

if ($comentario !== '') {
    $message .= ' Comentario: ' . $comentario;
}

$stmt = $pdo->prepare("
    INSERT INTO notifications (user_id, type, title, message, is_read, related_ticket_id)
    SELECT id, 'ticket_update', ?, ?, 0, ?
    FROM users
    WHERE email = ?
");
$stmt->execute([
    $title,
    $message,
    $ticketId,
    $ticket['cliente_email']
]);

$html = "
<div style='font-family:Arial;background:#020505;padding:30px;color:#f4f8f4'>
  <div style='max-width:600px;margin:auto;background:#03110a;padding:25px;border-radius:12px;border:1px solid rgba(0,255,140,0.2)'>
    <h2 style='color:#00df71'>Actualización de tu ticket</h2>
    <p>Hola <strong>" . htmlspecialchars($ticket['cliente_nombre'] ?: $ticket['cliente_email']) . "</strong>,</p>
    <p>Tu ticket ha sido actualizado:</p>
    <div style='background:#020808;padding:15px;border-radius:10px;margin:20px 0'>
      <strong>" . htmlspecialchars($ticket['titulo']) . "</strong><br/>
      Estado anterior: <span style='color:#9db6a8'>" . htmlspecialchars($estadoLabel[$estadoAnterior] ?? $estadoAnterior) . "</span><br/>
      Estado nuevo: <span style='color:#00df71'>" . htmlspecialchars($estadoLabel[$estado] ?? $estado) . "</span>
    </div>
";

if ($comentario !== '') {
    $html .= "
    <p><strong>Comentario:</strong></p>
    <p>" . nl2br(htmlspecialchars($comentario)) . "</p>
    ";
}

$html .= "
    <a href='https://tudominio.com/panel'
       style='display:inline-block;margin-top:20px;padding:12px 20px;background:#00df71;color:#000;border-radius:8px;text-decoration:none;font-weight:bold'>
       Ver mi ticket
    </a>
  </div>
</div>
";

sendMail(
    $ticket['cliente_email'],
    $ticket['cliente_nombre'] ?: $ticket['cliente_email'],
    'Actualización de tu ticket - TechLAN',
    $html
);

echo json_encode([
    'ok' => true,
    'message' => 'Estado actualizado correctamente'
]);