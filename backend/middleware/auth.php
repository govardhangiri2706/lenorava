<?php
session_start();
// Ensure no HTML warnings are emitted
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
error_reporting(E_ALL & ~E_NOTICE & ~E_WARNING);

function require_auth()
{
    header('Content-Type: application/json');
    if (!isset($_SESSION['user'])) {
        http_response_code(401);
        echo json_encode(['success'=>false,'message'=>'Unauthorized']);
        exit;
    }
    // Optionally you can check status
    if (isset($_SESSION['user']['status']) && strtolower($_SESSION['user']['status']) !== 'active') {
        http_response_code(403);
        echo json_encode(['success'=>false,'message'=>'Account not active']);
        exit;
    }
}
