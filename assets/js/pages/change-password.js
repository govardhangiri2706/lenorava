window.Pages.changePassword = function() {
  return `
    <div class="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md">
      <h2 class="text-lg font-bold mb-4">Change Password</h2>
      <form id="change-password-form" onsubmit="UI.handleChangePasswordSubmit(event)">
        <div class="mb-3">
          <label class="block text-sm mb-1">Current Password</label>
          <input id="cp-current" type="password" class="w-full border p-2 rounded" required />
        </div>
        <div class="mb-3">
          <label class="block text-sm mb-1">New Password</label>
          <input id="cp-new" type="password" class="w-full border p-2 rounded" required />
        </div>
        <div class="mb-3">
          <label class="block text-sm mb-1">Confirm Password</label>
          <input id="cp-confirm" type="password" class="w-full border p-2 rounded" required />
        </div>
        <div class="flex justify-end">
          <button class="px-4 py-2 bg-slate-800 text-white rounded">Change Password</button>
        </div>
      </form>
    </div>
  `;
};

UI.handleChangePasswordSubmit = function(e) {
  e.preventDefault();
  const current = document.getElementById('cp-current').value;
  const nw = document.getElementById('cp-new').value;
  const confirm = document.getElementById('cp-confirm').value;
  if (!current || !nw || !confirm) { UI.showToast('All fields required', 'error'); return; }
  if (nw !== confirm) { UI.showToast('New passwords do not match', 'error'); return; }
  // Validate password strength
  const strongRe = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}/;
  if (!strongRe.test(nw)) { UI.showToast('Password does not meet complexity requirements', 'error'); return; }

  fetch('backend/api/change_password.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ currentPassword: current, newPassword: nw })
  }).then(r => r.json()).then(res => {
    if (res.success) {
      UI.showToast('Password changed successfully', 'success');
      // redirect to dashboard
      window.location.hash = '#/dashboard';
    } else {
      UI.showToast(res.message || 'Failed to change password', 'error');
    }
  }).catch(err => {
    UI.showToast('Server error', 'error');
  });
};
