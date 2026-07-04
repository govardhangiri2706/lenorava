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

    $entityName = 'CChannelPartner';
    $fallbackEntity = 'CPartner';

    $buildEntityResponse = function ($result, $action = 'read') use ($entityName, $fallbackEntity) {
        if (is_array($result) && isset($result['success']) && $result['success'] === false) {
            return [
                'success' => false,
                'message' => $result['message'] ?? 'Partner request failed.',
                'entity' => $entityName,
                'action' => $action,
                'data' => []
            ];
        }

        if (is_array($result) && (isset($result['data']) || isset($result['list']) || isset($result['records']) || isset($result['total']))) {
            return $result;
        }

        if (is_array($result) && isset($result['id'])) {
            return [
                'success' => true,
                'message' => 'Partner record processed successfully.',
                'entity' => $entityName,
                'action' => $action,
                'data' => $result
            ];
        }

        return [
            'success' => true,
            'message' => 'Partner request completed.',
            'entity' => $entityName,
            'action' => $action,
            'data' => $result ?: []
        ];
    };

    if ($method === 'GET') {
        $id = $_GET['id'] ?? null;
        $endpoint = $id !== null ? $entityName . '/' . urlencode($id) : $entityName;

        try {
            $data = $crm->get($endpoint);
        } catch (Exception $e) {
            try {
                $data = $crm->get($fallbackEntity . ($id !== null ? '/' . urlencode($id) : ''));
            } catch (Exception $fallbackException) {
                $data = [
                    'success' => false,
                    'message' => $fallbackException->getMessage()
                ];
            }
        }

        echo json_encode($buildEntityResponse($data, 'read'), JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'POST') {
        try {
            $data = $crm->post($entityName, $payload);
        } catch (Exception $e) {
            try {
                $data = $crm->post($fallbackEntity, $payload);
            } catch (Exception $fallbackException) {
                $data = [
                    'success' => false,
                    'message' => $fallbackException->getMessage()
                ];
            }
        }

        // Partner applications are queued for admin approval. Do not create login here.

        echo json_encode($buildEntityResponse($data, 'create'), JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'PUT') {
        $id = $payload['id'] ?? $_GET['id'] ?? null;

        if ($id === null) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Partner id is required for update.']);
            exit;
        }

        $body = $payload;
        unset($body['id']);

        try {
            $data = $crm->put($entityName . '/' . urlencode($id), $body);
        } catch (Exception $e) {
            try {
                $data = $crm->put($fallbackEntity . '/' . urlencode($id), $body);
            } catch (Exception $fallbackException) {
                $data = [
                    'success' => false,
                    'message' => $fallbackException->getMessage()
                ];
            }
        }

        // If status changed to Approved, create login user
        try {
            $status = $body['status'] ?? null;
            if ($status && strtolower($status) === 'approved') {
                // Ensure only admin approvals create logins
                if (isset($_SESSION['user']['role']) && stripos($_SESSION['user']['role'], 'admin') !== false) {
                    require_once __DIR__ . '/../services/UserService.php';
                    $userSvc = new UserService();
                    $email = $body['email'] ?? $payload['email'] ?? null;
                    $name = $body['name'] ?? ($body['companyName'] ?? ($payload['name'] ?? 'Partner'));
                    if ($email) {
                        $existing = $userSvc->findByEmail($email);
                        if (!$existing) {
                            $userSvc->createUser($name, $email, 'Partner@123', 'ChannelPartner', 'Active', true);
                        }
                    }
                }
            }
        } catch (Exception $e) {
            // ignore user creation errors
        }

        echo json_encode($buildEntityResponse($data, 'update'), JSON_PRETTY_PRINT);
        exit;
    }

    if ($method === 'DELETE') {
        $id = $_GET['id'] ?? $payload['id'] ?? null;

        if ($id === null) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Partner id is required for delete.']);
            exit;
        }

        try {
            $data = $crm->delete($entityName . '/' . urlencode($id));
        } catch (Exception $e) {
            try {
                $data = $crm->delete($fallbackEntity . '/' . urlencode($id));
            } catch (Exception $fallbackException) {
                $data = [
                    'success' => false,
                    'message' => $fallbackException->getMessage()
                ];
            }
        }

        echo json_encode($buildEntityResponse($data, 'delete'), JSON_PRETTY_PRINT);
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
