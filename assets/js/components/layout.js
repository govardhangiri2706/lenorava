/*
  =========================================
  LEARNOVA FRANCHISE HUB - LAYOUT COMPONENTS
  =========================================
  Core page wrapper panels (Header, Sidebar, Footer, Profile Dropdown, 
  and Notification Dropdown Feed).
*/

window.Components = window.Components || {};

// 1. Sticky Header
window.Components.header = function({ notificationsCount = 0, username, userRole }) {
  if (window.UI && typeof window.UI.getCurrentUserMeta === "function") {
    const meta = window.UI.getCurrentUserMeta();
    username = username || meta.name;
    userRole = userRole || meta.role;
  }
  username = username || "Learnova Admin";
  userRole = userRole || "System Administrator";

  const badgeHtml = notificationsCount > 0 
    ? `<span class="absolute -top-1 -right-1 w-4.5 h-4.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center text-[9px] font-bold text-white leading-none">${notificationsCount}</span>`
    : "";

  return `
    <header class="h-16 sticky top-0 z-[100] border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between">
      
      <!-- Left side: Hamburger and Search -->
      <div class="flex items-center gap-4 flex-grow max-w-md">
        <!-- Hamburger Menu for Mobile -->
        <button id="mobile-hamburger-btn" class="lg:hidden p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none" aria-label="Toggle Sidebar Navigation Menu">
          ${window.Helpers.icon("menu", "w-5.5 h-5.5")}
        </button>

        <!-- Sidebar Collapse Toggle for Desktop -->
        <button id="desktop-sidebar-toggle" class="hidden lg:flex p-2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none" title="Collapse Sidebar">
          ${window.Helpers.icon("chevron-left", "w-5 h-5 transition-transform duration-300")}
        </button>

        <!-- Global Search Input -->
        <div class="relative w-full max-w-xs hidden sm:block">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
            ${window.Helpers.icon("search", "w-4 h-4")}
          </div>
          <input type="text" placeholder="Global search..." class="w-full bg-slate-100 dark:bg-slate-800/80 border border-transparent focus:border-slate-200 focus:bg-white dark:focus:bg-slate-900 focus:outline-none rounded-lg pl-9 pr-3.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all">
        </div>
      </div>

      <!-- Right side: Notifications, Theme, Profile -->
      <div class="flex items-center gap-3">
        <!-- Theme Toggle -->
        <button id="theme-toggle-btn" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none" title="Toggle Theme mode">
          <span class="dark:hidden">${window.Helpers.icon("moon", "w-5 h-5")}</span>
          <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-5 h-5")}</span>
        </button>

        <!-- Notification bell -->
        <div class="relative">
          <button id="notification-bell-btn" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none relative" title="Notifications log">
            ${window.Helpers.icon("bell", "w-5 h-5")}
            ${badgeHtml}
          </button>
        </div>

        <!-- User profile menu -->
        <div class="relative">
          <button id="user-profile-badge" class="flex items-center gap-2 p-1 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all focus:outline-none select-none">
            <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white font-bold flex items-center justify-center text-sm shadow">
              LA
            </div>
            <div class="hidden md:flex flex-col text-left pr-2">
              <span class="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-none mb-0.5">${username}</span>
              <span class="text-[10px] text-slate-400 dark:text-slate-500 leading-none">${userRole}</span>
            </div>
            ${window.Helpers.icon("chevron-down", "w-3.5 h-3.5 text-slate-400 mr-1")}
          </button>
        </div>
      </div>
    </header>
  `;
};

