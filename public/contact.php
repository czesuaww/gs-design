<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

const MESSAGES = [
    'pl' => [
        'success' => 'Dziękuję, odpiszę w ciągu 24 godzin.',
        'invalid' => 'Uzupełnij imię, kontakt i wiadomość oraz zaznacz zgodę.',
        'error' => 'Nie udało się wysłać wiadomości. Spróbuj ponownie albo zadzwoń.',
        'back' => 'Wróć na stronę',
    ],
    'en' => [
        'success' => "Thank you, I'll reply within 24 hours.",
        'invalid' => 'Please fill in your name, contact details and message, and tick the consent box.',
        'error' => 'The message could not be sent. Please try again or call me.',
        'back' => 'Back to the site',
    ],
];

function field(string $name, int $maxLength): string
{
    $value = trim((string) ($_POST[$name] ?? ''));

    return mb_substr($value, 0, $maxLength);
}

function singleLine(string $value): string
{
    return trim((string) preg_replace('/[\r\n]+/', ' ', $value));
}

function respond(int $status, string $key, string $lang): void
{
    $message = MESSAGES[$lang][$key];
    http_response_code($status);

    if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $status === 200, 'message' => $message], JSON_UNESCAPED_UNICODE);
        exit;
    }

    header('Content-Type: text/html; charset=utf-8');
    printf(
        '<!doctype html><html lang="%1$s"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>GS Design</title><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:20vh auto;padding:0 1.5rem;line-height:1.6"><p>%2$s</p><p><a href="/%1$s/">%3$s</a></p></body></html>',
        $lang,
        htmlspecialchars($message, ENT_QUOTES, 'UTF-8'),
        htmlspecialchars(MESSAGES[$lang]['back'], ENT_QUOTES, 'UTF-8')
    );
    exit;
}

$lang = ($_POST['_language'] ?? 'pl') === 'en' ? 'en' : 'pl';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'error', $lang);
}

if (field('_gotcha', 200) !== '') {
    respond(200, 'success', $lang);
}

$name = singleLine(field('name', 100));
$contact = singleLine(field('contact', 150));
$industry = singleLine(field('industry', 150));
$message = field('message', 5000);

if ($name === '' || $contact === '' || $message === '' || ($_POST['consent'] ?? '') !== 'yes') {
    respond(422, 'invalid', $lang);
}

$privateDir = is_dir(dirname(__DIR__) . '/gs-private') ? dirname(__DIR__) . '/gs-private' : __DIR__ . '/gs-private';

if (! is_file($privateDir . '/config.php') || ! is_file($privateDir . '/vendor/autoload.php')) {
    error_log('contact.php: brak gs-private/config.php albo gs-private/vendor');
    respond(500, 'error', $lang);
}

$config = require $privateDir . '/config.php';
require $privateDir . '/vendor/autoload.php';

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $config['smtp_host'];
    $mail->Port = (int) $config['smtp_port'];
    $mail->SMTPAuth = true;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Username = $config['smtp_user'];
    $mail->Password = $config['smtp_password'];
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($config['smtp_user'], $config['from_name']);
    $mail->addAddress($config['to']);

    if (filter_var($contact, FILTER_VALIDATE_EMAIL)) {
        $mail->addReplyTo($contact, $name);
    }

    $mail->Subject = 'Nowe zapytanie ze strony GS Design – ' . $name;
    $mail->Body = implode("\n", [
        'Imię: ' . $name,
        'Kontakt: ' . $contact,
        'Branża: ' . ($industry !== '' ? $industry : '–'),
        'Język strony: ' . $lang,
        'Zgoda RODO: tak',
        '',
        $message,
    ]);
    $mail->send();
} catch (Throwable $exception) {
    error_log('contact.php: ' . $exception->getMessage());
    respond(500, 'error', $lang);
}

respond(200, 'success', $lang);
