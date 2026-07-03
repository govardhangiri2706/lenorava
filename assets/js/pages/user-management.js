/*
  =========================================
  LEARNOVA FRANCHISE HUB - USER MANAGEMENT
  =========================================
  Centralized system user directory dashboard compiling administrators, franchisees, investors, channel partners, and students.
*/

window.Pages = window.Pages || {};

window.Pages.userManagement = function({
  searchQuery = "",
  roleFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "createdDate",
  sortOrder = "desc",
  activeTab = "all",
  userList = []
} = {}) {
  // KPI Metrics calculations
  const totalUsers = userList.length;
  const activeUsers = userList.filter(u => u.status === "Active").length;
  const pendingUsers = userList.filter(u => u.status === "Pending").length;
  const suspendedUsers = userList.filter(u => u.status === "Suspended").length;
  const adminsCount = userList.filter(u => u.role === "Administrators").length;
  const onlineUsers = 4; // Mock online users count

  const kpisHtml = `
    <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total Platform Users", value: totalUsers.toString(), growth: "Referrals & Staff", icon: "users", positive: true })}
      ${window.Components.kpiCard({ title: "Active Accounts", value: activeUsers.toString(), growth: "Safe logins", icon: "check-circle", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Audits", value: pendingUsers.toString(), growth: "KYC validation", icon: "clock", positive: true })}
      ${window.Components.kpiCard({ title: "Suspended Logs", value: suspendedUsers.toString(), growth: "Locked sessions", icon: "lock", positive: true })}
      ${window.Components.kpiCard({ title: "Administrators", value: adminsCount.toString(), growth: "Super Admin", icon: "shield", positive: true })}
      ${window.Components.kpiCard({ title: "Online Sessions", value: onlineUsers.toString(), growth: "Realtime sockets", icon: "activity", positive: true })}
    </div>
  `;

  // Left Section: Filters bar
  const filtersHtml = `
    <div class="flex flex-wrap gap-3 items-center justify-between bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl mb-6 text-left animate-fadeIn">
      <div class="flex flex-wrap gap-2.5 items-center w-full lg:w-auto">
        <div class="w-full lg:w-64">
          ${window.Components.textInput({
            id: "user-search-input",
            placeholder: "Search by ID, name, email...",
            value: searchQuery,
            required: false
          })}
        </div>
        <div>
          ${window.Components.select({
            id: "user-status-filter",
            options: [
              { value: "", label: "All Statuses" },
              { value: "Active", label: "Active" },
              { value: "Pending", label: "Pending" },
              { value: "Suspended", label: "Suspended" }
            ],
            value: statusFilter
          })}
        </div>
        ${window.Components.button({ variant: "outline", size: "sm", label: "Filter", onclick: "UI.handleUserFilterSearch()" })}
        ${window.Components.button({ variant: "outline", size: "sm", label: "Reset", onclick: "UI.handleUserFilterReset()" })}
      </div>
      
      <div class="flex gap-2">
        <div class="flex items-center gap-1">
          ${window.Components.select({
            id: "user-bulk-action",
            options: [
              { value: "", label: "Bulk Action" },
              { value: "activate", label: "Bulk Activate" },
              { value: "deactivate", label: "Bulk Deactivate" },
              { value: "suspend", label: "Bulk Suspend" },
              { value: "export", label: "Bulk Export (CSV)" }
            ],
            value: ""
          })}
          ${window.Components.button({ variant: "primary", size: "sm", label: "Apply", onclick: "UI.handleUserBulkActionSubmit()" })}
        </div>
      </div>
    </div>
  `;

  // Tab List headers mapping
  const tabs = [
    { id: "all", label: "All Users" },
    { id: "students", label: "Students" },
    { id: "franchisees", label: "Franchisees" },
    { id: "partners", label: "Channel Partners" },
    { id: "investors", label: "Investors" },
    { id: "admins", label: "Administrators" }
  ];

  const tabsHtml = `
    <div class="flex border-b border-slate-200 dark:border-slate-800 mb-6 overflow-x-auto select-none">
      ${tabs.map(t => `
        <button onclick="UI.setUserActiveTab('${t.id}')" class="px-5 py-2.5 text-xs font-bold border-b-2 tracking-wide whitespace-nowrap transition-all duration-200 ${activeTab === t.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}">
          ${t.label}
        </button>
      `).join("")}
    </div>
  `;

  // Table Body Rows rendering
  const renderTableRows = () => {
    if (userList.length === 0) {
      return `
        <tr>
          <td colspan="9" class="p-8 text-center text-xs font-semibold text-slate-400">
            No system users found matching the query filters.
          </td>
        </tr>
      `;
    }

    return userList.map(item => {
      const isChecked = selectedIds.includes(item.appNumber);
      return `
        <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-all duration-150">
          <td class="p-3 align-middle">
            <input type="checkbox" class="user-row-checkbox w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" value="${item.appNumber}" ${isChecked ? 'checked' : ''} onchange="UI.toggleUserRowSelect('${item.appNumber}')">
          </td>
          <td class="p-3 font-mono font-bold align-middle">${item.appNumber}</td>
          <td class="p-3 font-bold text-slate-800 dark:text-slate-100 align-middle">${item.name}</td>
          <td class="p-3 text-slate-500 align-middle">${item.email}</td>
          <td class="p-3 font-mono text-[10px] text-slate-450 align-middle">${item.mobile}</td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-blue-500/10 text-blue-600 border border-blue-500/20">${item.role}</span>
          </td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : item.status === 'Suspended' ? 'bg-red-500/10 text-red-600 border-red-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${item.status}</span>
          </td>
          <td class="p-3 font-mono text-[10px] text-slate-400 align-middle">${item.lastLogin || "Never"}</td>
          <td class="p-3 text-right align-middle">
            <div class="flex gap-1 justify-end">
              ${window.Components.button({ variant: "outline", size: "xs", label: "Profile", onclick: `UI.triggerUserProfileDrawer('${item.appNumber}')` })}
              ${window.Components.button({ variant: "outline", size: "xs", label: "Edit", onclick: `UI.triggerUserEditForm('${item.appNumber}')` })}
              ${window.Components.button({ variant: "outline", size: "xs", label: "Role", onclick: `UI.triggerUserAssignRole('${item.appNumber}')` })}
            </div>
          </td>
        </tr>
      `;
    }).join("");
  };

  const isAllChecked = userList.length > 0 && userList.every(u => selectedIds.includes(u.appNumber));

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Header Titles -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Platform Users Registry</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">User Management Directory</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Review platform logins, audit user statuses, activate/suspend roles, reset credentials passwords, and dispatch bulk alerts.</p>
      </div>

      <!-- KPI Summary Cards -->
      ${kpisHtml}

      <!-- Search Filters Bar -->
      ${filtersHtml}

      <!-- Category Tabs -->
      ${tabsHtml}

      <!-- Users Roster table -->
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 animate-fadeIn">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3 w-10">
                  <input type="checkbox" class="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" ${isAllChecked ? 'checked' : ''} onchange="UI.toggleUserSelectAll(${isAllChecked})">
                </th>
                <th class="p-3">User ID</th>
                <th class="p-3">Full Name</th>
                <th class="p-3">Email Address</th>
                <th class="p-3">Mobile No</th>
                <th class="p-3">System Role</th>
                <th class="p-3">Account Status</th>
                <th class="p-3">Last Login</th>
                <th class="p-3 text-right">Action Controls</th>
              </tr>
            </thead>
            <tbody>
              ${renderTableRows()}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Mount Overlay drawer & modal dialogs -->
      <div id="user-profile-mount"></div>
      <div id="user-modal-mount"></div>
    </div>
  `;
};

// User profile detailed drawer overlay
window.Pages.renderUserProfileDrawer = function({
  user = {},
  logs = [],
  activeTab = "personal"
} = {}) {
  // Navigation tabs list
  const tabs = [
    { id: "personal", label: "Profile Summary", icon: "user" },
    { id: "kyc", label: "KYC Documents", icon: "folder" },
    { id: "logins", label: "Audits & Logins", icon: "clock" }
  ];

  const tabsHtml = `
    <div class="flex border-b border-slate-200 dark:border-slate-800 select-none">
      ${tabs.map(t => `
        <button onclick="UI.setUserProfileDrawerTab('${user.appNumber}', '${t.id}')" class="flex-1 py-2 text-center text-[10px] font-bold uppercase tracking-wider border-b-2 transition-all duration-200 ${activeTab === t.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400' }">
          ${t.label}
        </button>
      `).join("")}
    </div>
  `;

  // Render Personal details panel
  const renderPersonal = () => {
    return `
      <div class="flex flex-col gap-4 text-xs font-semibold">
        <div class="grid grid-cols-2 gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div><span class="text-slate-400">Full Legal Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${user.name}</span></div>
          <div><span class="text-slate-400">System Role ID:</span> <span class="font-bold text-blue-600 block mt-0.5">${user.role}</span></div>
        </div>
        <div class="grid grid-cols-2 gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${user.email}</span></div>
          <div><span class="text-slate-400">Mobile Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5 font-mono">${user.mobile}</span></div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><span class="text-slate-400">Account status:</span> <span class="font-bold text-indigo-500 block mt-0.5 uppercase">${user.status}</span></div>
          <div><span class="text-slate-400">Member Since:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5 font-mono">${user.createdDate}</span></div>
        </div>
      </div>
    `;
  };

  // Render KYC Documents panel
  const renderKyc = () => {
    return `
      <div class="flex flex-col gap-3">
        <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between text-xs">
          <div>
            <span class="font-bold text-slate-800 dark:text-slate-200">Identity PAN Scan Copy</span>
            <p class="text-[9px] text-slate-400 mt-0.5">Verified on 2026-06-25</p>
          </div>
          ${window.Components.button({ variant: "outline", size: "xs", label: "Preview", icon: "eye", onclick: "UI.showToast('KYC document scan previewed.', 'info')" })}
        </div>
        <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between text-xs">
          <div>
            <span class="font-bold text-slate-800 dark:text-slate-200">Aadhaar Card Address Proof</span>
            <p class="text-[9px] text-slate-400 mt-0.5">Verified on 2026-06-25</p>
          </div>
          ${window.Components.button({ variant: "outline", size: "xs", label: "Preview", icon: "eye", onclick: "UI.showToast('KYC Address proof previewed.', 'info')" })}
        </div>
      </div>
    `;
  };

  // Render Login history audits
  const renderLogins = () => {
    return `
      <div class="flex flex-col gap-2.5">
        ${logs.map(log => `
          <div class="flex items-start gap-2 text-xs border-b border-slate-100 dark:border-slate-800 pb-2">
            <span class="text-blue-500 mt-0.5">${window.Helpers.icon("arrow-right-circle", "w-4 h-4")}</span>
            <div>
              <h4 class="font-bold text-slate-800 dark:text-slate-200">${log.action}</h4>
              <p class="text-[9px] text-slate-400 mt-0.5 font-mono">${log.date} • IP: ${log.ip || "127.0.0.1"} • ${log.remarks}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  };

  let bodyHtml = "";
  switch (activeTab) {
    case "personal": bodyHtml = renderPersonal(); break;
    case "kyc": bodyHtml = renderKyc(); break;
    case "logins": bodyHtml = renderLogins(); break;
    default: bodyHtml = renderPersonal(); break;
  }

  // Action Buttons
  const activeText = user.status === "Active" ? "Deactivate" : "Activate";
  const activeAction = user.status === "Active" ? "deactivate" : "active";

  return `
    <div class="fixed inset-y-0 right-0 w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-[1050] flex flex-col justify-between animate-slideInRight" onclick="event.stopPropagation()">
      <div class="flex flex-col overflow-y-auto">
        <!-- Profile Header -->
        <div class="p-6 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
              ${user.name.split(" ").map(w => w[0]).join("")}
            </div>
            <div>
              <h3 class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${user.name}</h3>
              <p class="text-[9px] text-slate-450 uppercase tracking-widest font-black mt-0.5 font-mono">User ID: ${user.appNumber}</p>
            </div>
          </div>
          <button onclick="document.getElementById('user-profile-mount').innerHTML=''" class="text-slate-400 hover:text-slate-650 p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Navigation Tabs selector -->
        ${tabsHtml}

        <!-- Profile Tab Body -->
        <div class="p-6">
          ${bodyHtml}
        </div>
      </div>

      <!-- Action Panel controls -->
      <div class="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 flex flex-wrap gap-2">
        ${window.Components.button({ variant: "outline", size: "sm", label: activeText, onclick: `UI.handleUserStatusUpdate('${user.appNumber}', '${activeAction}')` })}
        ${window.Components.button({ variant: "outline", size: "sm", label: "Suspend", onclick: `UI.handleUserStatusUpdate('${user.appNumber}', 'suspended')` })}
        ${window.Components.button({ variant: "outline", size: "sm", label: "Reset Password", onclick: `UI.handleUserResetPassword('${user.appNumber}')` })}
        ${window.Components.button({ variant: "primary", size: "sm", label: "Edit Account", onclick: `UI.triggerUserEditForm('${user.appNumber}')` })}
      </div>
    </div>
  `;
};
