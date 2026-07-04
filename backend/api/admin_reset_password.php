<?php
session_start();
// Ensure we return JSON only
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
error_reporting(E_ALL & ~E_NOTICE & ~E_WARNING);
require_once __DIR__ . '/../services/UserService.php';
header('Content-Type: application/json');

try {
    if (!isset($_SESSION['user']) || strtolower($_SESSION['user']['role']) !== 'admin') {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Admin privileges required']);
        exit;
    }

    $input = file_get_contents('php://input');
    $data = $input !== '' ? json_decode($input, true) : [];
    $targetEmail = isset($data['email']) ? trim(strtolower($data['email'])) : null;

    if (!$targetEmail) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Target email required']);
        exit;
    }

    $svc = new UserService();
    $user = $svc->findByEmail($targetEmail);
    if (!$user) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'User not found']);
        exit;
    }

    $role = $user['role'] ?? ($user['attributes']['role'] ?? 'User');
    // default password mapping
    $defaults = [
        'Admin' => 'Admin@123',
        'Student' => 'Student@123',
        'Franchise' => 'Franchise@123',
        'Center' => 'Center@123',
        'Trainer' => 'Trainer@123',
        'ChannelPartner' => 'Partner@123',
        'Investor' => 'Investor@123',
        'Support' => 'Support@123',
        'Accounts' => 'Accounts@123'
    ];

    $defaultPass = $defaults[$role] ?? ($defaults['Student']);
    $id = $user['id'] ?? ($user['attributes']['id'] ?? null);
    $svc->updatePasswordById($id, $defaultPass, true);

    echo json_encode(['success' => true, 'message' => 'Password reset to default and user will be forced to change on next login.']);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
