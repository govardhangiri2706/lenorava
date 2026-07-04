<?php

require_once __DIR__ . '/../services/EspoCRMService.php';
require_once __DIR__ . '/../middleware/auth.php';

require_auth();
require_once __DIR__ . '/../services/UserService.php';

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
        $endpoint = $id !== null ? 'CInvestor/' . urlencode($id) : 'CInvestor';
        $data = $crm->get($endpoint);
        echo json_encode($data, JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'POST') {
        $data = $crm->post('CInvestor', $payload);

        // Public investor applications should be pending admin approval.
        // Do not create login credentials on initial submission.

        echo json_encode($data, JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'PUT') {
        $id = $payload['id'] ?? $_GET['id'] ?? null;

        if ($id === null) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Investor id is required for update.']);
            exit;
        }

        $body = $payload;
        unset($body['id']);

        $data = $crm->put('CInvestor/' . urlencode($id), $body);

        // If status changed to Approved, create login user
        try {
            $status = $body['status'] ?? null;
            if ($status && strtolower($status) === 'approved') {
                // Only allow creation when an admin performs the approval
                if (isset($_SESSION['user']['role']) && stripos($_SESSION['user']['role'], 'admin') !== false) {
                    $userSvc = new UserService();
                    $email = $body['email'] ?? $payload['email'] ?? null;
                    $name = $body['name'] ?? ($body['companyName'] ?? ($payload['name'] ?? 'Investor'));
                    if ($email) {
                        $existing = $userSvc->findByEmail($email);
                        if (!$existing) {
                            $userSvc->createUser($name, $email, 'Investor@123', 'Investor', 'Active', true);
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
            echo json_encode(['success' => false, 'message' => 'Investor id is required for delete.']);
            exit;
        }

        $data = $crm->delete('CInvestor/' . urlencode($id));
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
