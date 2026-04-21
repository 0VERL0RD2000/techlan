<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

require __DIR__ . '/config/db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'message' => 'No autenticado']);
    exit;
}

$stmt = $pdo->prepare("
    SELECT id, type, title, message, is_read, related_ticket_id, created_at
    FROM notifications
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT 50
");
$stmt->execute([$_SESSION['user_id']]);

$notifications = $stmt->fetchAll();

$stmtUnread = $pdo->prepare("
    SELECT COUNT(*) as unread_count
    FROM notifications
    WHERE user_id = ? AND is_read = 0
");
$stmtUnread->execute([$_SESSION['user_id']]);
$unread = $stmtUnread->fetch();

echo json_encode([
    'ok' => true,
    'notifications' => $notifications,
    'unread_count' => (int)($unread['unread_count'] ?? 0)
]);