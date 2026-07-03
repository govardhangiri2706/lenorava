/*
  =========================================
  LEARNOVA FRANCHISE HUB - LAYOUTS
  =========================================
  Application layout shells: defines the shell scaffold structure.
*/

window.Layouts = window.Layouts || {};

window.Layouts.dashboardShell = function({ sidebarHtml, headerHtml, contentHtml, footerHtml }) {
  return `
    <div class="min-h-screen flex bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative">
      <!-- Mobile sidebar background overlay backdrop -->
      <div id="mobile-sidebar-backdrop" class="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm z-[190] hidden transition-opacity duration-300 opacity-0" onclick="UI.toggleMobileSidebar(false)"></div>

      <!-- 1. Left Sidebar Navigation Container -->
      <div id="sidebar-layout-container">
        ${sidebarHtml}
      </div>

      <!-- 2. Main Content Shell Layout -->
      <div class="flex-grow flex flex-col min-h-screen overflow-hidden">
        <!-- Sticky Header Container -->
        <div id="header-layout-container">
          ${headerHtml}
        </div>

        <!-- Main Body Content Workspace -->
        <main class="main-content-area flex-grow p-6 flex flex-col gap-6 overflow-y-auto">
          <!-- breadcrumbs row -->
          <div id="breadcrumbs-container"></div>
          
          <!-- Dynamic view container -->
          <div id="view-content-container" class="view-transition flex flex-col gap-6">
            ${contentHtml}
          </div>
        </main>

        <!-- Footer -->
        <div id="footer-layout-container">
          ${footerHtml}
        </div>
      </div>
    </div>
  `;
};

window.Layouts.publicShell = function({ navbarHtml, contentHtml, footerHtml }) {
  return `
    <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative">
      <!-- Top Sticky Navigation Bar -->
      <div id="public-navbar-container" class="sticky top-0 z-[100] w-full">
        ${navbarHtml}
      </div>

      <!-- Main Website Contents -->
      <main class="flex-grow flex flex-col">
        <div id="view-content-container" class="view-transition flex flex-col">
          ${contentHtml}
        </div>
      </main>

      <!-- Public Footer -->
      <div id="public-footer-container">
        ${footerHtml}
      </div>
    </div>
  `;
};