// 2. Reusable Sidebar (Supports Nested Navigation & Badges)
window.Components.sidebar = function({ menuItems = [], collapsed = false, activeView = "dashboard" }) {
  const logoText = collapsed ? "" : `<span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova <span class="font-light text-slate-400 dark:text-slate-500 text-sm">Hub</span></span>`;
  
  const menuHtml = menuItems.map(item => {
    // Check if view is currently active (either direct active or inside child submenu)
    const isSubActive = item.children && item.children.some(c => c.view === activeView);
    // Match base CRM hashes to ensure robust routing highlighting
    const itemHash = window.UI.getViewHash(item.view);
    const activeHash = window.UI.getViewHash(activeView);
    const isActive = itemHash === activeHash;
    
    const activeClass = isActive 
      ? "bg-blue-600 text-white font-bold shadow-md shadow-blue-500/10" 
      : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200";

    const badgeHtml = item.badge 
      ? `<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-500 text-white leading-none">${item.badge}</span>`
      : "";

    // Submenu Toggle Icon
    const chevronHtml = item.children 
      ? `${window.Helpers.icon("chevron-down", `w-3.5 h-3.5 transition-transform duration-300 ${isSubActive ? "" : "rotate-180"}`)}`
      : "";

    const itemUrl = item.children ? "#" : `javascript:UI.setRoute('${item.view}')`;
    const clickAttr = item.children ? `onclick="UI.toggleSidebarSubmenu(event, '${item.id}')"` : "";
    
    // Submenu Children HTML List
    let submenuHtml = "";
    if (item.children) {
      const showClass = isSubActive ? "flex" : "hidden";
      const submenuItemsHtml = item.children.map(child => {
        const isChildActive = child.view === activeView;
        const childActiveClass = isChildActive 
          ? "text-blue-500 dark:text-blue-400 font-semibold" 
          : "text-slate-400 hover:text-slate-200";

        return `
          <li>
            <a href="javascript:UI.setRoute('${child.view}')" class="flex items-center gap-3 pl-11 pr-4 py-2 text-xs rounded-lg transition-colors ${childActiveClass}">
              <div class="w-1.5 h-1.5 rounded-full ${isChildActive ? "bg-blue-500" : "bg-slate-600"}"></div>
              <span>${child.title}</span>
            </a>
          </li>
        `;
      }).join("");

      submenuHtml = `
        <ul id="submenu-${item.id}" class="flex-col gap-1 mt-1 ${showClass}">
          ${submenuItemsHtml}
        </ul>
      `;
    }

    let indicatorHtml = "";
    if (isActive) {
      indicatorHtml = `<div class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-lg z-10"></div>`;
    }

    return `
      <li class="w-full relative group">
        ${indicatorHtml}
        <a href="${itemUrl}" ${clickAttr} class="flex items-center justify-between px-4 py-2.5 rounded-xl transition-all ${activeClass}" title="${item.title}">
          <div class="flex items-center gap-3.5">
            ${window.Helpers.icon(item.icon, "w-5 h-5 flex-shrink-0")}
            <span class="text-sm tracking-wide ${collapsed ? "hidden" : "block"}">${item.title}</span>
          </div>
          <div class="flex items-center gap-2 ${collapsed ? "hidden" : "block"}">
            ${badgeHtml}
            ${chevronHtml}
          </div>
        </a>
        ${submenuHtml}
      </li>
    `;
  }).join("");

  return `
    <aside class="sidebar-container fixed top-0 left-0 h-full bg-slate-900 border-r border-slate-800 z-[200] flex flex-col justify-between select-none ${collapsed ? "collapsed" : ""}">
      <!-- Sidebar Header / Logo -->
      <div class="h-16 border-b border-slate-800 flex items-center justify-between px-4 overflow-hidden">
        <a href="javascript:UI.logoClick()" class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
            <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
          </div>
          ${logoText}
        </a>
        
        <!-- Mobile Sidebar Dismiss Button -->
        <button id="mobile-sidebar-close-btn" class="lg:hidden p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 focus:outline-none" aria-label="Close sidebar overlay">
          ${window.Helpers.icon("x", "w-5 h-5")}
        </button>
      </div>

      <!-- Navigation links scroll area -->
      <nav class="flex-grow overflow-y-auto px-3 py-4 scrollbar-thin">
        <ul class="flex flex-col gap-1.5">
          ${menuHtml}
        </ul>
      </nav>

      <!-- Sidebar footer / brand status info -->
      <div class="p-4 border-t border-slate-800 text-center overflow-hidden flex-shrink-0">
        <div class="flex items-center justify-center gap-2">
          <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span class="text-[10px] text-slate-500 tracking-wider uppercase font-bold ${collapsed ? "hidden" : "inline"}">Connected to CRM</span>
        </div>
      </div>
    </aside>
  `;
};

