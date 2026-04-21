<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

require __DIR__ . '/config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Método no permitido']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true) ?? $_POST;

$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

if ($email === '' || $password === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Completa email y contraseña']);
    exit;
}

$stmt = $pdo->prepare("
    SELECT id, nombre, email, password_hash, role
    FROM users
    WHERE email = ?
    LIMIT 1
");
$stmt->execute([$email]);

$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'message' => 'Credenciales incorrectas']);
    exit;
}

session_regenerate_id(true);
$_SESSION['user_id'] = (int)$user['id'];
$_SESSION['nombre'] = $user['nombre'];
$_SESSION['role'] = $user['role'];
$_SESSION['email'] = $user['email'];

echo json_encode([
    'ok' => true,
    'user' => [
        'id' => (int)$user['id'],
        'nombre' => $user['nombre'],
        'email' => $user['email'],
        'role' => $user['role']
    ]
]);