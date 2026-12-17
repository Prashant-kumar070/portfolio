<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function reply(int $status, string $message): never {
    http_response_code($status);
    echo json_encode(['message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    reply(405, 'Use the contact form to send a message.');
}

if (trim((string)($_POST['website'] ?? '')) !== '') {
    reply(200, 'Message received.');
}

$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$subject = trim((string)($_POST['subject'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));
if ($name === '' || strlen($name) > 120 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || strlen($email) > 254 || strlen($subject) > 160
    || $message === '' || strlen($message) > 8000) {
    reply(422, 'Please check your name, email, and message.');
}

$configFile = __DIR__ . '/.private/zulip.php';
$config = is_file($configFile) ? require $configFile : [];
$botEmail = getenv('ZULIP_BOT_EMAIL') ?: ($config['bot_email'] ?? '');
$apiKey = getenv('ZULIP_API_KEY') ?: ($config['api_key'] ?? '');
if ($botEmail === '' || $apiKey === '') {
    reply(503, 'Message service is unavailable. Please email me directly.');
}

$content = "**Name:** {$name}\n**Email:** {$email}\n**Subject:** " . ($subject ?: 'Portfolio contact') . "\n**Message:** {$message}";
$curl = curl_init('https://codeworld.zulipchat.com/api/v1/messages');
curl_setopt_array($curl, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => http_build_query([
        'type' => 'stream',
        'to' => 'general',
        'topic' => 'New Contact Message',
        'content' => $content,
    ]),
    CURLOPT_USERPWD => $botEmail . ':' . $apiKey,
    CURLOPT_HTTPAUTH => CURLAUTH_BASIC,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 12,
]);
$response = curl_exec($curl);
$status = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
$failed = $response === false;
curl_close($curl);
$data = $failed ? null : json_decode($response, true);
if ($status >= 200 && $status < 300 && ($data['result'] ?? null) === 'success') {
    reply(200, 'Message sent successfully.');
}
error_log('Portfolio Zulip delivery failed with HTTP status ' . $status);
reply(502, 'Could not send your message. Please email me directly.');
