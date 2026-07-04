<?php
require_once __DIR__ . '/UserService.php';
require_once __DIR__ . '/LocalAuth.php';

class AuthService
{
    private $userSvc;
    private $localAuth;

    public function __construct()
    {
        $this->userSvc = new UserService();
        $this->localAuth = new LocalAuth();
    }

    public function login($email, $password)
    {
        $email = trim(strtolower($email));
        // Attempt to find user in CRM; if that fails, fallback to local users
        try {
            $user = $this->userSvc->findByEmail($email);
        } catch (Exception $e) {
            error_log('[AuthService] findByEmail error: ' . $e->getMessage());
            $user = null;
        }

        if ($user && is_array($user)) {
            $storedHash = $user['password'] ?? ($user['attributes']['password'] ?? null);
            if ($storedHash && password_verify($password, $storedHash)) {
                $uid = $user['id'] ?? ($user['attributes']['id'] ?? null);
                $name = $user['name'] ?? ($user['attributes']['name'] ?? 'User');
                $role = $user['role'] ?? ($user['attributes']['role'] ?? 'User');
                $status = $user['status'] ?? ($user['attributes']['status'] ?? 'Active');
                $mustChange = $user['mustChangePassword'] ?? ($user['attributes']['mustChangePassword'] ?? false);

                $this->createSession(['id'=>$uid,'name'=>$name,'email'=>$email,'role'=>$role,'status'=>$status,'mustChangePassword'=>$mustChange]);
                return ['success'=>true,'user'=>$_SESSION['user']];
            }
            return ['success'=>false,'message'=>'Invalid credentials'];
        }
        // Check local users as fallback
        $localUser = $this->localAuth->getUserByEmail($email);
        if ($localUser) {
            $storedHash = $localUser['password'] ?? null;
            if ($storedHash && password_verify($password, $storedHash)) {
                $this->createSession(['id'=>$localUser['id'],'name'=>$localUser['name'],'email'=>$localUser['email'],'role'=>$localUser['role'],'status'=>$localUser['status'],'mustChangePassword'=>($localUser['mustChangePassword']??false)]);
                return ['success'=>true,'user'=>$_SESSION['user']];
            }
            return ['success'=>false,'message'=>'Invalid credentials'];
        }

        // If CRM is unreachable and no local user, try default admin fallback
        if ($email === 'admin@learnova.com' && $password === 'Admin@123') {
            try { $this->userSvc->ensureDefaultAdmin(); } catch (Exception $e) { error_log('[AuthService] ensureDefaultAdmin failed: '.$e->getMessage()); }
            // Ensure local admin exists too
            $admin = $this->localAuth->getUserByEmail('admin@learnova.com');
            if ($admin) {
                $this->createSession(['id'=>$admin['id'],'name'=>$admin['name'],'email'=>$admin['email'],'role'=>$admin['role'],'status'=>$admin['status'],'mustChangePassword'=>($admin['mustChangePassword']??true)]);
                return ['success'=>true,'user'=>$_SESSION['user']];
            }
            // Final fallback session
            $this->createSession(['id'=>'local-admin','name'=>'System Administrator','email'=>$email,'role'=>'Admin','status'=>'Active','mustChangePassword'=>true]);
            return ['success'=>true,'user'=>$_SESSION['user']];
        }

        return ['success'=>false,'message'=>'Invalid credentials'];
    }

    public function logout()
    {
        $this->destroySession();
        return ['success'=>true];
    }

    public function changePassword($email, $current, $new)
    {
        $email = trim(strtolower($email));
        $user = $this->userSvc->findByEmail($email);
        if (!$user) return ['success'=>false,'message'=>'User not found'];

        $storedHash = $user['password'] ?? ($user['attributes']['password'] ?? null);
        if (!$storedHash || !password_verify($current, $storedHash)) return ['success'=>false,'message'=>'Current password is incorrect'];

        $id = $user['id'] ?? ($user['attributes']['id'] ?? null);
        $this->userSvc->updatePasswordById($id, $new, false);
        return ['success'=>true];
    }

    public function verifyPassword($email, $password)
    {
        $email = trim(strtolower($email));
        $user = $this->userSvc->findByEmail($email);
        if (!$user) return false;
        $storedHash = $user['password'] ?? ($user['attributes']['password'] ?? null);
        if (!$storedHash) return false;
        return password_verify($password, $storedHash);
    }

    public function firstLogin($email)
    {
        $user = $this->userSvc->findByEmail($email);
        if (!$user) return false;
        return ($user['mustChangePassword'] ?? ($user['attributes']['mustChangePassword'] ?? false));
    }

    public function createSession($user)
    {
        $_SESSION['user'] = $user;
    }

    public function destroySession()
    {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000,
                $params['path'], $params['domain'], $params['secure'], $params['httponly']
            );
        }
        session_destroy();
    }
}
