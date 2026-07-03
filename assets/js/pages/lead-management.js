/*
  =========================================
  LEARNOVA FRANCHISE HUB - LEAD MANAGEMENT
  =========================================
  Roster CRM workspace for enquiries, pipelines, notes logging, and conversion actions.
*/

window.Pages = window.Pages || {};

window.Pages.leadManagement = function({
  searchQuery = "",
  sourceFilter = "",
  priorityFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "createdDate",
  sortOrder = "desc",
  activeTab = "kanban", // kanban, table, analytics
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.leadList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSource = sourceFilter === "" || item.source.toLowerCase() === sourceFilter.toLowerCase();
    const matchesPriority = priorityFilter === "" || item.priority.toLowerCase() === priorityFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesSource && matchesPriority && matchesStatus;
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
  const total = rawList.length;
  const newLeads = rawList.filter(f => f.status === "New").length;
  const contacted = rawList.filter(f => f.status === "Contacted").length;
  const qualified = rawList.filter(f => f.status === "Qualified").length;
  const converted = rawList.filter(f => f.status === "Converted").length;
  const lost = rawList.filter(f => f.status === "Lost").length;
  const highPriority = rawList.filter(f => f.priority === "High" || f.priority === "Urgent").length;
  const todayFollowups = rawList.filter(f => f.followupDate === "2026-06-27").length;

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total Leads", value: total.toString(), growth: "+12.4%", icon: "users", positive: true })}
      ${window.Components.kpiCard({ title: "Today's Follow-ups", value: todayFollowups.toString(), growth: `${todayFollowups} Followups`, icon: "clock", positive: todayFollowups === 0 })}
      ${window.Components.kpiCard({ title: "Qualified Leads", value: qualified.toString(), growth: "+8.5%", icon: "user-check", positive: true })}
      ${window.Components.kpiCard({ title: "Converted Deals", value: converted.toString(), growth: `${((converted/total)*100).toFixed(0)}% Ratio`, icon: "check-circle", positive: true })}
      ${window.Components.kpiCard({ title: "New Leads", value: newLeads.toString(), growth: "Uncontacted", icon: "user-plus", positive: false })}
      ${window.Components.kpiCard({ title: "Contacted Leads", value: contacted.toString(), growth: "In Pipeline", icon: "phone", positive: true })}
      ${window.Components.kpiCard({ title: "High Priority Deals", value: highPriority.toString(), growth: "Action Required", icon: "alert-triangle", positive: false })}
      ${window.Components.kpiCard({ title: "Lost Opportunities", value: lost.toString(), growth: "Deals lost", icon: "user-x", positive: true })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Lead(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Assign Representative", icon: "user-plus", onclick: "UI.handleLeadBulkAction('assign')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Change Status", icon: "check", onclick: "UI.handleLeadBulkAction('status')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Delete", icon: "trash-2", onclick: "UI.handleLeadBulkAction('delete')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Export", icon: "download", onclick: "UI.handleLeadBulkAction('export')" })}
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
      <button onclick="UI.setLeadActiveTab('${tabId}')" class="px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${activeStyle}">
        ${window.Helpers.icon(icon, "w-4 h-4")} ${label}
      </button>
    `;
  };

  const tabsHtml = `
    <div class="flex gap-2 mb-4">
      ${getTabBtn("kanban", "Pipeline Kanban", "layout-grid")}
      ${getTabBtn("table", "Table Roster", "list")}
      ${getTabBtn("analytics", "Analytics", "bar-chart-2")}
    </div>
  `;

  // Priority Styles mapping
  const priorityStyles = {
    Low: "bg-slate-100 text-slate-600 border-slate-200",
    Medium: "bg-blue-100 text-blue-600 border-blue-200",
    High: "bg-amber-100 text-amber-700 border-amber-200",
    Urgent: "bg-red-100 text-red-600 border-red-200 animate-pulse"
  };

  const statusStyles = {
    New: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Contacted: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    Qualified: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    "Demo Scheduled": "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
    Negotiation: "bg-pink-500/10 text-pink-600 border-pink-500/20",
    Converted: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    Lost: "bg-slate-400/10 text-slate-500 border-slate-400/20"
  };

  // Switch Workspace content HTML
  let workspaceContentHtml = "";

  if (activeTab === "kanban") {
    // Stage Columns
    const stages = ["New", "Contacted", "Qualified", "Demo Scheduled", "Negotiation", "Converted", "Lost"];
    const stageColumnsHtml = stages.map(stage => {
      const stageLeads = filteredList.filter(l => l.status === stage);
      
      const cardsHtml = stageLeads.length > 0 ? stageLeads.map(lead => `
        <div onclick="UI.viewLeadProfile('${lead.appNumber}')" class="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-xl p-3.5 shadow-sm hover:shadow-md cursor-pointer flex flex-col gap-2.5 transition-all text-left">
          <div class="flex justify-between items-center">
            <span class="text-[9px] font-mono font-bold text-slate-400">${lead.appNumber}</span>
            <span class="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase border ${priorityStyles[lead.priority] || ""}">${lead.priority}</span>
          </div>
          <div class="flex flex-col gap-0.5">
            <h4 class="text-xs font-bold text-slate-800 dark:text-slate-100">${lead.name}</h4>
            <span class="text-[10px] text-slate-400 flex items-center gap-1">
              ${window.Helpers.icon("globe", "w-3 h-3")} ${lead.source}
            </span>
          </div>
          <div class="flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-2 text-[9px] text-slate-400">
            <span class="flex items-center gap-1">
              ${window.Helpers.icon("user", "w-3 h-3")} ${lead.assignedTo || "Unassigned"}
            </span>
            <span class="flex items-center gap-1 ${lead.followupDate === '2026-06-27' ? 'text-amber-500 font-bold' : ''}">
              ${window.Helpers.icon("calendar", "w-3 h-3")} ${lead.followupDate || "No date"}
            </span>
          </div>
        </div>
      `).join("") : `<div class="text-[10px] text-slate-400 italic text-center py-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">Empty Stage</div>`;

      return `
        <div class="flex-1 min-w-[240px] bg-slate-50/50 dark:bg-slate-900/10 border border-slate-200/50 dark:border-slate-800/50 p-3 rounded-2xl flex flex-col gap-3 max-h-[60vh] overflow-y-auto pr-1">
          <div class="flex justify-between items-center border-b border-slate-200/60 dark:border-slate-800/60 pb-2">
            <span class="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">${stage}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">${stageLeads.length}</span>
          </div>
          <div class="flex flex-col gap-2">
            ${cardsHtml}
          </div>
        </div>
      `;
    }).join("");

    workspaceContentHtml = `
      <div class="flex gap-4 overflow-x-auto pb-4 max-w-full">
        ${stageColumnsHtml}
      </div>
    `;
  } else if (activeTab === "table") {
    const tableBody = filteredList.length > 0 ? filteredList.map(item => {
      const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
      return `
        <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
          <td class="p-3 align-middle">
            <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleLeadSelect('${item.appNumber}')" ${isChecked}>
          </td>
          <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
          <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.mobile}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.email}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.source}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.assignedTo || "Unassigned"}</td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded text-[8px] font-bold border uppercase ${priorityStyles[item.priority] || ""}">${item.priority}</span>
          </td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
          </td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.followupDate || "N/A"}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.createdDate}</td>
          <td class="p-3 align-middle text-right">
            <div class="relative inline-block text-left group">
              <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
              </button>
              <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
                <button onclick="UI.viewLeadProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("eye", "w-3.5 h-3.5")} View Lead
                </button>
                <button onclick="UI.editLeadProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("edit", "w-3.5 h-3.5")} Edit Lead
                </button>
                <button onclick="UI.triggerLeadAction('assign', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("user-plus", "w-3.5 h-3.5")} Assign Representative
                </button>
                <button onclick="UI.triggerLeadAction('status', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("check", "w-3.5 h-3.5")} Change Status
                </button>
                <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                <button onclick="UI.triggerLeadAction('convert-student', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("graduation-cap", "w-3.5 h-3.5")} Convert to Student
                </button>
                <button onclick="UI.triggerLeadAction('convert-franchise', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("briefcase", "w-3.5 h-3.5")} Convert to Franchise
                </button>
                <button onclick="UI.triggerLeadAction('convert-investor', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-purple-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("trending-up", "w-3.5 h-3.5")} Convert to Investor
                </button>
                <button onclick="UI.triggerLeadAction('convert-partner', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-orange-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("users", "w-3.5 h-3.5")} Convert to Partner
                </button>
                <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                <button onclick="UI.triggerLeadAction('lost', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("slash", "w-3.5 h-3.5")} Mark as Lost
                </button>
                <button onclick="UI.triggerLeadAction('delete', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("trash-2", "w-3.5 h-3.5")} Delete Lead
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
            <span>No leads matching search criteria found.</span>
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
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleLeadSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Lead ID</th>
                <th class="p-3">Lead Name</th>
                <th class="p-3">Mobile</th>
                <th class="p-3">Email</th>
                <th class="p-3">Source</th>
                <th class="p-3">Assigned To</th>
                <th class="p-3">Priority</th>
                <th class="p-3">Status</th>
                <th class="p-3">Follow-up</th>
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
    // Analytics View: Sources distributions and conversions SVG line graphs
    const chartSources = window.Components.chartPlaceholder({
      type: "bar",
      title: "Lead Acquisition Sources",
      height: 120
    });

    const chartConversions = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly Conversion Ratios",
      height: 120
    });

    workspaceContentHtml = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
        ${chartSources}
        ${chartConversions}
      </div>
    `;
  }

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 animate-fadeIn">
        <div class="flex flex-col gap-1">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Central CRM Workspace</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Lead Management Workspace</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Add manual enquiries, manage drag-and-drop pipeline stages, assign reps, and log follow-up notes details.</p>
        </div>
        <div>
          ${window.Components.button({ variant: "primary", size: "sm", label: "Add Manual Lead", icon: "plus", onclick: "UI.triggerAddLead()" })}
        </div>
      </div>

      <!-- KPI summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-4">
          ${window.Components.textInput({
            id: "lead-search-input",
            placeholder: "Search by lead ID, name or email address...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleLeadSearch(this.value)"
          })}
        </div>
        <!-- Source Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "lead-source-select",
            options: [
              { value: "", label: "All Lead Sources" },
              { value: "Website", label: "Website Enquiries" },
              { value: "Franchise Application", label: "Franchise Application" },
              { value: "Student Registration", label: "Student Registration" },
              { value: "Channel Partner Referral", label: "Partner Referral" },
              { value: "Investor Enquiry", label: "Investor Enquiry" },
              { value: "WhatsApp", label: "WhatsApp Chat" },
              { value: "Phone Call", label: "Phone Call" },
              { value: "Walk-in", label: "Walk-in Lead" }
            ],
            value: sourceFilter,
            onchange: "UI.handleLeadSourceFilter(this.value)"
          })}
        </div>
        <!-- Priority Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "lead-priority-select",
            options: [
              { value: "", label: "All Priorities" },
              { value: "Low", label: "Low Priority" },
              { value: "Medium", label: "Medium Priority" },
              { value: "High", label: "High Priority" },
              { value: "Urgent", label: "Urgent Priority" }
            ],
            value: priorityFilter,
            onchange: "UI.handleLeadPriorityFilter(this.value)"
          })}
        </div>
        <!-- Status Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "lead-status-select",
            options: [
              { value: "", label: "All Status Stages" },
              { value: "New", label: "New Opportunity" },
              { value: "Contacted", label: "Contacted" },
              { value: "Qualified", label: "Qualified" },
              { value: "Demo Scheduled", label: "Demo Scheduled" },
              { value: "Negotiation", label: "Negotiation" },
              { value: "Converted", label: "Converted" },
              { value: "Lost", label: "Lost Opportunity" }
            ],
            value: statusFilter,
            onchange: "UI.handleLeadStatusFilter(this.value)"
          })}
        </div>
        <!-- Exports -->
        <div class="md:col-span-1 flex justify-end">
          <div class="relative group inline-block text-left w-full">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Export", icon: "download", fullWidth: true })}
            <div class="hidden group-hover:block absolute right-0 top-full mt-1 w-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-xs">
              <button onclick="UI.handleLeadExport('csv')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
                ${window.Helpers.icon("file-text", "w-3.5 h-3.5")} CSV Format
              </button>
              <button onclick="UI.handleLeadExport('xlsx')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
                ${window.Helpers.icon("file", "w-3.5 h-3.5")} Excel Sheet
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- View Selection Tabs -->
      ${tabsHtml}

      <!-- Bulk actions bar -->
      ${bulkBarHtml}

      <!-- Main Workspace content -->
      ${workspaceContentHtml}

      <!-- Mount overlays -->
      <div id="lead-profile-mount"></div>
      <div id="lead-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Side Drawer Overlay Compiler
window.Pages.renderLeadProfileDrawer = function({ lead, logs, activeTab = "details" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setLeadProfileTab('${lead.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "details") {
    // Details Tab: personal + contact + docs + conversion actions
    const docs = ["Business_Card.jpg", "Product_Proposal_Quotation.pdf"];
    const docHtml = docs.map(docName => `
      <div class="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-[11px]">
        <div class="flex items-center gap-1.5">
          <div class="text-slate-400">${window.Helpers.icon("file-text", "w-3.5 h-3.5")}</div>
          <span class="font-semibold text-slate-700 dark:text-slate-300">${docName}</span>
        </div>
        <button onclick="UI.showToast('${docName} downloaded.', 'success')" class="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 text-blue-500 rounded-lg">
          ${window.Helpers.icon("download", "w-3 h-3")}
        </button>
      </div>
    `).join("");

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <!-- Lead Contact Information -->
        <div class="flex flex-col gap-1">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">KYC & Contact Info</span>
          <div class="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/20 dark:bg-slate-900/10 grid grid-cols-2 gap-3">
            <div><span class="text-slate-400">Lead Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${lead.name}</span></div>
            <div><span class="text-slate-400">Mobile Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${lead.mobile}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${lead.email}</span></div>
            <div><span class="text-slate-400">Lead Source:</span> <span class="font-bold text-blue-600 dark:text-blue-400 uppercase">${lead.source}</span></div>
            <div><span class="text-slate-400">Assigned Rep:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${lead.assignedTo || "Unassigned"}</span></div>
            <div><span class="text-slate-400">Follow-up Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${lead.followupDate || "N/A"}</span></div>
            <div class="col-span-2"><span class="text-slate-400">Created Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${lead.createdDate}</span></div>
          </div>
        </div>

        <!-- conversion controls -->
        <div class="flex flex-col gap-1.5">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">CRM Pipelined Entity Conversions</span>
          <div class="grid grid-cols-2 gap-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Convert to Student", icon: "graduation-cap", onclick: `UI.triggerLeadAction('convert-student', '${lead.appNumber}')` })}
            ${window.Components.button({ variant: "outline", size: "sm", label: "Convert to Franchise", icon: "briefcase", onclick: `UI.triggerLeadAction('convert-franchise', '${lead.appNumber}')` })}
            ${window.Components.button({ variant: "outline", size: "sm", label: "Convert to Investor", icon: "trending-up", onclick: `UI.triggerLeadAction('convert-investor', '${lead.appNumber}')` })}
            ${window.Components.button({ variant: "outline", size: "sm", label: "Convert to Partner", icon: "users", onclick: `UI.triggerLeadAction('convert-partner', '${lead.appNumber}')` })}
          </div>
        </div>

        <!-- attachments -->
        <div class="flex flex-col gap-1.5">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Proposal Attachments Documents</span>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${docHtml}
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "followups") {
    // Followups & timeline Tab: status timeline nodes + followups list
    const stages = ["New", "Contacted", "Qualified", "Demo Scheduled", "Negotiation", "Converted", "Lost"];
    const currentIdx = stages.indexOf(lead.status);

    const timelineNodesHtml = stages.map((stg, idx) => {
      const isPast = idx <= currentIdx;
      const isLost = lead.status === "Lost" && stg === "Lost";
      const isConverted = lead.status === "Converted" && stg === "Converted";
      
      let nodeStyle = "text-slate-300 dark:text-slate-700 border-slate-200 dark:border-slate-800";
      if (isPast) {
        if (isLost) nodeStyle = "text-red-500 border-red-500/20 bg-red-50 dark:bg-red-950/10";
        else if (isConverted) nodeStyle = "text-emerald-500 border-emerald-500/20 bg-emerald-50 dark:bg-emerald-950/10";
        else nodeStyle = "text-blue-500 border-blue-500/20 bg-blue-50 dark:bg-blue-950/10";
      }

      return `
        <div class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold z-10 ${nodeStyle}">
            ${idx + 1}
          </div>
          <div class="flex flex-col">
            <span class="text-xs font-bold ${isPast ? "text-slate-700 dark:text-slate-200" : "text-slate-400"}">${stg}</span>
            <span class="text-[9px] text-slate-400">${isPast ? "Stage completed checkpoint" : "Upcoming phase"}</span>
          </div>
        </div>
      `;
    }).join("");

    tabContentHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left animate-fadeIn">
        <div class="flex flex-col gap-4 border-r border-slate-100 dark:border-slate-800 pr-4">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Lead Phase Timeline</span>
          <div class="flex flex-col gap-3.5 relative">
            <div class="absolute top-3 bottom-3 left-3 w-[2px] bg-slate-200 dark:bg-slate-800 z-0"></div>
            ${timelineNodesHtml}
          </div>
        </div>
        <div class="flex flex-col gap-4">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Follow-ups Management</span>
          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-xs">
              <div class="flex flex-col gap-0.5">
                <span class="font-bold text-slate-700 dark:text-slate-300">Today's Call Checklist</span>
                <span class="text-[10px] text-slate-400">Date: 2026-06-27 &bull; Call representative</span>
              </div>
              <span class="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-amber-500/10 text-amber-600">Pending</span>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "notes") {
    // Notes Tab: comments list + comments adder
    const comments = lead.notesList || [];
    const commentsHtml = comments.length > 0 ? comments.map(c => `
      <div class="flex flex-col gap-1.5 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-xs">
        <div class="flex justify-between items-center text-[10px] text-slate-400">
          <span class="font-bold">${c.author}</span>
          <span>${c.date} ${c.time || ""}</span>
        </div>
        <p class="text-slate-600 dark:text-slate-300 italic">"${c.comment}"</p>
      </div>
    `).join("") : `<div class="text-xs text-slate-400 italic text-center p-4">No notes logged yet. Use the block below to add notes.</div>`;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Representative Timeline Notes</span>
        <div class="flex flex-col gap-3.5 max-h-48 overflow-y-auto pr-1">
          ${commentsHtml}
        </div>
        <div class="flex flex-col gap-2 border-t border-slate-100 dark:border-slate-800 pt-3.5 mt-2">
          ${window.Components.textInput({ id: "add-lead-note-input", label: "Add Timeline Comment", placeholder: "e.g. Spoke to client, requested email quote proposal details...", required: true })}
          <div class="flex justify-end pt-1">
            ${window.Components.button({ variant: "primary", size: "sm", label: "Add Note Comment", icon: "check", onclick: `UI.submitAddLeadNote('${lead.appNumber}')` })}
          </div>
        </div>
      </div>
    `;
  }

  // Logs table body
  const logsHtml = logs && logs.length > 0 ? logs.map(log => `
    <tr class="border-b border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400">
      <td class="p-2 text-slate-400">${log.date}</td>
      <td class="p-2 font-bold text-slate-700 dark:text-slate-300 uppercase">${log.action}</td>
      <td class="p-2">${log.admin}</td>
      <td class="p-2 italic">${log.remarks}</td>
    </tr>
  `).join("") : `
    <tr><td colspan="4" class="p-3 text-center text-[10px] text-slate-400">No activity log logs.</td></tr>
  `;

  return `
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissLeadProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-lg h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Lead Ref: ${lead.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusStyles[lead.status] || ""}">${lead.status}</span>
          </div>
          <button onclick="UI.dismissLeadProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Navigation Tabs -->
        <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2 mt-4">
          ${getTabBtn("details", "Details & KYC")}
          ${getTabBtn("followups", "Timeline & Follow-ups")}
          ${getTabBtn("notes", "Timeline notes")}
        </div>

        <!-- Body -->
        <div class="flex-grow py-4 overflow-y-auto pr-1 flex flex-col justify-between">
          ${tabContentHtml}
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Representative History Audit Logs</span>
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
          ${window.Components.button({ variant: "outline", size: "sm", label: "Edit Details", icon: "edit", onclick: `UI.editLeadProfile('${lead.appNumber}')` })}
        </div>

      </div>
    </div>
  `;
};
