<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

require __DIR__ . '/config/db.php';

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

if ($ticketId <= 0) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'ID inválido']);
    exit;
}

$stmt = $pdo->prepare("DELETE FROM tickets WHERE id = ?");
$stmt->execute([$ticketId]);

echo json_encode([
    'ok' => true,
    'message' => 'Ticket eliminado correctamente'
]);