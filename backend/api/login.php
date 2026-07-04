<?php
session_start();
// Do not display errors to clients; log them instead
ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);
header('Content-Type: application/json; charset=utf-8');

try {
    require_once __DIR__ . '/../services/AuthService.php';

    $auth = new AuthService();

    $input = file_get_contents('php://input');
    $data = $input !== '' ? json_decode($input, true) : [];
    $email = isset($data['email']) ? trim(strtolower($data['email'])) : null;
    $password = isset($data['password']) ? $data['password'] : null;

    if (!$email || !$password) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Email and password are required.']);
        exit;
    }

    $res = $auth->login($email, $password);
    if (!empty($res['success'])) {
        http_response_code(200);
        echo json_encode(['success' => true, 'user' => $res['user']]);
        exit;
    }

    http_response_code(401);
    // Generic failure message to avoid leaking internals
    echo json_encode(['success' => false, 'message' => 'Invalid email or password']);
    exit;

} catch (Exception $e) {
    // Log detailed error server-side
    error_log('[login.php] Exception: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Server error']);
    exit;
}
