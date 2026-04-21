<?php
header('Content-Type: application/json; charset=utf-8');

$host = 'localhost';
$dbname = 'u872239575_techlan';
$username = 'u872239575_techlan';
$password = 'Tyr-+397erreZ';

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'Error de conexión con la base de datos.'
    ]);
    exit;
}