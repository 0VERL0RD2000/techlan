<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

require __DIR__ . '/config/db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'message' => 'No autenticado']);
    exit;
}

$ticketId = (int)($_GET['ticket_id'] ?? 0);

if ($ticketId <= 0) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Ticket no válido']);
    exit;
}

$stmtTicket = $pdo->prepare("SELECT * FROM tickets WHERE id = ? LIMIT 1");
$stmtTicket->execute([$ticketId]);
$ticket = $stmtTicket->fetch();

if (!$ticket) {
    http_response_code(404);
    echo json_encode(['ok' => false, 'message' => 'Ticket no encontrado']);
    exit;
}

if (($_SESSION['role'] ?? '') !== 'admin') {
    $userEmail = $_SESSION['email'] ?? '';
    if ($ticket['cliente_email'] !== $userEmail) {
        http_response_code(403);
        echo json_encode(['ok' => false, 'message' => 'Acceso denegado']);
        exit;
    }
}

$stmt = $pdo->prepare("
    SELECT id, estado_anterior, estado_nuevo, comentario, actor_nombre, created_at
    FROM ticket_updates
    WHERE ticket_id = ?
    ORDER BY created_at ASC
");
$stmt->execute([$ticketId]);
$history = $stmt->fetchAll();

echo json_encode([
    'ok' => true,
    'ticket' => $ticket,
    'history' => $history
]);