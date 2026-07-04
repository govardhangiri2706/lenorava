<?php

require_once __DIR__ . '/../services/EspoCRMService.php';
require_once __DIR__ . '/../services/UserService.php';
require_once __DIR__ . '/../middleware/auth.php';

require_auth();

try {
    $crm = new EspoCRMService();

    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    $input = file_get_contents('php://input');
    $payload = $input !== '' ? json_decode($input, true) : [];

    if (!is_array($payload)) {
        $payload = [];
    }

    header('Content-Type: application/json');

    if ($method === 'GET') {
        $id = $_GET['id'] ?? null;
        $endpoint = $id !== null ? 'CStudent/' . urlencode($id) : 'CStudent';
        $data = $crm->get($endpoint);
        echo json_encode($data, JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'POST') {
        $data = $crm->post('CStudent', $payload);
        
        // Public registrations are queued for admin approval.
        // Do NOT create login credentials here. Admin will approve via PUT which may create the login.

        echo json_encode($data, JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'PUT') {
        $id = $payload['id'] ?? $_GET['id'] ?? null;

        if ($id === null) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Student id is required for update.']);
            exit;
        }

        $body = $payload;
        unset($body['id']);

        $data = $crm->put('CStudent/' . urlencode($id), $body);

        // If status changed to Approved, create login user
        try {
            $status = $body['status'] ?? null;
            if ($status && strtolower($status) === 'approved') {
                // Ensure only administrators trigger user creation
                if (isset($_SESSION['user']['role']) && stripos($_SESSION['user']['role'], 'admin') !== false) {
                    $userSvc = new UserService();
                    $email = $body['email'] ?? $payload['email'] ?? null;
                    $name = $body['name'] ?? ($body['fullName'] ?? ($payload['name'] ?? 'Student'));
                    if ($email) {
                        $existing = $userSvc->findByEmail($email);
                        if (!$existing) {
                            $userSvc->createUser($name, $email, 'Student@123', 'Student', 'Active', true);
                        }
                    }
                }
            }
        } catch (Exception $e) {
            // ignore
        }

        echo json_encode($data, JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'DELETE') {
        $id = $_GET['id'] ?? $payload['id'] ?? null;

        if ($id === null) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Student id is required for delete.']);
            exit;
        }

        $data = $crm->delete('CStudent/' . urlencode($id));
        echo json_encode($data, JSON_PRETTY_PRINT);
        exit;
    }

    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}