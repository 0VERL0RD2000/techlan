<?php

require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';
require __DIR__ . '/phpmailer/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

function sendMail($toEmail, $toName, $subject, $html) {
    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        $mail->Host = 'smtp.hostinger.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'soporte@techlan.es'; // CAMBIA ESTO
        $mail->Password = 'MaximusCea001-+'; // CAMBIA ESTO
        $mail->SMTPSecure = 'tls';
        $mail->Port = 587;

        $mail->setFrom('soporte@techlan.es', 'TechLAN');
        $mail->addAddress($toEmail, $toName);

        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body = $html;

        $mail->send();
        return true;

    } catch (Exception $e) {
        error_log("Error email: " . $mail->ErrorInfo);
        return false;
    }
}