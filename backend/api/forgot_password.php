<?php
header('Content-Type: application/json');

// Placeholder for forgot password workflow. No email integration yet.
// Accepts: { email }

$input = file_get_contents('php://input');
$data = $input !== '' ? json_decode($input, true) : [];
$email = $data['email'] ?? null;

if (!$email) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Email required']);
    exit;
}

// For now, simply return success indicating an email would be sent.
echo json_encode(['success' => true, 'message' => 'Password reset requested. (Email sending not configured)']);
