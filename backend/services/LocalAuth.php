<?php

class LocalAuth
{
    private $filePath;

    public function __construct()
    {
        $this->filePath = __DIR__ . '/../local_users.json';
        $this->ensureDefaultUsers();
    }

    private function readUsers()
    {
        if (!file_exists($this->filePath)) {
            return [];
        }
        $txt = file_get_contents($this->filePath);
        $arr = $txt ? json_decode($txt, true) : [];
        if (!is_array($arr)) {
            return [];
        }
        return $arr;
    }

    private function saveUsers(array $users)
    {
        file_put_contents($this->filePath, json_encode($users, JSON_PRETTY_PRINT));
    }

    private function normalizeRole($role)
    {
        return strtolower(trim($role));
    }

    private function getPrefixForRole($role)
    {
        $map = [
            'admin' => 'ADM',
            'administrator' => 'ADM',
            'franchise' => 'FRM',
            'franchise manager' => 'FRM',
            'center' => 'CTR',
            'branch' => 'CTR',
            'student' => 'STU',
            'trainer' => 'TRN',
            'investor' => 'INV',
            'channel partner' => 'CHP',
            'channel' => 'CHP',
            'partner' => 'CHP',
            'accounts' => 'ACC',
            'support executive' => 'SUP',
            'support' => 'SUP',
            'staff' => 'STF'
        ];

        $key = $this->normalizeRole($role);
        return $map[$key] ?? 'USR';
    }

    private function generateUserId($role)
    {
        $users = $this->readUsers();
        $prefix = $this->getPrefixForRole($role);
        $max = 0;

        foreach ($users as $user) {
            if (!isset($user['id'])) {
                continue;
            }
            if (preg_match('/^' . preg_quote($prefix, '/') . '(\d{4})$/i', $user['id'], $matches)) {
                $max = max($max, intval($matches[1]));
            }
        }

        return sprintf('%s%04d', $prefix, $max + 1);
    }

    public function ensureDefaultUsers()
    {
        $defaults = [
            ['name'=>'System Administrator','email'=>'admin@learnova.com','password'=>'Admin@123','role'=>'Admin','mustChange'=>true],
            ['name'=>'Franchise Partner','email'=>'franchise@learnova.com','password'=>'Franchise@123','role'=>'Franchise','mustChange'=>true],
            ['name'=>'Student Enrollee','email'=>'student@learnova.com','password'=>'Student@123','role'=>'Student','mustChange'=>true],
            ['name'=>'Channel Partner','email'=>'partner@learnova.com','password'=>'Partner@123','role'=>'Channel Partner','mustChange'=>true],
            ['name'=>'Capital Investor','email'=>'investor@learnova.com','password'=>'Investor@123','role'=>'Investor','mustChange'=>true],
            ['name'=>'Center Admin','email'=>'center@learnova.com','password'=>'Center@123','role'=>'Center','mustChange'=>true],
            ['name'=>'Trainer','email'=>'trainer@learnova.com','password'=>'Trainer@123','role'=>'Trainer','mustChange'=>true],
            ['name'=>'Support Executive','email'=>'support@learnova.com','password'=>'Support@123','role'=>'Support Executive','mustChange'=>true],
            ['name'=>'Accounts','email'=>'accounts@learnova.com','password'=>'Accounts@123','role'=>'Accounts','mustChange'=>true]
        ];

        $existing = $this->readUsers();

        foreach ($defaults as $default) {
            $found = false;
            foreach ($existing as $user) {
                if (isset($user['email']) && strtolower($user['email']) === strtolower($default['email'])) {
                    $found = true;
                    break;
                }
            }
            if (!$found) {
                $existing[] = [
                    'id' => $this->generateUserId($default['role']),
                    'name' => $default['name'],
                    'email' => strtolower($default['email']),
                    'password' => password_hash($default['password'], PASSWORD_DEFAULT),
                    'role' => $default['role'],
                    'status' => 'Active',
                    'mustChangePassword' => $default['mustChange'],
                    'assignedFranchise' => null
                ];
            }
        }

        $this->saveUsers($existing);
    }

    public function getUserByEmail($email)
    {
        $email = strtolower(trim($email));
        $users = $this->readUsers();
        foreach ($users as $user) {
            if (isset($user['email']) && strtolower($user['email']) === $email) {
                return $user;
            }
        }
        return null;
    }

    public function getUserById($id)
    {
        $users = $this->readUsers();
        foreach ($users as $user) {
            if (isset($user['id']) && $user['id'] === $id) {
                return $user;
            }
        }
        return null;
    }

    public function getAllUsers()
    {
        return $this->readUsers();
    }

    public function createLocalUser($name, $email, $plainPassword, $role, $status = 'Active', $mustChange = true, $assignedFranchise = null)
    {
        $email = trim(strtolower($email));
        $existingUser = $this->getUserByEmail($email);
        if ($existingUser) {
            return $existingUser;
        }

        $new = [
            'id' => $this->generateUserId($role),
            'name' => $name,
            'email' => $email,
            'password' => password_hash($plainPassword, PASSWORD_DEFAULT),
            'role' => $role,
            'status' => $status,
            'mustChangePassword' => $mustChange,
            'assignedFranchise' => $assignedFranchise
        ];

        $users = $this->readUsers();
        $users[] = $new;
        $this->saveUsers($users);

        return $new;
    }

    public function updateUserById($id, array $updates)
    {
        $users = $this->readUsers();
        $updated = false;

        foreach ($users as &$user) {
            if (isset($user['id']) && $user['id'] === $id) {
                foreach ($updates as $key => $value) {
                    if ($key === 'password') {
                        $user['password'] = password_hash($value, PASSWORD_DEFAULT);
                        continue;
                    }
                    $user[$key] = $value;
                }
                $updated = true;
                break;
            }
        }

        if ($updated) {
            $this->saveUsers($users);
            return $user;
        }

        return null;
    }

    public function deleteUserById($id)
    {
        $users = $this->readUsers();
        $filtered = [];
        $deleted = false;

        foreach ($users as $user) {
            if (isset($user['id']) && $user['id'] === $id) {
                $deleted = true;
                continue;
            }
            $filtered[] = $user;
        }

        if ($deleted) {
            $this->saveUsers($filtered);
        }

        return $deleted;
    }
}
