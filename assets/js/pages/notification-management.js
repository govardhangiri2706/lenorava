/*
  =========================================
  LEARNOVA FRANCHISE HUB - NOTIFICATION MANAGEMENT
  =========================================
  Outbound alert broadcast management tracking email alerts, SMS bulletins, WhatsApp pushes, templates composer, and delivery timeline metrics.
*/

window.Pages = window.Pages || {};

window.Pages.notificationManagement = function({
  searchQuery = "",
  typeFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "scheduledTime",
  sortOrder = "desc",
  activeTab = "inbox",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.notificationMgtList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.recipientGroup.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === "" || item.type.toLowerCase() === typeFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesType && matchesStatus;
  });

  // Sort list
  filteredList.sort((a, b) => {
    let valA = a[sortKey] || "";
    let valB = b[sortKey] || "";

    if (typeof valA === "string") valA = valA.toLowerCase();
    if (typeof valB === "string") valB = valB.toLowerCase();

    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // Calculate totals
  const totalNotifications = rawList.length;
  const sentToday = rawList.filter(f => f.status === "Sent").length; // Mock sent today
  const scheduledNotifications = rawList.filter(f => f.status === "Scheduled").length;
  const failedNotifications = rawList.filter(f => f.status === "Failed").length;
  const broadcastMessages = rawList.filter(f => f.recipientGroup === "All Users").length;
  const deliveryRate = "98.2%";

  const kpisHtml = `
    <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total Alerts Run", value: totalNotifications.toString(), growth: "Outbound logs", icon: "bell", positive: true })}
      ${window.Components.kpiCard({ title: "Sent Success", value: sentToday.toString(), growth: "Dispatched", icon: "send", positive: true })}
      ${window.Components.kpiCard({ title: "Scheduled Runs", value: scheduledNotifications.toString(), growth: "Outbound queues", icon: "clock", positive: true })}
      ${window.Components.kpiCard({ title: "Failed Runs", value: failedNotifications.toString(), growth: "Delivery errors", icon: "alert-octagon", positive: failedNotifications === 0 })}
      ${window.Components.kpiCard({ title: "Broadcast Runs", value: broadcastMessages.toString(), growth: "Public lists", icon: "volume-2", positive: true })}
      ${window.Components.kpiCard({ title: "Avg Delivery Rate", value: deliveryRate, growth: "SLA target > 95%", icon: "check-circle", positive: true })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Alert(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Send Now", icon: "send", onclick: "UI.handleNotifyBulkAction('send')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Schedule Run", icon: "clock", onclick: "UI.handleNotifyBulkAction('schedule')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Delete Archives", icon: "trash-2", onclick: "UI.handleNotifyBulkAction('delete')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Export logs", icon: "download", onclick: "UI.handleNotifyBulkAction('export')" })}
      </div>
    </div>
  ` : "";

  // View tabs
  const getTabBtn = (tabId, label, icon) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "bg-blue-600 text-white shadow-lg"
      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700";
    return `
      <button onclick="UI.setNotifyActiveTab('${tabId}')" class="px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${activeStyle}">
        ${window.Helpers.icon(icon, "w-4 h-4")} ${label}
      </button>
    `;
  };

  const tabsHtml = `
    <div class="flex gap-2 mb-4">
      ${getTabBtn("inbox", "Broadcast Directory", "bell")}
      ${getTabBtn("analytics", "Delivery Analytics", "bar-chart-2")}
    </div>
  `;

  // Status mapping styles
  const statusStyles = {
    Draft: "bg-slate-150 text-slate-650 dark:bg-slate-800 dark:text-slate-400 border-slate-200/50 dark:border-slate-700/50",
    Scheduled: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Sending: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    Sent: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    Failed: "bg-red-500/10 text-red-600 border-red-500/20",
    Cancelled: "bg-orange-500/10 text-orange-600 border-orange-500/20"
  };

  // Switch Workspace content HTML
  let workspaceContentHtml = "";

  if (activeTab === "inbox") {
    const tableBody = filteredList.length > 0 ? filteredList.map(item => {
      const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
      return `
        <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
          <td class="p-3 align-middle">
            <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleNotifySelect('${item.appNumber}')" ${isChecked}>
          </td>
          <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
          <td class="p-3 text-xs text-slate-800 dark:text-slate-100 font-bold">${item.title}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400 font-semibold">${item.type}</td>
          <td class="p-3 text-xs text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider">${item.recipientGroup}</td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
          </td>
          <td class="p-3 text-xs text-slate-400 font-mono">${item.scheduledTime || "--"}</td>
          <td class="p-3 text-xs text-slate-400 font-mono">${item.sentTime || "--"}</td>
          <td class="p-3 text-xs text-slate-850 dark:text-slate-200 font-semibold">${item.createdBy}</td>
          <td class="p-3 align-middle text-right">
            <div class="relative inline-block text-left group">
              <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
              </button>
              <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
                <button onclick="UI.viewNotifyProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("eye", "w-3.5 h-3.5")} Preview Alert
                </button>
                <button onclick="UI.triggerNotifyAction('edit', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("edit", "w-3.5 h-3.5")} Edit Message
                </button>
                <button onclick="UI.triggerNotifyAction('duplicate', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("copy", "w-3.5 h-3.5")} Duplicate Draft
                </button>
                ${item.status === "Scheduled" ? `
                  <button onclick="UI.triggerNotifyAction('cancel', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-orange-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                    ${window.Helpers.icon("x-circle", "w-3.5 h-3.5")} Cancel Run
                  </button>
                ` : ""}
                ${item.status === "Draft" || item.status === "Scheduled" ? `
                  <button onclick="UI.triggerNotifyAction('send', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 font-semibold">
                    ${window.Helpers.icon("send", "w-3.5 h-3.5")} Send Alert Now
                  </button>
                ` : ""}
                <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                <button onclick="UI.triggerNotifyAction('delete', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("trash-2", "w-3.5 h-3.5")} Delete Outbound
                </button>
              </div>
            </div>
          </td>
        </tr>
      `;
    }).join("") : `
      <tr>
        <td colspan="12" class="p-8 text-center text-xs text-slate-400">
          <div class="flex flex-col items-center justify-center gap-2">
            ${window.Helpers.icon("search", "w-6 h-6 text-slate-300")}
            <span>No alerts matching selected filters found.</span>
          </div>
        </td>
      </tr>
    `;

    const isAllChecked = filteredList.length > 0 && filteredList.every(i => selectedIds.includes(i.appNumber)) ? "checked" : "";

    workspaceContentHtml = `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 animate-fadeIn">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3 w-10">
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleNotifySelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Alert ID</th>
                <th class="p-3">Title</th>
                <th class="p-3">Type</th>
                <th class="p-3">Recipients Group</th>
                <th class="p-3">Status</th>
                <th class="p-3">Scheduled Time</th>
                <th class="p-3">Sent Time</th>
                <th class="p-3">Created By</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${tableBody}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeTab === "analytics") {
    // Analytics view: SVG placeholders
    const chartTypes = window.Components.chartPlaceholder({
      type: "bar",
      title: "Alert Broadcasts volume by Notification Type",
      height: 120
    });

    const chartRates = window.Components.chartPlaceholder({
      type: "line",
      title: "Outbound alerts delivery rates growth trend",
      height: 120
    });

    workspaceContentHtml = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
        ${chartTypes}
        ${chartRates}
      </div>
    `;
  }

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 animate-fadeIn">
        <div class="flex flex-col gap-1">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Platform Alerts Coordinator</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Notification Management</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Compose broadcast updates, load presets email reminder templates, dispatch SMS bulletins, and inspect WhatsApp logs.</p>
        </div>
        <div>
          ${window.Components.button({ variant: "primary", size: "sm", label: "Create Notification", icon: "plus", onclick: "UI.triggerCreateNotify()" })}
        </div>
      </div>

      <!-- KPI cards stats summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-4">
          ${window.Components.textInput({
            id: "notify-search-input",
            placeholder: "Search by title, ID or recipient...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleNotifySearch(this.value)"
          })}
        </div>
        <!-- Type Filter -->
        <div class="md:col-span-4">
          ${window.Components.select({
            id: "notify-type-select",
            options: [
              { value: "", label: "All Types" },
              { value: "System Notifications", label: "System Notifications" },
              { value: "Email Notifications", label: "Email alerts" },
              { value: "SMS Bulletins", label: "SMS bulletins" },
              { value: "WhatsApp Alerts", label: "WhatsApp alerts" },
              { value: "Push Alerts", label: "Push notifications" },
              { value: "Announcements", label: "Platform Announcements" }
            ],
            value: typeFilter,
            onchange: "UI.handleNotifyTypeFilter(this.value)"
          })}
        </div>
        <!-- Status Filter -->
        <div class="md:col-span-4">
          ${window.Components.select({
            id: "notify-status-select",
            options: [
              { value: "", label: "All Statuses" },
              { value: "Draft", label: "Draft" },
              { value: "Scheduled", label: "Scheduled" },
              { value: "Sending", label: "Sending" },
              { value: "Sent", label: "Sent" },
              { value: "Failed", label: "Failed" },
              { value: "Cancelled", label: "Cancelled" }
            ],
            value: statusFilter,
            onchange: "UI.handleNotifyStatusFilter(this.value)"
          })}
        </div>
      </div>

      <!-- View selection tabs -->
      ${tabsHtml}

      <!-- Bulk actions bar -->
      ${bulkBarHtml}

      <!-- Main directories contents -->
      ${workspaceContentHtml}

      <!-- Mount overlays -->
      <div id="notify-profile-mount"></div>
      <div id="notify-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Side Drawer Overlay Compiler
window.Pages.renderNotificationProfileDrawer = function({ notification, logs, activeTab = "preview" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setNotifyProfileTab('${notification.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "preview") {
    // Delivery summary stats
    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <div class="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-3">
          <div><span class="text-slate-400">Outbound Status:</span> <span class="font-bold text-slate-800 dark:text-slate-200 uppercase">${notification.status}</span></div>
          <div><span class="text-slate-400">Target Recipients:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${notification.recipientGroup}</span></div>
          <div><span class="text-slate-400">Delivery Success rate:</span> <span class="font-bold text-emerald-600">98.5%</span></div>
          <div><span class="text-slate-450">Read Open rate:</span> <span class="font-bold text-indigo-500">84.2%</span></div>
        </div>
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-3">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Outbound delivery timelines progress</span>
          <div class="flex flex-col gap-2 relative pl-4 mt-1">
            <div class="absolute left-1.5 top-1 bottom-1 w-[2px] bg-slate-200 dark:bg-slate-800"></div>
            <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-emerald-500 z-10 flex items-center justify-center text-white"></div> <span>Created log entries (${notification.scheduledTime || "Ready"})</span></div>
            <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-emerald-500 z-10"></div> <span>Processed outbound nodes splits</span></div>
            <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full ${notification.status === 'Sent' ? 'bg-emerald-500' : 'bg-slate-300'} z-10"></div> <span>Dispatched to target roles gateways (${notification.sentTime || "Pending"})</span></div>
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "templates") {
    // Preset templates buttons loaders
    tabContentHtml = `
      <div class="flex flex-col gap-3 text-left animate-fadeIn text-xs">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Preset compositions templates</span>
        <p class="text-slate-500">Click a template below to load preset message guidelines into the preview body layout.</p>
        <div class="grid grid-cols-2 gap-2 max-h-36 overflow-y-auto pr-1">
          ${window.Components.button({ variant: "outline", size: "xs", label: "Welcome Onboard", onclick: `UI.loadNotifyTemplate('${notification.appNumber}', 'welcome')` })}
          ${window.Components.button({ variant: "outline", size: "xs", label: "Registration Approved", onclick: `UI.loadNotifyTemplate('${notification.appNumber}', 'approved')` })}
          ${window.Components.button({ variant: "outline", size: "xs", label: "Payment Reminder due", onclick: `UI.loadNotifyTemplate('${notification.appNumber}', 'payment')` })}
          ${window.Components.button({ variant: "outline", size: "xs", label: "Training LMS update", onclick: `UI.loadNotifyTemplate('${notification.appNumber}', 'training')` })}
          ${window.Components.button({ variant: "outline", size: "xs", label: "Support ticket resolve", onclick: `UI.loadNotifyTemplate('${notification.appNumber}', 'support')` })}
          ${window.Components.button({ variant: "outline", size: "xs", label: "General Announcement", onclick: `UI.loadNotifyTemplate('${notification.appNumber}', 'general')` })}
        </div>
      </div>
    `;
  } else if (activeTab === "send") {
    // Schedulers and instant sending
    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left text-xs animate-fadeIn">
        <div class="flex flex-col gap-2">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reschedule alert time</label>
          <div class="flex gap-2">
            ${window.Components.textInput({ id: "drawer-notify-schedule-time", type: "datetime-local", value: (notification.scheduledTime || "").replace(" ", "T") })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Reschedule", onclick: `UI.submitNotifySchedule('${notification.appNumber}')` })}
          </div>
        </div>
        <div class="border-t border-slate-100 dark:border-slate-800 pt-3 mt-1 flex flex-col gap-2">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Outbound Controls</label>
          <div class="flex gap-2">
            ${window.Components.button({ variant: "primary", size: "xs", label: "Send Dispatch Now", icon: "send", onclick: `UI.triggerNotifyAction('send', '${notification.appNumber}')` })}
            ${window.Components.button({ variant: "outline", size: "xs", label: "Cancel Scheduled Run", icon: "x-circle", onclick: `UI.triggerNotifyAction('cancel', '${notification.appNumber}')` })}
          </div>
        </div>
      </div>
    `;
  }

  // Audit history log mapping
  const logsHtml = logs.length > 0 ? logs.map(l => `
    <tr class="border-b border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400">
      <td class="p-2 font-mono">${l.date}</td>
      <td class="p-2 font-bold">${l.action}</td>
      <td class="p-2">${l.admin}</td>
      <td class="p-2 italic">${l.remarks}</td>
    </tr>
  `).join("") : `
    <tr>
      <td colspan="4" class="p-4 text-center text-[10px] text-slate-400">No activity registered.</td>
    </tr>
  `;

  return `
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissNotifyProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-4xl h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Alert ID: ${notification.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusStyles[notification.status] || ""}">${notification.status}</span>
          </div>
          <button onclick="UI.dismissNotifyProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Split Grid (Message Preview + Settings tabs) -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 my-4 flex-grow overflow-y-auto">
          <!-- Left side: message overview preview layout sheet -->
          <div class="md:col-span-6 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-4 flex flex-col justify-between text-xs font-sans shadow-inner">
            <div class="flex flex-col gap-3">
              <div class="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
                <span class="font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest text-[9px]">LMS Outbound Alert Dispatch Preview</span>
                <span class="text-[9px] text-slate-400 font-mono">${notification.type}</span>
              </div>
              <div class="flex flex-col gap-1.5 mt-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
                <div class="text-[10px] text-slate-400">Subject: <span class="font-bold text-slate-800 dark:text-slate-200">${notification.subject || "--"}</span></div>
                <div class="border-t border-slate-100 dark:border-slate-800 my-1.5"></div>
                <div id="drawer-preview-message-body-sheet" class="text-slate-700 dark:text-slate-355 leading-relaxed font-semibold italic text-xs">"${notification.message || "Enter message body..."}"</div>
              </div>
            </div>
            
            <div class="flex justify-center border-t border-slate-200/50 dark:border-slate-800/50 pt-3 mt-3">
              <span class="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Secure Broadcast payload.</span>
            </div>
          </div>

          <!-- Right side: Info tabs -->
          <div class="md:col-span-6 flex flex-col gap-4">
            <!-- Navigation Tabs -->
            <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2">
              ${getTabBtn("preview", "Summary & Stats")}
              ${getTabBtn("templates", "Preset Templates")}
              ${getTabBtn("send", "Outbound Schedulers")}
            </div>
            <div class="py-2 flex-grow overflow-y-auto">
              ${tabContentHtml}
            </div>
          </div>
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-display">Generation logs & scheduled runs history</span>
          <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden max-h-24 overflow-y-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/50 text-[8px] font-bold text-slate-400 uppercase">
                  <th class="p-2">Date</th>
                  <th class="p-2">Action</th>
                  <th class="p-2">Admin</th>
                  <th class="p-2">Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${logsHtml}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="flex justify-end gap-2 border-t border-slate-100 dark:border-slate-800 pt-4 mt-4">
          ${notification.status === "Draft" || notification.status === "Scheduled" ? `
            ${window.Components.button({ variant: "primary", size: "sm", label: "Send Dispatch Now", icon: "send", onclick: `UI.triggerNotifyAction('send', '${notification.appNumber}')` })}
          ` : ""}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Edit Message", icon: "edit", onclick: `UI.triggerNotifyAction('edit', '${notification.appNumber}')` })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel Scheduled Run", icon: "x-circle", onclick: `UI.triggerNotifyAction('cancel', '${notification.appNumber}')` })}
        </div>

      </div>
    </div>
  `;
};
