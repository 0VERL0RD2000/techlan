<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'message' => 'Método no permitido.'
    ]);
    exit;
}

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data) {
    $data = $_POST;
}

$nombre = trim($data['nombre'] ?? '');
$email = trim($data['email'] ?? '');
$telefono = trim($data['telefono'] ?? '');
$asunto = trim($data['asunto'] ?? '');
$mensaje = trim($data['mensaje'] ?? '');

if ($nombre === '' || $email === '' || $asunto === '' || $mensaje === '') {
    http_response_code(422);
    echo json_encode([
        'ok' => false,
        'message' => 'Completa los campos obligatorios.'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode([
        'ok' => false,
        'message' => 'El correo electrónico no es válido.'
    ]);
    exit;
}

$destinationEmail = 'soporte@techlan.es';
$subject = 'Nuevo mensaje desde la web: ' . $asunto;

$body = "Has recibido una nueva solicitud desde el formulario de contacto.\n\n";
$body .= "Nombre: {$nombre}\n";
$body .= "Email: {$email}\n";
$body .= "Teléfono: {$telefono}\n";
$body .= "Asunto: {$asunto}\n\n";
$body .= "Mensaje:\n{$mensaje}\n";

$headers = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'From: TechLAN Web <no-reply@techlan.es>';
$headers[] = 'Reply-To: ' . $nombre . ' <' . $email . '>';
$headers[] = 'X-Mailer: PHP/' . phpversion();

$mailSent = mail($destinationEmail, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if (!$mailSent) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'No se pudo enviar el correo. Revisa la configuración del servidor SMTP o sendmail.'
    ]);
    exit;
}

echo json_encode([
    'ok' => true,
    'message' => 'Tu solicitud se ha enviado correctamente. Te responderemos lo antes posible.'
]);
