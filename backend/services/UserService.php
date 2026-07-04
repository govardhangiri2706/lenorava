<?php

require_once __DIR__ . '/EspoCRMService.php';

class UserService
{
    private $crm;

    public function __construct()
    {
        $this->crm = new EspoCRMService();
    }

    public function findByEmail($email)
    {
        $email = trim(strtolower($email));
        // Try to query CRM, but be defensive against connection/errors
        try {
            $res = $this->crm->get('User?filter[0][email]=' . urlencode($email));
        } catch (Exception $e) {
            try {
                $res = $this->crm->get('User');
            } catch (Exception $e2) {
                // If CRM is unreachable, return null to allow fallback
                error_log("[UserService] EspoCRM get failed: " . $e2->getMessage());
                $res = [];
            }
        }

        // Try common response shapes
        if (is_array($res)) {
            // EspoCRM may return 'list' or 'records' or plain array
            $candidates = [];
            if (isset($res['list']) && is_array($res['list'])) $candidates = $res['list'];
            elseif (isset($res['records']) && is_array($res['records'])) $candidates = $res['records'];
            elseif (array_keys($res) !== range(0, count($res) - 1)) {
                // associative - maybe single record
                $candidates = [$res];
            } else {
                $candidates = $res;
            }

            foreach ($candidates as $item) {
                if (!is_array($item)) continue;
                $e = isset($item['email']) ? strtolower($item['email']) : (isset($item['attributes']['email']) ? strtolower($item['attributes']['email']) : null);
                if ($e === $email) {
                    return $item;
                }
            }
        }

        return null;
    }

    public function createUser($name, $email, $plainPassword, $role, $status = 'Active', $mustChange = true)
    {
        $payload = [
            'name' => $name,
            'email' => $email,
            'password' => password_hash($plainPassword, PASSWORD_DEFAULT),
            'role' => $role,
            'status' => $status,
            'mustChangePassword' => $mustChange,
            'lastPasswordChangedAt' => null,
            'passwordResetAt' => null
        ];

        return $this->crm->post('User', $payload);
    }

    public function updatePasswordById($id, $plainPassword, $mustChange = false)
    {
        $payload = [
            'password' => password_hash($plainPassword, PASSWORD_DEFAULT),
            'mustChangePassword' => $mustChange,
            'lastPasswordChangedAt' => date('c'),
            'passwordResetAt' => $mustChange ? date('c') : null
        ];

        return $this->crm->put('User/' . urlencode($id), $payload);
    }

    public function ensureDefaultAdmin()
    {
        // If no users exist, create default admin
        try {
            $res = $this->crm->get('User');
        } catch (Exception $e) {
            $res = [];
        }

        $hasAny = false;
        if (is_array($res)) {
            if (isset($res['list']) && count($res['list']) > 0) $hasAny = true;
            elseif (isset($res['records']) && count($res['records']) > 0) $hasAny = true;
            elseif (count($res) > 0 && array_keys($res) === range(0, count($res) - 1)) $hasAny = count($res) > 0;
            elseif (!empty($res) && array_keys($res) !== range(0, count($res) - 1)) $hasAny = true;
        }

        if (!$hasAny) {
            // create default admin
            return $this->createUser('System Administrator', 'admin@learnova.com', 'Admin@123', 'Admin', 'Active', true);
        }
        return null;
    }
}
