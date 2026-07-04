<?php

require_once __DIR__ . '/../services/EspoCRMService.php';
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
        $endpoint = $id !== null ? 'CPayment/' . urlencode($id) : 'CPayment';
        $data = $crm->get($endpoint);
        echo json_encode($data, JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'POST') {
        $data = $crm->post('CPayment', $payload);
        echo json_encode($data, JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'PUT') {
        $id = $payload['id'] ?? $_GET['id'] ?? null;

        if ($id === null) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Payment id is required for update.']);
            exit;
        }

        $body = $payload;
        unset($body['id']);

        $data = $crm->put('CPayment/' . urlencode($id), $body);
        echo json_encode($data, JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'DELETE') {
        $id = $_GET['id'] ?? $payload['id'] ?? null;

        if ($id === null) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Payment id is required for delete.']);
            exit;
        }

        $data = $crm->delete('CPayment/' . urlencode($id));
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