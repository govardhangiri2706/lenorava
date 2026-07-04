<?php
session_start();
require_once __DIR__ . '/../services/AuthService.php';
// Ensure we return JSON only
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
error_reporting(E_ALL & ~E_NOTICE & ~E_WARNING);
header('Content-Type: application/json');

try {
    if (!isset($_SESSION['user'])) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Not authenticated']);
        exit;
    }

    $input = file_get_contents('php://input');
    $data = $input !== '' ? json_decode($input, true) : [];
    $current = $data['currentPassword'] ?? null;
    $new = $data['newPassword'] ?? null;

    if (!$current || !$new) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Current and new passwords are required']);
        exit;
    }

    $auth = new AuthService();
    $email = $_SESSION['user']['email'];
    $res = $auth->changePassword($email, $current, $new);
    if (!$res['success']) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => $res['message']]);
        exit;
    }

    if (isset($_SESSION['user']['mustChangePassword'])) $_SESSION['user']['mustChangePassword'] = false;

    echo json_encode(['success' => true, 'message' => 'Password updated']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
