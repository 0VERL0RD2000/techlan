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

$nombre = trim($data['nombre'] ?? '');
$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

if ($nombre === '' || $email === '' || $password === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Completa todos los campos']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Correo no válido']);
    exit;
}

if (strlen($password) < 6) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'La contraseña debe tener al menos 6 caracteres']);
    exit;
}

$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);

if ($stmt->fetch()) {
    http_response_code(409);
    echo json_encode(['ok' => false, 'message' => 'Ese correo ya está registrado']);
    exit;
}

$passwordHash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $pdo->prepare("
    INSERT INTO users (nombre, email, password_hash, role)
    VALUES (?, ?, ?, 'cliente')
");
$stmt->execute([$nombre, $email, $passwordHash]);

$userId = (int)$pdo->lastInsertId();

session_regenerate_id(true);
$_SESSION['user_id'] = (int)$user['id'];
$_SESSION['nombre'] = $user['nombre'];
$_SESSION['role'] = $user['role'];
$_SESSION['email'] = $user['email'];

echo json_encode([
    'ok' => true,
    'message' => 'Registro completado',
    'user' => [
        'id' => $userId,
        'nombre' => $nombre,
        'email' => $email,
        'role' => 'cliente'
    ]
]);