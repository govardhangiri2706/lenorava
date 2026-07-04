Authentication Implementation Report
=================================

Files Created
- backend/services/UserService.php
- backend/api/login.php
- backend/api/logout.php
- backend/api/me.php
- backend/api/change_password.php
- backend/api/forgot_password.php
- backend/api/admin_reset_password.php
- assets/js/pages/change-password.js

Files Modified
- backend/api/student.php (creates User on student create)
- backend/api/center.php (creates User on center create)
- backend/api/investor.php (creates User on investor create)
- backend/api/partner.php (creates User on partner create)
- backend/api/franchise.php (creates User on create and on status=Approved)
- assets/js/app.js (login flow -> backend, route handling, change-password page route, logout calls backend)
- index.html (included change-password.js)

New APIs
- POST backend/api/login.php
  - Accepts: { email, password }
  - Starts PHP session on success
  - Returns: { success: true, user: { id, name, email, role, status, mustChangePassword } }

- POST backend/api/logout.php
  - Destroys PHP session

- GET backend/api/me.php
  - Returns current session user

- POST backend/api/change_password.php
  - Authenticated endpoint to change current user's password
  - Accepts: { currentPassword, newPassword }

- POST backend/api/forgot_password.php
  - Placeholder; accepts { email } and returns success (no email integration)

- POST backend/api/admin_reset_password.php
  - Admin-only endpoint to reset any user's password to role default and force mustChangePassword = true

Authentication Flow
- Frontend login (assets/js/app.js) now POSTs to backend/api/login.php.
- backend/login.php ensures a default admin exists (admin@learnova.com / Admin@123) if no users found.
- backend/login.php locates the user via EspoCRM (User entity) and validates the provided password using password_verify() on the stored hash.
- On success the server starts a PHP session and stores user info in $_SESSION['user'].
- The API response includes `mustChangePassword` flag. If true the frontend redirects to `#/change-password` and forces password update before allowing dashboards.

User Creation Hooks
- When creating new entities in the backend APIs, the system creates user login entries in EspoCRM User entity (if not already present):
  - Students (backend/api/student.php): default password Student@123, role `Student`, status `Active`, mustChangePassword=true
  - Centers (backend/api/center.php): default password Center@123, role `Center`
  - Investors (backend/api/investor.php): default password Investor@123, role `Investor`
  - Channel Partners (backend/api/partner.php): default password Partner@123, role `ChannelPartner`
  - Franchises (backend/api/franchise.php): creates user on create (Franchise@123) and also on update when status becomes `Approved`.

Password Management & Security
- All passwords stored in EspoCRM are hashed using PHP's password_hash() before being sent to the CRM via API.
- Password verification uses password_verify().
- Default passwords per role:
  - Admin: Admin@123
  - Student: Student@123
  - Franchise: Franchise@123
  - Center: Center@123
  - Trainer: Trainer@123
  - Channel Partner: Partner@123
  - Investor: Investor@123
  - Support: Support@123
  - Accounts: Accounts@123
- First-login flow: when a user logs in with the default password (or when a user record has `mustChangePassword=true`), the frontend redirects to the Change Password page and the user must set a new password that meets complexity rules.
- Change Password validations (frontend): minimum 8 characters, at least one uppercase, one lowercase, one number and one special character.
- After successful password change, the backend sets `mustChangePassword=false` and records `lastPasswordChangedAt`.
- Admin password reset API sets user's password back to the role default, sets `mustChangePassword=true`, and updates `passwordResetAt`.

Front-end Changes
- Login now uses `backend/api/login.php`.
- On success, frontend stores `currentUser` in `UI.state.currentUser` and `localStorage.currentUser`.
- Redirects by role to appropriate dashboards; if `mustChangePassword` is true, redirects to `#/change-password` first.
- Added `assets/js/pages/change-password.js` which renders the Change Password page and calls `backend/api/change_password.php`.
- Logout now POSTs to `backend/api/logout.php` then clears local/session storage and redirects to landing.

Route Protection
- Router RBAC checks allow `change-password` view for any authenticated user so first login cannot be bypassed.
- Dashboards remain protected; unauthenticated users are redirected to login.

Notes & Caveats
- The implementation assumes EspoCRM exposes a `User` endpoint that accepts fields `email`, `name`, `password`, `role`, `status`, `mustChangePassword`, etc. If your EspoCRM instance uses different field names or user management flows, adapt the `UserService` helper accordingly.
- Searching for users uses several fallback strategies (filter query then list iteration) to be tolerant of different API responses.
- Email sending for forgot-password is not implemented (placeholder API only).
- Some service files in `backend/services/` appear to be duplicates of `EspoCRMService`. The new `UserService` uses `EspoCRMService` directly.

Next steps / Recommendations
- Integrate with real EspoCRM User entity field names and API filters.
- Harden server-side input validation and sanitize fields before sending to CRM.
- Add audit logs for password resets and admin actions.
- Implement email/SMS delivery for forgot-password and password reset workflows.

*** End of Report
