/*
  =========================================
  LEARNOVA FRANCHISE HUB - REPORTS & ANALYTICS
  =========================================
  Central Reporting workspace compiling student metrics, franchise billing reports, and support ticket resolution analytics.
*/

window.Pages = window.Pages || {};

window.Pages.reportsAnalytics = function({
  searchQuery = "",
  catFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "generatedDate",
  sortOrder = "desc",
  activeTab = "list",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.reportList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat = catFilter === "" || item.category.toLowerCase() === catFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesCat && matchesStatus;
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
  const totalStudents = 420;
  const totalFranchisees = 12;
  const totalInvestors = 8;
  const totalPartners = 15;
  const totalRevenue = "₹35.8L";
  const totalTickets = 18;

  const kpisHtml = `
    <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total Students", value: totalStudents.toString(), growth: "Active enroll", icon: "graduation-cap", positive: true })}
      ${window.Components.kpiCard({ title: "Total Franchisees", value: totalFranchisees.toString(), growth: "Zonal centers", icon: "briefcase", positive: true })}
      ${window.Components.kpiCard({ title: "Total Investors", value: totalInvestors.toString(), growth: "Capital bonds", icon: "trending-up", positive: true })}
      ${window.Components.kpiCard({ title: "Channel Partners", value: totalPartners.toString(), growth: "Affiliates desk", icon: "users", positive: true })}
      ${window.Components.kpiCard({ title: "Total Revenue", value: totalRevenue, growth: "Royalty + Fees", icon: "indian-rupee", positive: true })}
      ${window.Components.kpiCard({ title: "Support Tickets", value: totalTickets.toString(), growth: "Help Desk", icon: "life-buoy", positive: totalTickets < 10 })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Report(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Regenerate Reports", icon: "refresh-cw", onclick: "UI.handleReportBulkAction('regenerate')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Delete Archives", icon: "trash-2", onclick: "UI.handleReportBulkAction('delete')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Export Excel", icon: "download", onclick: "UI.handleReportBulkAction('export')" })}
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
      <button onclick="UI.setReportActiveTab('${tabId}')" class="px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${activeStyle}">
        ${window.Helpers.icon(icon, "w-4 h-4")} ${label}
      </button>
    `;
  };

  const tabsHtml = `
    <div class="flex gap-2 mb-4">
      ${getTabBtn("list", "Reports Directory", "folder")}
      ${getTabBtn("dashboard", "Analytics Dashboard", "bar-chart-2")}
    </div>
  `;

  // Status styles
  const statusStyles = {
    Ready: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    Processing: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Failed: "bg-red-500/10 text-red-600 border-red-500/20"
  };

  // Switch Workspace content HTML
  let workspaceContentHtml = "";

  if (activeTab === "list") {
    const tableBody = filteredList.length > 0 ? filteredList.map(item => {
      const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
      return `
        <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
          <td class="p-3 align-middle">
            <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleReportSelect('${item.appNumber}')" ${isChecked}>
          </td>
          <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
          <td class="p-3 text-xs text-slate-800 dark:text-slate-100 font-bold">${item.name}</td>
          <td class="p-3 text-xs text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider">${item.category}</td>
          <td class="p-3 text-xs text-slate-700 dark:text-slate-300">${item.generatedBy}</td>
          <td class="p-3 text-xs text-slate-400 font-mono">${item.generatedDate}</td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
          </td>
          <td class="p-3 align-middle text-right">
            <div class="relative inline-block text-left group">
              <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
              </button>
              <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
                <button onclick="UI.viewReportProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("eye", "w-3.5 h-3.5")} View Report Sheet
                </button>
                <button onclick="UI.triggerReportAction('download', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("download", "w-3.5 h-3.5")} Download Report
                </button>
                <button onclick="UI.triggerReportAction('schedule', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("clock", "w-3.5 h-3.5")} Schedule Report
                </button>
                <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                <button onclick="UI.triggerReportAction('delete', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("trash-2", "w-3.5 h-3.5")} Delete Archive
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
            <span>No reports matching filters found.</span>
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
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleReportSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Report ID</th>
                <th class="p-3">Report Name</th>
                <th class="p-3">Category</th>
                <th class="p-3">Generated By</th>
                <th class="p-3">Generated Date</th>
                <th class="p-3">Status</th>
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
  } else if (activeTab === "dashboard") {
    // Analytics Dashboard View: SVG chart elements grids
    const chartGrowth = window.Components.chartPlaceholder({
      type: "bar",
      title: "Active Students & Franchise Growth Distributions",
      height: 120
    });

    const chartRevenue = window.Components.chartPlaceholder({
      type: "line",
      title: "Revenue Trends & Payout Settlements growth",
      height: 120
    });

    workspaceContentHtml = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
        ${chartGrowth}
        ${chartRevenue}
      </div>
    `;
  }

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 animate-fadeIn">
        <div class="flex flex-col gap-1">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Platform Analytics Workspace</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Reports & Analytics</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Generate executive audits, track franchise performance ratios, student completions, and export Excel reports.</p>
        </div>
        <div>
          ${window.Components.button({ variant: "primary", size: "sm", label: "Generate Report", icon: "plus", onclick: "UI.triggerGenerateReport()" })}
        </div>
      </div>

      <!-- KPI cards summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-4">
          ${window.Components.textInput({
            id: "report-search-input",
            placeholder: "Search reports by name or ID...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleReportSearch(this.value)"
          })}
        </div>
        <!-- Category Filter -->
        <div class="md:col-span-4">
          ${window.Components.select({
            id: "report-cat-select",
            options: [
              { value: "", label: "All Categories" },
              { value: "Students", label: "Students" },
              { value: "Franchisees", label: "Franchisees" },
              { value: "Payments", label: "Payments Ledger" },
              { value: "Revenue Sharing", label: "Revenue Sharing" },
              { value: "Training", label: "Training LMS" },
              { value: "Support Tickets", label: "Support Desk" }
            ],
            value: catFilter,
            onchange: "UI.handleReportCatFilter(this.value)"
          })}
        </div>
        <!-- Status Filter -->
        <div class="md:col-span-4">
          ${window.Components.select({
            id: "report-status-select",
            options: [
              { value: "", label: "All Statuses" },
              { value: "Ready", label: "Ready" },
              { value: "Processing", label: "Processing" },
              { value: "Failed", label: "Failed" }
            ],
            value: statusFilter,
            onchange: "UI.handleReportStatusFilter(this.value)"
          })}
        </div>
      </div>

      <!-- View selection tabs -->
      ${tabsHtml}

      <!-- Bulk actions bar -->
      ${bulkBarHtml}

      <!-- Main directory workspace contents -->
      ${workspaceContentHtml}

      <!-- Mount overlays -->
      <div id="report-profile-mount"></div>
      <div id="report-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Side Drawer Overlay Compiler
window.Pages.renderReportProfileDrawer = function({ report, logs, activeTab = "summary" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setReportProfileTab('${report.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "summary") {
    // Summary & Insights tab
    const insights = report.insights || [
      "Zonal enrollments scaled by 15% month-on-month.",
      "CGST invoice tax correction resulted in ₹45,000 savings.",
      "SLA support resolution averages 4.2h, well within target."
    ];

    const insightsHtml = insights.map(ins => `
      <li class="flex items-start gap-2 text-slate-650 dark:text-slate-350 leading-relaxed mb-2.5">
        <span class="text-blue-500 mt-0.5">${window.Helpers.icon("arrow-right-circle", "w-4 h-4")}</span>
        <span>${ins}</span>
      </li>
    `).join("");

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <div class="flex flex-col gap-2">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Report Summary</span>
          <p class="text-slate-600 dark:text-slate-350 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-3 font-semibold">"${report.summary || "This report documents monthly CRM metrics."}"</p>
        </div>
        <div class="flex flex-col gap-2 border-t border-slate-100 dark:border-slate-800 pt-3 mt-1">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">System Insights</span>
          <ul class="list-none pl-0">
            ${insightsHtml}
          </ul>
        </div>
      </div>
    `;
  } else if (activeTab === "chart") {
    // Renders dynamic SVG chart placeholder
    tabContentHtml = window.Components.chartPlaceholder({
      type: "line",
      title: `${report.name} - Trend Visualization`,
      height: 140
    });
  } else if (activeTab === "export") {
    // Export & Schedule Report Tab
    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left text-xs animate-fadeIn">
        <div class="flex flex-col gap-2">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Download Report Package</label>
          <div class="grid grid-cols-3 gap-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Excel Log", icon: "download", onclick: `UI.showToast('Downloading Excel sheet payload...', 'success')` })}
            ${window.Components.button({ variant: "outline", size: "sm", label: "CSV File", icon: "download", onclick: `UI.showToast('Downloading CSV payload...', 'success')` })}
            ${window.Components.button({ variant: "outline", size: "sm", label: "Print PDF", icon: "printer", onclick: `UI.showToast('Print command generated.', 'success')` })}
          </div>
        </div>
        <div class="border-t border-slate-100 dark:border-slate-800 pt-3 mt-1 flex flex-col gap-2">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schedule Recurring Report</label>
          <div class="flex gap-2">
            ${window.Components.select({
              id: "report-schedule-select",
              options: [
                { value: "Daily", label: "Every Day" },
                { value: "Weekly", label: "Every Sunday" },
                { value: "Monthly", label: "1st of Month" }
              ],
              value: "Monthly"
            })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Schedule Report", onclick: `UI.submitReportSchedule('${report.appNumber}')` })}
          </div>
        </div>
      </div>
    `;
  }

  // Visual dynamic report details sheet (Left Pane)
  const previewDetails = report.detailsTable || [
    { label: "Franchise Royalty Fees Collected", value: "₹2,50,000" },
    { label: "Student Fees Collections", value: "₹1,80,000" },
    { label: "Investor Dividends Allocated", value: "₹90,000" },
    { label: "Net Cash Surplus", value: "₹3,40,000" }
  ];

  const detailsRows = previewDetails.map(d => `
    <tr class="border-b border-slate-100 dark:border-slate-800 text-[10px] text-slate-650 dark:text-slate-400 font-semibold">
      <td class="p-2.5">${d.label}</td>
      <td class="p-2.5 text-right font-bold text-slate-800 dark:text-slate-200">${d.value}</td>
    </tr>
  `).join("");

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
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissReportProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-4xl h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Report ID: ${report.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusStyles[report.status] || ""}">${report.status}</span>
          </div>
          <button onclick="UI.dismissReportProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Split Grid (Report Sheet details + Info tabs) -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 my-4 flex-grow overflow-y-auto">
          
          <!-- Left side: dynamic report details list -->
          <div class="md:col-span-6 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-4 flex flex-col justify-between text-xs font-sans shadow-inner">
            <div class="flex flex-col gap-3">
              <div class="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
                <span class="font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest text-[9px]">LMS/CRM Report Sheet</span>
                <span class="text-[9px] text-slate-400 font-mono">Run: ${report.generatedDate}</span>
              </div>
              <div class="flex flex-col gap-1">
                <h4 class="font-black text-slate-800 dark:text-slate-200 font-display">${report.name}</h4>
                <span class="text-[10px] text-slate-400">Run Representative: ${report.generatedBy}</span>
              </div>
              <!-- Key metrics details rows table -->
              <div class="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden mt-2 bg-white dark:bg-slate-900">
                <table class="w-full text-left border-collapse">
                  <tbody>
                    ${detailsRows}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div class="flex justify-center border-t border-slate-200/50 dark:border-slate-800/50 pt-3 mt-3">
              <span class="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Secure Audit Document.</span>
            </div>
          </div>

          <!-- Right side: Info tabs -->
          <div class="md:col-span-6 flex flex-col gap-4">
            <!-- Navigation Tabs -->
            <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2">
              ${getTabBtn("summary", "Summary & Insights")}
              ${getTabBtn("chart", "Data Trends")}
              ${getTabBtn("export", "Export / Schedule")}
            </div>
            <div class="py-2 flex-grow overflow-y-auto">
              ${tabContentHtml}
            </div>
          </div>
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-display">Generation logs & schedule history</span>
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
          ${window.Components.button({ variant: "primary", size: "sm", label: "Regenerate Report", icon: "refresh-cw", onclick: `UI.triggerReportAction('regenerate', '${report.appNumber}')` })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Download CSV", icon: "download", onclick: `UI.showToast('Downloading Excel sheet report format...', 'success')` })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Schedule Run", icon: "clock", onclick: `UI.triggerReportAction('schedule', '${report.appNumber}')` })}
        </div>

      </div>
    </div>
  `;
};
