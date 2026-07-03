/*
  =========================================
  LEARNOVA FRANCHISE HUB - SUPPORT TICKET MANAGEMENT
  =========================================
  Central Help Desk module tracking customer support tickets, conversation timeline threads, reassignment desk, and resolution logs.
*/

window.Pages = window.Pages || {};

window.Pages.supportTicketManagement = function({
  searchQuery = "",
  statusFilter = "",
  priorityFilter = "",
  catFilter = "",
  roleFilter = "",
  selectedIds = [],
  sortKey = "createdDate",
  sortOrder = "desc",
  activeTab = "inbox",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.ticketList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.requester.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesPriority = priorityFilter === "" || item.priority.toLowerCase() === priorityFilter.toLowerCase();
    const matchesCat = catFilter === "" || item.category.toLowerCase() === catFilter.toLowerCase();
    const matchesRole = roleFilter === "" || item.role.toLowerCase() === roleFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesPriority && matchesCat && matchesRole;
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
  const totalTickets = rawList.length;
  const openTickets = rawList.filter(f => f.status === "Open" || f.status === "Assigned").length;
  const progressTickets = rawList.filter(f => f.status === "In Progress").length;
  const resolvedTickets = rawList.filter(f => f.status === "Resolved" || f.status === "Closed").length;
  const escalatedTickets = rawList.filter(f => f.priority === "Critical").length;
  const avgResolutionTime = "4.2 Hours";

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total Help Desk Tickets", value: totalTickets.toString(), growth: `${openTickets} Pending`, icon: "life-buoy", positive: true })}
      ${window.Components.kpiCard({ title: "In Progress Tickets", value: progressTickets.toString(), growth: "Active reviews", icon: "activity", positive: true })}
      ${window.Components.kpiCard({ title: "Critical Escalated", value: escalatedTickets.toString(), growth: "Action required", icon: "alert-triangle", positive: escalatedTickets === 0 })}
      ${window.Components.kpiCard({ title: "Avg Resolution Time", value: avgResolutionTime, growth: "SLA target < 6h", icon: "clock", positive: true })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Ticket(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Assign Staff", icon: "user-check", onclick: "UI.handleTicketBulkAction('assign')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Settle Close", icon: "check-circle", onclick: "UI.handleTicketBulkAction('close')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Change Status", icon: "refresh-cw", onclick: "UI.handleTicketBulkAction('status')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Export CSV", icon: "download", onclick: "UI.handleTicketBulkAction('export')" })}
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
      <button onclick="UI.setTicketActiveTab('${tabId}')" class="px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${activeStyle}">
        ${window.Helpers.icon(icon, "w-4 h-4")} ${label}
      </button>
    `;
  };

  const tabsHtml = `
    <div class="flex gap-2 mb-4">
      ${getTabBtn("inbox", "Ticket Inbox", "inbox")}
      ${getTabBtn("analytics", "Help Desk Analytics", "bar-chart-2")}
    </div>
  `;

  // Status mapping styles
  const statusStyles = {
    Open: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Assigned: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
    "In Progress": "bg-amber-500/10 text-amber-600 border-amber-500/20",
    "Waiting for Response": "bg-purple-500/10 text-purple-600 border-purple-500/20",
    Resolved: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    Closed: "bg-slate-400/10 text-slate-500 border-slate-400/20",
    Cancelled: "bg-red-500/10 text-red-600 border-red-500/20"
  };

  // Priority mapping styles
  const priorityStyles = {
    Low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    Medium: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    High: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    Critical: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 font-bold"
  };

  // Switch Workspace content HTML
  let workspaceContentHtml = "";

  if (activeTab === "inbox") {
    const tableBody = filteredList.length > 0 ? filteredList.map(item => {
      const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
      return `
        <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
          <td class="p-3 align-middle">
            <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleTicketSelect('${item.appNumber}')" ${isChecked}>
          </td>
          <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
          <td class="p-3 text-xs text-slate-800 dark:text-slate-100">
            <div class="flex flex-col">
              <span class="font-bold">${item.subject}</span>
              <span class="text-[10px] text-slate-400">${item.category}</span>
            </div>
          </td>
          <td class="p-3 text-xs text-slate-700 dark:text-slate-300">
            <div class="flex flex-col">
              <span class="font-semibold">${item.requester}</span>
              <span class="text-[9px] text-indigo-500 font-black uppercase">${item.role}</span>
            </div>
          </td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded text-[9px] font-bold ${priorityStyles[item.priority] || ""}">${item.priority}</span>
          </td>
          <td class="p-3 text-xs text-slate-850 dark:text-slate-200 font-semibold">${item.assignedTo}</td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
          </td>
          <td class="p-3 text-xs text-slate-400 font-mono">${item.createdDate}</td>
          <td class="p-3 align-middle text-right">
            <div class="relative inline-block text-left group">
              <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
              </button>
              <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
                <button onclick="UI.viewTicketProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("message-square", "w-3.5 h-3.5")} View Thread
                </button>
                <button onclick="UI.triggerTicketAction('assign-staff', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("user-check", "w-3.5 h-3.5")} Assign Staff
                </button>
                <button onclick="UI.triggerTicketAction('status', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("refresh-cw", "w-3.5 h-3.5")} Change Status
                </button>
                <button onclick="UI.triggerTicketAction('note', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("file-text", "w-3.5 h-3.5")} Add Internal Note
                </button>
                <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                ${item.status !== "Closed" ? `
                  <button onclick="UI.triggerTicketAction('close', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 font-semibold">
                    ${window.Helpers.icon("check-circle", "w-3.5 h-3.5")} Close Ticket
                  </button>
                ` : `
                  <button onclick="UI.triggerTicketAction('reopen', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                    ${window.Helpers.icon("rotate-ccw", "w-3.5 h-3.5")} Reopen Ticket
                  </button>
                `}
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
            <span>No tickets matching selected filters found.</span>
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
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleTicketSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Ticket ID</th>
                <th class="p-3">Subject</th>
                <th class="p-3">Requester</th>
                <th class="p-3">Priority</th>
                <th class="p-3">Assigned To</th>
                <th class="p-3">Status</th>
                <th class="p-3">Created Date</th>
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
    // Analytics View: SVG placeholders
    const chartCategories = window.Components.chartPlaceholder({
      type: "bar",
      title: "Support Tickets distribution by Category",
      height: 120
    });

    const chartStatuses = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly ticket volume trend",
      height: 120
    });

    workspaceContentHtml = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
        ${chartCategories}
        ${chartStatuses}
      </div>
    `;
  }

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 animate-fadeIn">
        <div class="flex flex-col gap-1">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Platform Help Desk</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Support Ticket Management</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Manage all student support issues, franchisee center queries, investor requests, and technical escalations.</p>
        </div>
        <div>
          ${window.Components.button({ variant: "primary", size: "sm", label: "Create Support Ticket", icon: "plus", onclick: "UI.triggerCreateTicket()" })}
        </div>
      </div>

      <!-- KPI stats cards summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-3">
          ${window.Components.textInput({
            id: "ticket-search-input",
            placeholder: "Search ID, requester, subject...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleTicketSearch(this.value)"
          })}
        </div>
        <!-- Priority Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "ticket-priority-select",
            options: [
              { value: "", label: "All Priorities" },
              { value: "Low", label: "Low" },
              { value: "Medium", label: "Medium" },
              { value: "High", label: "High" },
              { value: "Critical", label: "Critical" }
            ],
            value: priorityFilter,
            onchange: "UI.handleTicketPriorityFilter(this.value)"
          })}
        </div>
        <!-- Status Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "ticket-status-select",
            options: [
              { value: "", label: "All Statuses" },
              { value: "Open", label: "Open" },
              { value: "Assigned", label: "Assigned" },
              { value: "In Progress", label: "In Progress" },
              { value: "Waiting for Response", label: "Waiting for Response" },
              { value: "Resolved", label: "Resolved" },
              { value: "Closed", label: "Closed" }
            ],
            value: statusFilter,
            onchange: "UI.handleTicketStatusFilter(this.value)"
          })}
        </div>
        <!-- Category Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "ticket-cat-select",
            options: [
              { value: "", label: "All Categories" },
              { value: "Technical Support", label: "Technical Support" },
              { value: "Account Issues", label: "Account Issues" },
              { value: "Payments", label: "Payments" },
              { value: "Training", label: "Training" },
              { value: "Franchise", label: "Franchise" },
              { value: "Investor", label: "Investor" }
            ],
            value: catFilter,
            onchange: "UI.handleTicketCatFilter(this.value)"
          })}
        </div>
        <!-- Role Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "ticket-role-select",
            options: [
              { value: "", label: "All Roles" },
              { value: "Students", label: "Students" },
              { value: "Franchisees", label: "Franchisees" },
              { value: "Investors", label: "Investors" },
              { value: "Channel Partners", label: "Channel Partners" }
            ],
            value: roleFilter,
            onchange: "UI.handleTicketRoleFilter(this.value)"
          })}
        </div>
      </div>

      <!-- View selection tabs -->
      ${tabsHtml}

      <!-- Bulk actions bar -->
      ${bulkBarHtml}

      <!-- Main inbox workspace contents -->
      ${workspaceContentHtml}

      <!-- Mount overlays -->
      <div id="ticket-profile-mount"></div>
      <div id="ticket-modal-mount"></div>
    </div>
  `;
};

// 2. Ticket profile side drawer compiler
window.Pages.renderTicketProfileDrawer = function({ ticket, logs, activeTab = "info" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setTicketProfileTab('${ticket.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "info") {
    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <div class="flex flex-col gap-2">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Issue Description</span>
          <p class="text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-3 font-semibold leading-relaxed">"${ticket.description || "No description provided."}"</p>
        </div>
        <div class="grid grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-800 pt-3">
          <div><span class="text-slate-400">Requester Email:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${ticket.email || "support@learnova.com"}</span></div>
          <div><span class="text-slate-400">Category:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${ticket.category}</span></div>
          <div><span class="text-slate-400">Priority:</span> <span class="font-bold text-red-600 dark:text-red-400 font-mono">${ticket.priority}</span></div>
          <div><span class="text-slate-400">Assigned representative:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${ticket.assignedTo || "Unassigned"}</span></div>
        </div>
      </div>
    `;
  } else if (activeTab === "assignment") {
    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn text-xs">
        <div class="flex flex-col gap-2">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assign/Reassign Ticket Staff</label>
          <div class="flex gap-2">
            ${window.Components.select({
              id: "drawer-assign-staff-select",
              options: [
                { value: "Anil Mehta", label: "Anil Mehta" },
                { value: "Vikram Sen", label: "Vikram Sen" },
                { value: "Ramesh Sharma", label: "Ramesh Sharma" }
              ],
              value: ticket.assignedTo || "Anil Mehta"
            })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Reassign", onclick: `UI.submitTicketStaffAssign('${ticket.appNumber}')` })}
          </div>
        </div>
        <div class="border-t border-slate-100 dark:border-slate-800 pt-3 mt-1 flex flex-col gap-2">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Escalate Ticket Priority</label>
          <div class="flex gap-2">
            ${window.Components.button({ variant: "outline", size: "xs", label: "Escalate to Critical", icon: "alert-triangle", onclick: `UI.triggerTicketAction('escalate', '${ticket.appNumber}')` })}
            ${window.Components.button({ variant: "outline", size: "xs", label: "Mark Waiting Response", icon: "clock", onclick: `UI.triggerTicketAction('waiting', '${ticket.appNumber}')` })}
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "notes") {
    // Notes Tab: lists internal comments log, and entry block
    const notes = ticket.internalNotes || [
      { author: "Anil Mehta", date: "2026-06-26 14:20", text: "Customer verified their payment transaction ref. Checked ledger bank receipts, looks good." }
    ];

    const notesHtml = notes.map(n => `
      <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-xs mb-2">
        <div class="flex justify-between items-center text-[10px] text-slate-400 font-mono">
          <span class="font-bold text-slate-700 dark:text-slate-300">${n.author}</span>
          <span>${n.date}</span>
        </div>
        <p class="text-slate-600 dark:text-slate-450 italic mt-1 leading-relaxed">"${n.text}"</p>
      </div>
    `).join("");

    tabContentHtml = `
      <div class="flex flex-col gap-3 text-left animate-fadeIn">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Internal notes ledger</span>
        <div class="max-h-36 overflow-y-auto pr-1">
          ${notesHtml}
        </div>
        <div class="flex gap-2 items-center mt-1 border-t border-slate-100 dark:border-slate-800 pt-3">
          ${window.Components.textInput({ id: "drawer-internal-note-input", placeholder: "Type internal note remark..." })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Add Note", onclick: `UI.submitTicketInternalNote('${ticket.appNumber}')` })}
        </div>
      </div>
    `;
  } else if (activeTab === "resolution") {
    tabContentHtml = `
      <div class="flex flex-col gap-3 text-left animate-fadeIn text-xs">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Resolution Summary</span>
        <p class="text-slate-500">Document the final resolution summary details before closing this ticket.</p>
        <textarea id="drawer-resolution-summary-text" class="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3 text-slate-800 dark:text-slate-200 text-xs focus:ring-blue-500 focus:border-blue-500 h-24" placeholder="Enter resolution description details...">${ticket.resolutionSummary || ""}</textarea>
        <div class="flex justify-end pt-1">
          ${window.Components.button({ variant: "primary", size: "sm", label: "Save & Close Ticket", icon: "check-circle", onclick: `UI.submitTicketResolve('${ticket.appNumber}')` })}
        </div>
      </div>
    `;
  }

  // Conversation thread activity log timeline
  const chatMessages = ticket.conversationsThread || [
    { sender: "System", time: "2026-06-25 10:00", text: "Support ticket registered successfully by requester.", system: true },
    { sender: "Requester", time: "2026-06-25 10:05", text: "Hello help desk, my franchise royalty fee billing invoice displays wrong tax. Please fix CGST/SGST calculations." },
    { sender: "Staff Representative", time: "2026-06-26 14:30", text: "Hello! We reviewed your payments references. CGST scaled back to 9% as per zonal norms. Re-downloading statement should display updated calculations." }
  ];

  const threadHtml = chatMessages.map(m => {
    if (m.system) {
      return `
        <div class="flex justify-center my-2">
          <span class="px-2 py-0.5 rounded-full text-[8px] bg-slate-100 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 text-slate-400 font-mono tracking-wider uppercase">${m.sender}: ${m.text}</span>
        </div>
      `;
    }

    const isStaff = m.sender === "Staff Representative" || m.sender === "System Administrator";
    const bgStyle = isStaff
      ? "bg-blue-50/50 dark:bg-blue-950/15 border-blue-100/50 dark:border-blue-900/30 text-right ml-12"
      : "bg-slate-50 dark:bg-slate-950 border-slate-200/50 dark:border-slate-800/50 text-left mr-12 shadow-sm";

    return `
      <div class="p-3 border rounded-2xl mb-3 text-xs flex flex-col gap-1 ${bgStyle}">
        <div class="flex justify-between items-center text-[9px] text-slate-400 font-mono">
          <span class="font-bold ${isStaff ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-350'}">${m.sender}</span>
          <span>${m.time}</span>
        </div>
        <p class="text-slate-700 dark:text-slate-300 font-semibold leading-relaxed mt-1">"${m.text}"</p>
      </div>
    `;
  }).join("");

  // Audit Logs mapping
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
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissTicketProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-4xl h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Ticket ID: ${ticket.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusStyles[ticket.status] || ""}">${ticket.status}</span>
          </div>
          <button onclick="UI.dismissTicketProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Split Grid (Timeline conversation + Info tabs) -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 my-4 flex-grow overflow-y-auto">
          
          <!-- Left Timeline Conversation replying logs thread -->
          <div class="md:col-span-6 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex flex-col justify-between p-4 bg-slate-50/20 dark:bg-slate-950/5 text-xs shadow-inner">
            <div class="flex flex-col gap-3 overflow-y-auto max-h-[48vh] pr-1 flex-grow">
              <div class="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
                <span class="font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest text-[9px]">Conversation Timeline Thread</span>
                <span class="text-[9px] text-slate-400 font-mono">Channel: Secure CRM portal</span>
              </div>
              <div class="flex-grow">
                ${threadHtml}
              </div>
            </div>
            
            <!-- Chat reply field -->
            <div class="border-t border-slate-200/50 dark:border-slate-800/50 pt-3 mt-3 flex flex-col gap-2">
              <textarea id="drawer-chat-reply-textarea" class="w-full border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-2 text-slate-800 dark:text-slate-200 text-xs focus:ring-blue-500 focus:border-blue-500 h-16 resize-none" placeholder="Type response message here..."></textarea>
              <div class="flex justify-end">
                ${window.Components.button({ variant: "primary", size: "xs", label: "Send Response Message", icon: "send", onclick: `UI.submitTicketChatReply('${ticket.appNumber}')` })}
              </div>
            </div>
          </div>

          <!-- Right side Tabs info -->
          <div class="md:col-span-6 flex flex-col gap-4">
            <!-- Navigation Tabs -->
            <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2">
              ${getTabBtn("info", "Details")}
              ${getTabBtn("assignment", "Assignment")}
              ${getTabBtn("notes", "Internal Notes")}
              ${getTabBtn("resolution", "Resolution Summary")}
            </div>
            <div class="py-2 flex-grow overflow-y-auto">
              ${tabContentHtml}
            </div>
          </div>
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-display">Ticket Activity logs & status history</span>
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
          ${ticket.status !== "Closed" ? `
            ${window.Components.button({ variant: "primary", size: "sm", label: "Close Ticket", icon: "check-circle", onclick: `UI.triggerTicketAction('close', '${ticket.appNumber}')` })}
          ` : `
            ${window.Components.button({ variant: "primary", size: "sm", label: "Reopen Ticket", icon: "rotate-ccw", onclick: `UI.triggerTicketAction('reopen', '${ticket.appNumber}')` })}
          `}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Change Status", icon: "refresh-cw", onclick: `UI.triggerTicketAction('status', '${ticket.appNumber}')` })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Export Ticket Log", icon: "download", onclick: `UI.showToast('Exporting ticket ledger PDF...', 'success')` })}
        </div>

      </div>
    </div>
  `;
};
