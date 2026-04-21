<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

require __DIR__ . '/config/db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'message' => 'No autenticado']);
    exit;
}

$historyStates = ['entregado', 'cancelado'];

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $isHistory = isset($_GET['history']) && $_GET['history'] === '1';

    if ($_SESSION['role'] === 'admin') {
        if ($isHistory) {
            $stmt = $pdo->query("
                SELECT *
                FROM tickets
                WHERE estado IN ('entregado', 'cancelado')
                ORDER BY updated_at DESC
            ");
        } else {
            $stmt = $pdo->query("
                SELECT *
                FROM tickets
                WHERE estado NOT IN ('entregado', 'cancelado')
                ORDER BY created_at DESC
            ");
        }

        $tickets = $stmt->fetchAll();
    } else {
        $userEmail = $_SESSION['email'] ?? '';

        if ($userEmail === '') {
            http_response_code(500);
            echo json_encode(['ok' => false, 'message' => 'No se encontró el email del usuario en sesión']);
            exit;
        }

        if ($isHistory) {
            $stmt = $pdo->prepare("
                SELECT *
                FROM tickets
                WHERE cliente_email = ?
                AND estado IN ('entregado', 'cancelado')
                ORDER BY updated_at DESC
            ");
        } else {
            $stmt = $pdo->prepare("
                SELECT *
                FROM tickets
                WHERE cliente_email = ?
                AND estado NOT IN ('entregado', 'cancelado')
                ORDER BY created_at DESC
            ");
        }

        $stmt->execute([$userEmail]);
        $tickets = $stmt->fetchAll();
    }

    echo json_encode([
        'ok' => true,
        'tickets' => $tickets
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    $titulo = trim($data['titulo'] ?? '');
    $descripcion = trim($data['descripcion'] ?? '');
    $clienteEmail = trim($data['cliente_email'] ?? '');
    $clienteNombre = trim($data['cliente_nombre'] ?? '');

    if ($titulo === '' || $descripcion === '') {
        http_response_code(422);
        echo json_encode(['ok' => false, 'message' => 'Completa título y descripción']);
        exit;
    }

    if ($_SESSION['role'] === 'admin') {
        if ($clienteEmail === '') {
            http_response_code(422);
            echo json_encode(['ok' => false, 'message' => 'El admin debe indicar un correo de cliente']);
            exit;
        }

        if (!filter_var($clienteEmail, FILTER_VALIDATE_EMAIL)) {
            http_response_code(422);
            echo json_encode(['ok' => false, 'message' => 'Correo no válido']);
            exit;
        }
    } else {
        $clienteEmail = $_SESSION['email'] ?? '';
        $clienteNombre = $_SESSION['nombre'] ?? '';

        if ($clienteEmail === '') {
            http_response_code(500);
            echo json_encode(['ok' => false, 'message' => 'No se encontró el email del usuario']);
            exit;
        }
    }

    $stmt = $pdo->prepare("
        INSERT INTO tickets (cliente_email, cliente_nombre, titulo, descripcion, estado)
        VALUES (?, ?, ?, ?, 'pendiente')
    ");
    $stmt->execute([$clienteEmail, $clienteNombre !== '' ? $clienteNombre : null, $titulo, $descripcion]);

    $ticketId = (int)$pdo->lastInsertId();

    $stmt = $pdo->prepare("
        INSERT INTO ticket_updates (ticket_id, admin_id, estado_nuevo, estado_anterior, comentario, actor_nombre)
        VALUES (?, ?, ?, ?, ?, ?)
    ");

    $actorNombre = $_SESSION['nombre'] ?? 'Sistema';
    $adminId = $_SESSION['role'] === 'admin' ? $_SESSION['user_id'] : null;

    $stmt->execute([
        $ticketId,
        $adminId,
        'pendiente',
        null,
        'Ticket creado',
        $actorNombre
    ]);

    echo json_encode([
        'ok' => true,
        'message' => 'Ticket creado correctamente'
    ]);
    exit;
}

http_response_code(405);
echo json_encode(['ok' => false, 'message' => 'Método no permitido']);