<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

require __DIR__ . '/config/db.php';

if (!isset($_SESSION['user_id']) || ($_SESSION['role'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['ok' => false, 'message' => 'Acceso denegado']);
    exit;
}

$totalTickets = $pdo->query("SELECT COUNT(*) AS total FROM tickets")->fetch()['total'];
$activos = $pdo->query("
    SELECT COUNT(*) AS total
    FROM tickets
    WHERE estado NOT IN ('entregado', 'cancelado')
")->fetch()['total'];

$historico = $pdo->query("
    SELECT COUNT(*) AS total
    FROM tickets
    WHERE estado IN ('entregado', 'cancelado')
")->fetch()['total'];

$pendientes = $pdo->query("
    SELECT COUNT(*) AS total
    FROM tickets
    WHERE estado = 'pendiente'
")->fetch()['total'];

$revision = $pdo->query("
    SELECT COUNT(*) AS total
    FROM tickets
    WHERE estado = 'en_revision'
")->fetch()['total'];

$reparados = $pdo->query("
    SELECT COUNT(*) AS total
    FROM tickets
    WHERE estado = 'reparado'
")->fetch()['total'];

$ultimos = $pdo->query("
    SELECT id, cliente_email, cliente_nombre, titulo, estado, created_at
    FROM tickets
    ORDER BY created_at DESC
    LIMIT 8
")->fetchAll();

echo json_encode([
    'ok' => true,
    'stats' => [
        'total' => (int)$totalTickets,
        'activos' => (int)$activos,
        'historico' => (int)$historico,
        'pendientes' => (int)$pendientes,
        'en_revision' => (int)$revision,
        'reparados' => (int)$reparados
    ],
    'latest' => $ultimos
]);