// 3. Simple Footer
window.Components.footer = function() {
  return `
    <footer class="mt-auto py-5 px-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 dark:text-slate-500 gap-3 bg-white/30 dark:bg-slate-900/30">
      <div>&copy; 2026 Learnova Franchise Hub. All Rights Reserved.</div>
      <div class="flex items-center gap-4">
        <a href="#" class="hover:text-blue-500 transition-colors">Privacy Policy</a>
        <a href="#" class="hover:text-blue-500 transition-colors">Terms of Service</a>
        <a href="#" class="hover:text-blue-500 transition-colors">EspoCRM Sync Logs</a>
      </div>
    </footer>
  `;
};

// 4. Notifications Dropdown Feed Component
window.Components.notificationDropdown = function(notifications = []) {
  const titleHtml = `<div class="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center"><span class="text-xs font-bold text-slate-700 dark:text-slate-300">Operational Log Alerts</span><a href="javascript:UI.clearUnreadNotifications()" class="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline">Mark read</a></div>`;
  
  if (notifications.length === 0) {
    return `
      ${titleHtml}
      <div class="p-8 text-center flex flex-col items-center justify-center gap-2">
        <div class="text-slate-300 dark:text-slate-600">${window.Helpers.icon("bell-off", "w-8 h-8")}</div>
        <div class="text-xs font-bold text-slate-700 dark:text-slate-300">Everything is up to date</div>
        <p class="text-[10px] text-slate-400 dark:text-slate-500">No new alerts reported today.</p>
      </div>
    `;
  }

  const itemsHtml = notifications.map(item => {
    const unreadBg = item.read ? "" : "bg-blue-500/5 dark:bg-blue-500/10";
    const dotColor = item.read ? "bg-slate-300 dark:bg-slate-700" : "bg-red-500";
    
    return `
      <a href="javascript:void(0)" class="flex gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800/40 last:border-b-0 transition-colors ${unreadBg}">
        <div class="w-2 h-2 rounded-full ${dotColor} mt-1.5 flex-shrink-0"></div>
        <div class="flex-grow flex flex-col gap-0.5">
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-normal">${item.text}</p>
          <span class="text-[10px] text-slate-400 dark:text-slate-500 mt-1">${item.time}</span>
        </div>
      </a>
    `;
  }).join("");

  return `
    ${titleHtml}
    <div class="max-h-[350px] overflow-y-auto">
      ${itemsHtml}
    </div>
  `;
};

// 5. Profile Dropdown Options List Component
window.Components.profileDropdown = function() {
  return `
    <a href="javascript:UI.handleProfileMenuClick('profile')" class="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      ${window.Helpers.icon("user", "w-4.5 h-4.5 text-slate-400")}
      <span>My Profile</span>
    </a>
    <a href="javascript:UI.handleProfileMenuClick('settings')" class="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      ${window.Helpers.icon("settings", "w-4.5 h-4.5 text-slate-400")}
      <span>Account Settings</span>
    </a>
    <a href="javascript:UI.handleProfileMenuClick('password')" class="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      ${window.Helpers.icon("lock", "w-4.5 h-4.5 text-slate-400")}
      <span>Change Password</span>
    </a>
    <a href="javascript:UI.handleProfileMenuClick('notifications')" class="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      ${window.Helpers.icon("bell", "w-4.5 h-4.5 text-slate-400")}
      <span>Notification Settings</span>
    </a>
    <hr class="border-slate-100 dark:border-slate-800 my-1">
    <a href="javascript:UI.handleProfileMenuClick('logout')" class="flex items-center gap-2.5 px-4 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-red-500/5 dark:hover:bg-red-500/10 transition-colors">
      ${window.Helpers.icon("log-out", "w-4.5 h-4.5 text-red-500")}
      <span>Logout</span>
    </a>
  `;
};
