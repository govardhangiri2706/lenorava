/*
  =========================================
  ACCESS DENIED PAGE
  =========================================
*/

window.Pages = window.Pages || {};

window.Pages.accessDenied = function() {
  const navbarHtml = `
    <nav class="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between select-none">
      <a href="javascript:UI.navigateTo('landing')" class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
          ${window.Helpers.icon("shield-alert", "w-5 h-5 text-white")}
        </div>
        <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova</span>
      </a>
      <div></div>
    </nav>
  `;

  const contentHtml = `
    <section class="py-20 px-6 max-w-lg w-full mx-auto flex flex-col justify-center min-h-[70vh] text-center">
      ${window.Components.card({
        title: `
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
              ${window.Helpers.icon("slash", "w-5 h-5")}
            </div>
            <div class="flex flex-col text-left">
              <span class="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Access Denied</span>
              <span class="text-sm font-bold text-slate-800 dark:text-slate-100 font-display">Insufficient Permissions (403)</span>
            </div>
          </div>
        `,
        body: `
          <div class="py-6 text-sm text-slate-600 dark:text-slate-300">
            You do not have the required role or permissions to view the requested module. If you believe this is an error, please contact an administrator to request access.
          </div>
          <div class="flex gap-3 justify-center mt-4">
            ${window.Components.button({ variant: "outline", size: "md", label: "Back to Dashboard", onclick: "UI.navigateTo('dashboard')" })}
            ${window.Components.button({ variant: "primary", size: "md", label: "Request Access", onclick: "UI.showToast('Access request submitted to administrators.', 'success')" })}
          </div>
        `
      })}
    </section>
  `;

  const footerHtml = `
    <footer class="py-6 px-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 select-none text-center text-xs text-slate-400">
      <div class="max-w-6xl w-full mx-auto flex items-center justify-between">
        <div>&copy; 2026 Learnova Franchise Hub.</div>
        <div>
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home</a>
        </div>
      </div>
    </footer>
  `;

  return { navbarHtml, contentHtml, footerHtml };
};
