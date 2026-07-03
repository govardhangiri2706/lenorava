/*
  =========================================
  LEARNOVA FRANCHISE HUB - MULTI LOGIN PORTAL
  =========================================
  Renders the Multi-Role Login Selection cards or the active role login form.
  Integrates with the public layout shell.
*/

window.Pages = window.Pages || {};

window.Pages.loginPortal = function() {
  // 1. Navbar HTML (identical to Landing Page for layout unity)
  const navbarHtml = `
    <nav class="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between select-none">
      <!-- Logo -->
      <a href="javascript:UI.navigateTo('landing')" class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
        </div>
        <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova</span>
      </a>

      <!-- Center status -->
      <div class="hidden sm:flex items-center gap-2">
        <div class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Secure Login Portal</span>
      </div>

      <!-- Right Buttons (Back to home + Theme) -->
      <div class="flex items-center gap-3">
        <button onclick="UI.toggleThemeDirect()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none">
          <span class="dark:hidden">${window.Helpers.icon("moon", "w-4.5 h-4.5")}</span>
          <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-4.5 h-4.5")}</span>
        </button>
        ${window.Components.button({ variant: "outline", size: "sm", label: "Back to Home", onclick: "UI.navigateTo('landing')" })}
      </div>
    </nav>
  `;

  const contentHtml = `
    <section class="py-20 px-6 max-w-md w-full mx-auto flex flex-col justify-center min-h-[70vh]">
      
      <!-- Back button link -->
      <a href="javascript:UI.navigateTo('landing')" class="text-xs font-semibold text-slate-400 hover:text-blue-500 transition-colors flex items-center gap-1.5 justify-center mb-6">
        ${window.Helpers.icon("arrow-left", "w-3.5 h-3.5")} Back to Home Page
      </a>

      <!-- Form Glass Card -->
      ${window.Components.card({
        title: `
          <div class="flex items-center gap-2.5 w-full">
            <div class="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
              ${window.Helpers.icon("shield-alert", "w-4.5 h-4.5")}
            </div>
            <div class="flex flex-col">
              <span class="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">Portal Access</span>
              <span class="text-sm font-bold text-slate-800 dark:text-slate-100 font-display">Command Center Login</span>
            </div>
          </div>
        `,
        body: `
          <form id="portal-role-login-form" onsubmit="UI.handleRoleLoginSubmit(event)" class="flex flex-col gap-4 text-left">
            ${window.Components.textInput({ label: "Registered Email Address", id: "role-login-email", type: "email", placeholder: "e.g. user@learnova.com", required: true, icon: "mail", value: "" })}
            ${window.Components.textInput({ label: "Portal Security Password", id: "role-login-password", type: "password", placeholder: "••••••••", required: true, icon: "lock", value: "" })}
            
            <div class="flex justify-between items-center text-[11px] mt-1 select-none">
              ${window.Components.checkbox({ label: "Remember credentials", id: "role-login-remember", checked: true })}
              <a href="javascript:UI.showToast('Please contact administrative head office for password resets.', 'warning')" class="text-blue-500 hover:underline">Forgot password?</a>
            </div>
            
            <div class="flex justify-end gap-3 items-center mt-3">
              <span id="role-form-loader-spinner" class="hidden">${window.Components.loader("w-5 h-5")}</span>
              ${window.Components.button({ variant: "primary", size: "md", label: "Authenticate Account", icon: "key-round", id: "role-login-submit-btn" })}
            </div>
          </form>
        `
      })}
    </section>
  `;

  // 3. Footer HTML (identical to Landing Page)
  const footerHtml = `
    <footer class="py-6 px-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 select-none text-center text-xs text-slate-400">
      <div class="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>&copy; 2026 Learnova Franchise Hub. Secure Authentication Gateway.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="#" class="hover:text-blue-500 transition-colors">Security Audit Logs</a>
        </div>
      </div>
    </footer>
  `;

  return {
    navbarHtml,
    contentHtml,
    footerHtml
  };
};

// 4. Authenticated Dashboard Stub views compiler
window.Pages.dashboardStub = function(roleId, user) {
  const roleLabels = {
    admin: { title: "System Administrator", route: "/admin-dashboard", color: "text-blue-500" },
    franchise: { title: "Franchise Operating Partner", route: "/franchise-dashboard", color: "text-purple-500" },
    student: { title: "Student Enrollee", route: "/student-dashboard", color: "text-emerald-500" },
    partner: { title: "Channel Referrals Partner", route: "/partner-dashboard", color: "text-amber-500" },
    investor: { title: "Capital Wealth Investor", route: "/investor-dashboard", color: "text-red-500" }
  };
  
  const label = roleLabels[roleId] || { title: "Secure User Node", route: "/dashboard", color: "text-slate-500" };

  return `
    <div class="max-w-md w-full mx-auto py-20 px-6 flex flex-col justify-center min-h-[70vh]">
      ${window.Components.card({
        title: `
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span class="text-xs font-bold text-emerald-600 uppercase tracking-widest">Active Session</span>
          </div>
        `,
        body: `
          <div class="flex flex-col items-center text-center gap-4 py-3">
            <div class="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white font-bold flex items-center justify-center text-lg shadow">
              US
            </div>
            
            <div class="flex flex-col gap-1">
              <h2 class="text-lg font-black text-slate-800 dark:text-slate-100 font-display">${user.name || "Authenticated Partner"}</h2>
              <span class="text-xs font-bold ${label.color} uppercase tracking-wider">${label.title}</span>
            </div>

            <div class="bg-slate-100 dark:bg-slate-800/80 rounded-xl p-3.5 text-[11px] text-slate-500 dark:text-slate-400 border border-slate-200/40 dark:border-slate-800/40 leading-relaxed max-w-xs mt-2">
              Staging Route: <code class="font-bold text-slate-700 dark:text-slate-200">${label.route}</code><br>
              Account Email: <code class="font-bold text-slate-700 dark:text-slate-200">${user.email}</code>
            </div>

            <p class="text-[11px] text-slate-400 leading-normal max-w-xs mt-2">
              This dashboard is a secure staging node linked with EspoCRM REST API. Page panels and charts will be generated in subsequent module assignments.
            </p>
          </div>
        `,
        footer: `
          <div class="flex gap-3 justify-end w-full">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Logout Session", onclick: "UI.logout()" })}
            ${roleId === "admin" ? window.Components.button({ variant: "secondary", size: "sm", label: "Enter Sandbox Console", onclick: "UI.navigateTo('sandbox')" }) : ""}
          </div>
        `
      })}
    </div>
  `;
};
