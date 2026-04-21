<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'message' => 'No autenticado']);
    exit;
}

echo json_encode([
    'ok' => true,
    'user' => [
        'id' => $_SESSION['user_id'],
        'nombre' => $_SESSION['nombre'] ?? '',
        'role' => $_SESSION['role'] ?? 'cliente',
        'email' => $_SESSION['email'] ?? ''
    ]
]);