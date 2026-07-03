/*
  =========================================
  LEARNOVA FRANCHISE HUB - RBAC MODULE
  =========================================
  Centralized system Role-Based Access Control (RBAC) role definition catalog, checkbox permissions grid matrix, pending workflows, and security audit log logs.
*/

window.Pages = window.Pages || {};

window.Pages.rolePermissionManagement = function({
  searchQuery = "",
  searchUser = "",
  statusFilter = "",
  roleTypeFilter = "",
  sortBy = "name",
  selectedIds = [],
  roleList = [],
  pendingApprovals = [],
  auditLogs = [],
  activeSection = "roles" // 'roles', 'approvals', 'audits'
} = {}) {
  // KPI Metrics calculations
  const totalRoles = roleList.length;
  const totalUsersAssigned = roleList.reduce((acc, r) => acc + (r.usersAssigned || 0), 0);
  const activeRoles = roleList.filter(r => r.status === "Active").length;
  const customRoles = roleList.filter(r => r.isCustom).length;
  const permissionGroups = 16; // 16 categories
  const pendingApprovalRequests = pendingApprovals.filter(a => a.status === "Pending").length;

  const kpisHtml = `
    <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total Roles", value: totalRoles.toString(), growth: "RBAC catalogs", icon: "shield", positive: true })}
      ${window.Components.kpiCard({ title: "Users Assigned", value: totalUsersAssigned.toString(), growth: "Active sessions", icon: "user-check", positive: true })}
      ${window.Components.kpiCard({ title: "Active Roles", value: activeRoles.toString(), growth: "SLA enabled", icon: "check-circle", positive: true })}
      ${window.Components.kpiCard({ title: "Custom Roles", value: customRoles.toString(), growth: "Zonal defined", icon: "edit-3", positive: true })}
      ${window.Components.kpiCard({ title: "Permission Groups", value: permissionGroups.toString(), growth: "Security scopes", icon: "key", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Approvals", value: pendingApprovalRequests.toString(), growth: "Awaiting review", icon: "clock", positive: true })}
    </div>
  `;

  // Navigation tabs for the module sub-views
  const menuTabsHtml = `
    <div class="flex border-b border-slate-200 dark:border-slate-800 mb-6 text-xs font-bold uppercase tracking-wider select-none animate-fadeIn">
      <button onclick="UI.setRBACSection('roles')" class="py-3 px-6 border-b-2 transition-all duration-150 ${activeSection === 'roles' ? 'border-blue-600 text-blue-650 dark:text-blue-500' : 'border-transparent text-slate-400'}">
        Roles Catalog
      </button>
      <button onclick="UI.setRBACSection('approvals')" class="py-3 px-6 border-b-2 transition-all duration-150 ${activeSection === 'approvals' ? 'border-blue-600 text-blue-655 dark:text-blue-500' : 'border-transparent text-slate-400'}">
        Pending Approvals Workflow
      </button>
      <button onclick="UI.setRBACSection('audits')" class="py-3 px-6 border-b-2 transition-all duration-150 ${activeSection === 'audits' ? 'border-blue-600 text-blue-655 dark:text-blue-500' : 'border-transparent text-slate-400'}">
        Audit & Security Logs
      </button>
    </div>
  `;

  // Search & Filter controls
  const renderRolesFilters = () => {
    return `
      <div class="flex flex-wrap gap-3 items-end justify-between bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl mb-6 text-left animate-fadeIn">
        <div class="grid grid-cols-1 md:grid-cols-5 gap-3 w-full lg:w-auto flex-1">
          <div class="flex flex-col gap-1">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Search Role</span>
            ${window.Components.textInput({ id: "rbac-search-role", placeholder: "e.g. Accounts...", value: searchQuery, required: false })}
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Search Assigned User</span>
            ${window.Components.textInput({ id: "rbac-search-user", placeholder: "e.g. Rohan...", value: searchUser, required: false })}
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Filter Status</span>
            ${window.Components.select({
              id: "rbac-filter-status",
              options: [
                { value: "", label: "All Statuses" },
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" }
              ],
              value: statusFilter
            })}
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Filter Role Type</span>
            ${window.Components.select({
              id: "rbac-filter-type",
              options: [
                { value: "", label: "All Types" },
                { value: "system", label: "System Standard" },
                { value: "custom", label: "Custom Scope" }
              ],
              value: roleTypeFilter
            })}
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Sort Options</span>
            ${window.Components.select({
              id: "rbac-sort-by",
              options: [
                { value: "name", label: "Sort by Name" },
                { value: "created", label: "Sort by Created Date" }
              ],
              value: sortBy
            })}
          </div>
        </div>
        <div class="flex gap-2 w-full lg:w-auto justify-end mt-2 lg:mt-0">
          ${window.Components.button({ variant: "outline", size: "sm", label: "Filter", onclick: "UI.handleRBACFilter()" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Reset", onclick: "UI.handleRBACFilterReset()" })}
        </div>
      </div>
    `;
  };

  // Bulk operation actions controls bar
  const renderBulkActions = () => {
    return `
      <div class="flex flex-wrap gap-2.5 items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl mb-4 text-xs font-semibold text-left animate-fadeIn">
        <div class="flex items-center gap-2">
          ${window.Components.select({
            id: "rbac-bulk-op",
            options: [
              { value: "", label: "Bulk Action" },
              { value: "activate", label: "Bulk Activate" },
              { value: "deactivate", label: "Bulk Deactivate" },
              { value: "delete", label: "Bulk Delete (Placeholder)" },
              { value: "export-csv", label: "Bulk Export CSV" },
              { value: "export-excel", label: "Bulk Export Excel" }
            ],
            value: ""
          })}
          ${window.Components.button({ variant: "primary", size: "sm", label: "Apply Action", onclick: "UI.submitRBACBulkAction()" })}
        </div>
        <div class="flex gap-2">
          ${window.Components.button({ variant: "outline", size: "sm", label: "Export CSV", icon: "download", onclick: "UI.handleRBACExport('csv')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Export Excel", icon: "download", onclick: "UI.handleRBACExport('excel')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Export PDF", icon: "download", onclick: "UI.showToast('Generating PDF audit format export...', 'success')" })}
          ${window.Components.button({ variant: "primary", size: "sm", label: "Create Custom Role", icon: "plus", onclick: "UI.triggerRBACCreateRole()" })}
        </div>
      </div>
    `;
  };

  // Renders standard Roles list sub-view
  const renderRolesTable = () => {
    let list = [...roleList];

    // Filter logic
    if (searchQuery) {
      list = list.filter(r => r.roleName.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (statusFilter) {
      list = list.filter(r => r.status === statusFilter);
    }
    if (roleTypeFilter) {
      const isCustomVal = roleTypeFilter === "custom";
      list = list.filter(r => r.isCustom === isCustomVal);
    }

    // Sort logic
    if (sortBy === "name") {
      list.sort((a, b) => a.roleName.localeCompare(b.roleName));
    } else if (sortBy === "created") {
      list.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
    }

    const isAllChecked = list.length > 0 && list.every(r => selectedIds.includes(r.roleName));

    return `
      ${renderRolesFilters()}
      ${renderBulkActions()}
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3 w-10">
                  <input type="checkbox" class="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" ${isAllChecked ? 'checked' : ''} onchange="UI.toggleRBACSelectAll(${isAllChecked})">
                </th>
                <th class="p-3">Role ID</th>
                <th class="p-3">Role Name</th>
                <th class="p-3">Description</th>
                <th class="p-3">Users Assigned</th>
                <th class="p-3">Status</th>
                <th class="p-3 font-mono">Created Date</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((item, idx) => {
                const isRowChecked = selectedIds.includes(item.roleName);
                const roleId = item.roleId || `ROL-00${idx + 1}`;
                return `
                  <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-all duration-150">
                    <td class="p-3 align-middle">
                      <input type="checkbox" class="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" value="${item.roleName}" ${isRowChecked ? 'checked' : ''} onchange="UI.toggleRBACRowSelect('${item.roleName}')">
                    </td>
                    <td class="p-3 font-mono font-bold align-middle">${roleId}</td>
                    <td class="p-3 font-extrabold text-slate-850 dark:text-slate-100 align-middle">${item.roleName}</td>
                    <td class="p-3 text-slate-500 max-w-xs truncate align-middle">${item.description}</td>
                    <td class="p-3 font-bold align-middle">${item.usersAssigned} Users</td>
                    <td class="p-3 align-middle">
                      <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-slate-100 text-slate-500 border-slate-200'}">${item.status}</span>
                    </td>
                    <td class="p-3 font-mono text-[10px] text-slate-450 align-middle">${item.createdDate}</td>
                    <td class="p-3 text-right align-middle">
                      <div class="flex gap-1 justify-end">
                        ${window.Components.button({ variant: "outline", size: "xs", label: "Manage Matrix", onclick: `UI.triggerRBACDetailsDrawer('${item.roleName}')` })}
                        ${window.Components.button({ variant: "outline", size: "xs", label: "Clone", onclick: `UI.handleCloneRBACRole('${item.roleName}')` })}
                        ${item.isCustom ? window.Components.button({ variant: "outline", size: "xs", label: "Archive", onclick: `UI.handleArchiveRBACRole('${item.roleName}')` }) : ""}
                      </div>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // Renders approvals queue workspace
  const renderApprovals = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Pending Access Permissions Workflows</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Request ID</th>
                <th class="p-3">Staff Name</th>
                <th class="p-3">Scope Requested</th>
                <th class="p-3">Justification Reason</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${pendingApprovals.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.id}</td>
                  <td class="p-3 font-bold text-slate-850 dark:text-slate-100">${item.userName}</td>
                  <td class="p-3 font-bold text-indigo-500">${item.requestedScope}</td>
                  <td class="p-3 text-slate-500">${item.reason}</td>
                  <td class="p-3 text-right align-middle">
                    ${item.status === "Pending" ? `
                      <div class="flex gap-1 justify-end">
                        ${window.Components.button({ variant: "primary", size: "xs", label: "Approve", onclick: `UI.handleApproveRBACRequest('${item.id}')` })}
                        ${window.Components.button({ variant: "outline", size: "xs", label: "Reject", onclick: `UI.handleRejectRBACRequest('${item.id}')` })}
                      </div>
                    ` : `<span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>`}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // Renders security audit logs timelines
  const renderAuditHistory = () => {
    return `
      <div class="glass-panel p-6 rounded-3xl text-left animate-fadeIn flex flex-col gap-4">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Audit Trails & Security Events logs</h3>
        <div class="flex flex-col gap-3 font-semibold text-xs text-slate-700 dark:text-slate-350">
          ${auditLogs.map(log => `
            <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex flex-col gap-1.5">
              <div class="flex justify-between items-center text-[9px] uppercase tracking-wider font-bold">
                <span class="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600">${log.type}</span>
                <span class="text-slate-400 font-mono">${log.timestamp}</span>
              </div>
              <h4 class="font-extrabold text-slate-850 dark:text-slate-100">${log.message}</h4>
              <p class="text-[10px] text-slate-500 font-mono">Operator ID: ${log.actor}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  };

  // Select body view
  let subviewHtml = "";
  if (activeSection === "roles") {
    subviewHtml = renderRolesTable();
  } else if (activeSection === "approvals") {
    subviewHtml = renderApprovals();
  } else if (activeSection === "audits") {
    subviewHtml = renderAuditHistory();
  }

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title Header -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Super Admin RBAC controls</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Role & Permission Management</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Configure role scopes access matrices, approve temporary permissions extensions, and monitor security audit logs.</p>
      </div>

      <!-- KPI Summary Cards -->
      ${kpisHtml}

      <!-- Menu views tabs -->
      ${menuTabsHtml}

      <!-- Render Tab content -->
      ${subviewHtml}

      <!-- Mount overlays sliders/dialogs -->
      <div id="rbac-details-drawer-mount"></div>
      <div id="rbac-modal-mount"></div>
    </div>
  `;
};

// Detailed Permissions grid drawer
window.Pages.renderRBACDetailsDrawer = function({
  role = {},
  assignedUsers = [],
  activeTab = "permissions"
} = {}) {
  const tabs = [
    { id: "general", label: "General & Staff" },
    { id: "permissions", label: "Permission Matrix Grid" },
    { id: "audit", label: "Role History logs" }
  ];

  const categories = [
    "Dashboard", "Students", "Franchises", "Investors", "Channel Partners",
    "Leads", "Training", "Payments", "Revenue Sharing", "Documents",
    "Reports", "Support", "Notifications", "Settings", "User Management", "Role Management"
  ];

  const permissions = [
    "View", "Create", "Edit", "Delete", "Approve", "Export", "Import", "Assign", "Manage"
  ];

  const tabsHtml = `
    <div class="flex border-b border-slate-200 dark:border-slate-800 select-none">
      ${tabs.map(t => `
        <button onclick="UI.setRBACProfileDrawerTab('${role.roleName}', '${t.id}')" class="flex-1 py-2.5 text-center text-[10px] font-black uppercase tracking-wider border-b-2 transition-all duration-200 ${activeTab === t.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'}">
          ${t.label}
        </button>
      `).join("")}
    </div>
  `;

  const renderGeneral = () => {
    return `
      <div class="flex flex-col gap-5 text-xs font-semibold text-left">
        <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
          <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Role Description</span>
          <p class="font-bold text-slate-850 dark:text-slate-200 mt-1 leading-relaxed">${role.description}</p>
        </div>

        <div class="flex flex-col gap-2">
          <div class="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Assigned Staff Members</span>
            ${window.Components.button({ variant: "outline", size: "xs", label: "Assign Role to User", onclick: `UI.triggerRBACAssignUser('${role.roleName}')` })}
          </div>
          <div class="flex flex-col gap-2">
            ${assignedUsers.length === 0 ? `
              <p class="text-center text-[10px] text-slate-400 py-3">No staff accounts currently assigned to this role.</p>
            ` : assignedUsers.map(user => `
              <div class="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
                <div>
                  <span class="font-bold text-slate-850 dark:text-slate-250 block">${user.name}</span>
                  <span class="text-[9px] text-slate-400 font-mono mt-0.5">${user.email}</span>
                </div>
                <div class="flex gap-1">
                  ${window.Components.button({ variant: "outline", size: "xs", label: "Transfer Ownership", onclick: `UI.handleRBACTransferOwnership('${role.roleName}', '${user.appNumber}')` })}
                  ${window.Components.button({ variant: "outline", size: "xs", label: "Remove Role", onclick: `UI.handleRBACRemoveUserRole('${role.roleName}', '${user.appNumber}')` })}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  };

  const renderPermissionsGrid = () => {
    return `
      <div class="flex flex-col gap-4 text-left">
        <div class="flex flex-wrap gap-2 justify-between items-center">
          <div class="flex gap-1.5">
            ${window.Components.button({ variant: "outline", size: "xs", label: "Select All", onclick: "UI.toggleRBACAllCheckboxes(true)" })}
            ${window.Components.button({ variant: "outline", size: "xs", label: "Clear All", onclick: "UI.toggleRBACAllCheckboxes(false)" })}
            ${window.Components.button({ variant: "outline", size: "xs", label: "Copy Permissions", onclick: "UI.showToast('Permissions copied to clipboard.', 'success')" })}
          </div>
          ${window.Components.button({ variant: "outline", size: "xs", label: "Clone Existing Role", onclick: `UI.handleCloneRBACRole('${role.roleName}')` })}
        </div>

        <div class="overflow-x-auto border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
          <table class="w-full border-collapse text-left text-[11px] font-semibold">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[8px] font-bold">
                <th class="p-2 w-28">Category</th>
                ${permissions.map(p => `<th class="p-2 text-center text-[8px] w-12">${p}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${categories.map(cat => {
                const randomCheck = () => Math.random() > 0.45;
                return `
                  <tr class="border-b border-slate-100 dark:border-slate-800">
                    <td class="p-2 font-bold text-slate-800 dark:text-slate-350">${cat}</td>
                    ${permissions.map(p => `
                      <td class="p-2 text-center align-middle">
                        <input type="checkbox" class="rbac-permission-box w-3.5 h-3.5 rounded text-blue-600 border-slate-300 focus:ring-blue-500" ${randomCheck() ? 'checked' : ''}>
                      </td>
                    `).join("")}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  const renderAuditTimeline = () => {
    const timelines = [
      { action: "Created role standard scope", timestamp: "2026-01-01 10:00", actor: "System Administrator", details: "Core standard security roles loaded." },
      { action: "Permission modified", timestamp: "2026-06-27 15:45", actor: "Super Administrator", details: "View settings check box ticked." }
    ];

    return `
      <div class="flex flex-col gap-3 text-left">
        ${timelines.map(log => `
          <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs">
            <span class="font-bold text-slate-800 dark:text-slate-200 block">${log.action}</span>
            <p class="text-[9px] text-slate-400 mt-1 font-mono">${log.timestamp} • Operator: ${log.actor}</p>
            <p class="text-[10px] text-slate-500 mt-0.5">${log.details}</p>
          </div>
        `).join("")}
      </div>
    `;
  };

  let tabBodyHtml = "";
  switch (activeTab) {
    case "general": tabBodyHtml = renderGeneral(); break;
    case "permissions": tabBodyHtml = renderPermissionsGrid(); break;
    case "audit": tabBodyHtml = renderAuditTimeline(); break;
    default: tabBodyHtml = renderPermissionsGrid(); break;
  }

  return `
    <div class="fixed inset-y-0 right-0 w-full max-w-2xl bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-[1050] flex flex-col justify-between animate-slideInRight" onclick="event.stopPropagation()">
      <div class="flex flex-col overflow-y-auto">
        <!-- Drawer Header -->
        <div class="p-6 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
              ${role.roleName.split(" ").map(w => w[0]).join("")}
            </div>
            <div>
              <h3 class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${role.roleName}</h3>
              <p class="text-[9px] text-slate-450 uppercase tracking-widest font-black mt-0.5">Role ID: ${role.roleId || 'ROL-001'} • Users Assigned: ${role.usersAssigned}</p>
            </div>
          </div>
          <button onclick="document.getElementById('rbac-details-drawer-mount').innerHTML=''" class="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Navigation Tabs selector -->
        ${tabsHtml}

        <!-- Tab Body -->
        <div class="p-6">
          ${tabBodyHtml}
        </div>
      </div>

      <!-- Action Panel controls -->
      <div class="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 flex flex-wrap gap-2 justify-between">
        <div class="flex gap-2">
          ${window.Components.button({ variant: "outline", size: "sm", label: role.status === 'Active' ? 'Deactivate Role' : 'Activate Role', onclick: `UI.handleRoleStatusUpdate('${role.roleName}', '${role.status === 'Active' ? 'inactive' : 'active'}')` })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Archive Role", onclick: `UI.handleArchiveRBACRole('${role.roleName}')` })}
        </div>
        ${window.Components.button({ variant: "primary", size: "sm", label: "Save Matrix Changes", onclick: "UI.submitSaveRBACPermissions()" })}
      </div>
    </div>
  `;
};
