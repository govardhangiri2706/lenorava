/*
  =========================================
  LEARNOVA FRANCHISE HUB - REVENUE SHARING MANAGEMENT
  =========================================
  DMS ledger workspace for investor revenue distributions, monthly calculations, payouts settlements, and allocation charts.
*/

window.Pages = window.Pages || {};

window.Pages.revenueSharingManagement = function({
  searchQuery = "",
  sourceFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "settlementDate",
  sortOrder = "desc",
  activeTab = "ledger",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.revenueSharingList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSource = sourceFilter === "" || item.source.toLowerCase() === sourceFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesSource && matchesStatus;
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
  const totalRevenue = rawList.reduce((acc, f) => acc + f.revenueGenerated, 0);
  const totalShared = rawList.filter(f => f.status === "Paid").reduce((acc, f) => acc + f.shareAmount, 0);
  const pendingShare = rawList.filter(f => f.status === "Pending" || f.status === "Processing").reduce((acc, f) => acc + f.shareAmount, 0);
  const paidShare = rawList.filter(f => f.status === "Paid").reduce((acc, f) => acc + f.shareAmount, 0);
  const totalReceivers = new Set(rawList.map(f => f.name)).size;
  const currentMonthRevenue = 1500000; // Mock current month revenue

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total Revenue Generated", value: `₹${(totalRevenue/100000).toFixed(1)}L`, growth: "+12.4%", icon: "trending-up", positive: true })}
      ${window.Components.kpiCard({ title: "Total Revenue Shared", value: `₹${(totalShared/100000).toFixed(1)}L`, growth: "+8.2%", icon: "users", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Revenue Share", value: `₹${(pendingShare/100000).toFixed(1)}L`, growth: "Awaiting approval", icon: "clock", positive: pendingShare === 0 })}
      ${window.Components.kpiCard({ title: "Paid Revenue Share", value: `₹${(paidShare/100000).toFixed(1)}L`, growth: "Settled payouts", icon: "check-circle", positive: true })}
      ${window.Components.kpiCard({ title: "Current Month Revenue", value: `₹${(currentMonthRevenue/100000).toFixed(1)}L`, growth: "Active billing", icon: "indian-rupee", positive: true })}
      ${window.Components.kpiCard({ title: "Receiving Investors", value: totalReceivers.toString(), growth: "Active bonds", icon: "users", positive: true })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Share(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Approve", icon: "check", onclick: "UI.handleRevBulkAction('approve')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Mark Paid", icon: "credit-card", onclick: "UI.handleRevBulkAction('paid')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Download Statements", icon: "file-text", onclick: "UI.handleRevBulkAction('statements')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Export Payouts", icon: "download", onclick: "UI.handleRevBulkAction('export')" })}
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
      <button onclick="UI.setRevActiveTab('${tabId}')" class="px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${activeStyle}">
        ${window.Helpers.icon(icon, "w-4 h-4")} ${label}
      </button>
    `;
  };

  const tabsHtml = `
    <div class="flex gap-2 mb-4">
      ${getTabBtn("ledger", "Distribution Ledger", "briefcase")}
      ${getTabBtn("analytics", "Sharing Analytics", "bar-chart-2")}
    </div>
  `;

  // Status mapping styles
  const statusStyles = {
    Pending: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    Processing: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Paid: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    Cancelled: "bg-slate-400/10 text-slate-500 border-slate-400/20"
  };

  // Switch Workspace content HTML
  let workspaceContentHtml = "";

  if (activeTab === "ledger") {
    const tableBody = filteredList.length > 0 ? filteredList.map(item => {
      const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
      return `
        <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
          <td class="p-3 align-middle">
            <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleRevSelect('${item.appNumber}')" ${isChecked}>
          </td>
          <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
          <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400 font-mono">₹${item.investmentAmount.toLocaleString()}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400 font-mono">₹${item.revenueGenerated.toLocaleString()}</td>
          <td class="p-3 text-xs text-slate-800 dark:text-slate-200 font-bold">${item.sharePercentage}%</td>
          <td class="p-3 text-xs text-emerald-600 font-extrabold font-mono">₹${item.shareAmount.toLocaleString()}</td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
          </td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.settlementDate}</td>
          <td class="p-3 align-middle text-right">
            <div class="relative inline-block text-left group">
              <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
              </button>
              <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
                <button onclick="UI.viewRevProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("eye", "w-3.5 h-3.5")} View Calculations
                </button>
                <button onclick="UI.triggerRevAction('generate-statement', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("file-text", "w-3.5 h-3.5")} Generate Statement
                </button>
                <button onclick="UI.triggerRevAction('edit', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("edit-3", "w-3.5 h-3.5")} Edit Share %
                </button>
                <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                ${item.status === "Pending" ? `
                  <button onclick="UI.triggerRevAction('approve', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 font-semibold">
                    ${window.Helpers.icon("check", "w-3.5 h-3.5")} Approve Settlement
                  </button>
                ` : ""}
                ${item.status === "Processing" ? `
                  <button onclick="UI.triggerRevAction('paid', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 font-semibold">
                    ${window.Helpers.icon("credit-card", "w-3.5 h-3.5")} Mark as Paid
                  </button>
                ` : ""}
                ${item.status !== "Paid" ? `
                  <button onclick="UI.triggerRevAction('cancel', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                    ${window.Helpers.icon("x", "w-3.5 h-3.5")} Cancel Settlement
                  </button>
                ` : ""}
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
            <span>No revenue sharing records matching search criteria found.</span>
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
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleRevSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Share ID</th>
                <th class="p-3">Investor Name</th>
                <th class="p-3">Investment Bond</th>
                <th class="p-3">Revenue Generated</th>
                <th class="p-3">Share %</th>
                <th class="p-3">Gross Share</th>
                <th class="p-3">Status</th>
                <th class="p-3">Settlement Date</th>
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
    // Analytics View: SVG storage spaces and categories breakdowns charts
    const chartCategories = window.Components.chartPlaceholder({
      type: "bar",
      title: "Revenue Distribution by Investor",
      height: 120
    });

    const chartFormats = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly Revenue Growth vs Share Allocation",
      height: 120
    });

    workspaceContentHtml = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
        ${chartCategories}
        ${chartFormats}
      </div>
    `;
  }

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 animate-fadeIn">
        <div class="flex flex-col gap-1">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Investor Dividend ledger</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Revenue Sharing Management</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400"> केन्द्रीय dividends dashboard where monthly franchise royalties and investor equity share calculations are validated.</p>
        </div>
        <div>
          ${window.Components.button({ variant: "primary", size: "sm", label: "Recalculate Revenue Share", icon: "refresh-cw", onclick: "UI.triggerRecalculateRev()" })}
        </div>
      </div>

      <!-- KPI stats summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-5">
          ${window.Components.textInput({
            id: "rev-search-input",
            placeholder: "Search by investor name or share ID...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleRevSearch(this.value)"
          })}
        </div>
        <!-- Source Filter -->
        <div class="md:col-span-4">
          ${window.Components.select({
            id: "rev-source-select",
            options: [
              { value: "", label: "All Revenue Sources" },
              { value: "Franchise Revenue", label: "Franchise Royalty Fees" },
              { value: "Student Fees", label: "Student Tuition Fees" },
              { value: "VRX Center Revenue", label: "VRX Experience Center Fees" }
            ],
            value: sourceFilter,
            onchange: "UI.handleRevSourceFilter(this.value)"
          })}
        </div>
        <!-- Status Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "rev-status-select",
            options: [
              { value: "", label: "All Statuses" },
              { value: "Pending", label: "Pending Approval" },
              { value: "Processing", label: "Approved / Processing" },
              { value: "Paid", label: "Settle Paid" },
              { value: "Cancelled", label: "Cancelled" }
            ],
            value: statusFilter,
            onchange: "UI.handleRevStatusFilter(this.value)"
          })}
        </div>
      </div>

      <!-- View selection tabs -->
      ${tabsHtml}

      <!-- Bulk actions bar -->
      ${bulkBarHtml}

      <!-- Main workspace contents -->
      ${workspaceContentHtml}

      <!-- Mount overlays -->
      <div id="rev-profile-mount"></div>
      <div id="rev-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Side Drawer Overlay Compiler
window.Pages.renderRevProfileDrawer = function({ record, logs, activeTab = "info" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setRevProfileTab('${record.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "info") {
    // Info Tab: personal + timeline vertical roadmap
    const stages = ["Calculated", "Approved", "Paid"];
    const currentIdx = record.status === "Paid" ? 2 : record.status === "Processing" ? 1 : 0;

    const timelineNodesHtml = stages.map((stg, idx) => {
      const isPast = idx <= currentIdx;
      const isCancelled = record.status === "Cancelled" && stg === "Approved";
      
      let nodeStyle = "text-slate-300 dark:text-slate-700 border-slate-200 dark:border-slate-800";
      if (isPast) {
        nodeStyle = "text-blue-500 border-blue-500/20 bg-blue-50 dark:bg-blue-950/10";
      }
      if (isCancelled) {
        nodeStyle = "text-red-500 border-red-500/20 bg-red-50 dark:bg-red-950/10";
      }

      return `
        <div class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold z-10 ${nodeStyle}">
            ${idx + 1}
          </div>
          <div class="flex flex-col">
            <span class="text-xs font-bold ${isPast ? "text-slate-700 dark:text-slate-200" : "text-slate-400"}">${isCancelled ? "Cancelled" : stg}</span>
            <span class="text-[9px] text-slate-400">${isPast ? "Settlement checkpoint" : "Upcoming phase"}</span>
          </div>
        </div>
      `;
    }).join("");

    tabContentHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-left animate-fadeIn">
        <div class="flex flex-col gap-4 border-r border-slate-100 dark:border-slate-800 pr-4">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Metadata details</span>
          <div class="flex flex-col gap-2">
            <div><span class="text-slate-400">Share Category:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${record.source}</span></div>
            <div><span class="text-slate-400">Settlement Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${record.settlementDate}</span></div>
            <div><span class="text-slate-400">Investment Bond:</span> <span class="font-bold text-slate-800 dark:text-slate-200">₹${record.investmentAmount.toLocaleString()}</span></div>
          </div>
        </div>
        <div class="flex flex-col gap-4">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Settlement Timeline</span>
          <div class="flex flex-col gap-3.5 relative">
            <div class="absolute top-3 bottom-3 left-3 w-[2px] bg-slate-200 dark:bg-slate-800 z-0"></div>
            ${timelineNodesHtml}
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "payout") {
    // Payout Tab: Investor Bank details
    const bank = record.bankDetails || { bankName: "HDFC Bank", accountNo: "50100229983344", ifsc: "HDFC0000104", payeeName: record.name };
    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Settlement Bank account details</span>
        <div class="grid grid-cols-2 gap-4">
          <div><span class="text-slate-400 font-semibold">Bank Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${bank.bankName}</span></div>
          <div><span class="text-slate-400 font-semibold">Account Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200 font-mono">${bank.accountNo}</span></div>
          <div><span class="text-slate-400 font-semibold">IFSC Code:</span> <span class="font-bold text-slate-800 dark:text-slate-200 font-mono uppercase">${bank.ifsc}</span></div>
          <div><span class="text-slate-400 font-semibold">Payee Full Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${bank.payeeName}</span></div>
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
    <tr><td colspan="4" class="p-3 text-center text-[10px] text-slate-400">No activity logs logs.</td></tr>
  `;

  // Tax calculations
  const platformShare = record.revenueGenerated * 0.15; // Platform Fee 15%
  const grossPayable = record.shareAmount;
  const tdsDeduction = grossPayable * 0.10; // TDS 10%
  const netPayable = grossPayable - tdsDeduction;

  return `
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissRevProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-3xl h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Share ID: ${record.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${record.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${record.status}</span>
          </div>
          <button onclick="UI.dismissRevProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Split Grid (Calculations statement sheet + Info tabs) -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 my-4 flex-grow overflow-y-auto">
          <!-- Left Visual Calculations Sheet -->
          <div class="md:col-span-6 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex flex-col justify-between p-4 text-xs font-sans shadow-inner">
            <div class="flex flex-col gap-3">
              <div class="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
                <span class="font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest text-[9px]">Dividend Statement</span>
                <span class="text-[9px] text-slate-400 font-mono">Month: June 2026</span>
              </div>
              <div class="flex flex-col gap-1 text-[10px] text-slate-500">
                <div><span class="font-semibold text-slate-700 dark:text-slate-300">Investor:</span> ${record.name}</div>
                <div><span class="font-semibold text-slate-700 dark:text-slate-300">Total Revenue:</span> ₹${record.revenueGenerated.toLocaleString()}</div>
                <div><span class="font-semibold text-slate-700 dark:text-slate-300">Equity Share %:</span> ${record.sharePercentage}%</div>
              </div>
              <div class="border-t border-slate-200/50 dark:border-slate-800/50 pt-2 flex flex-col gap-1">
                <div class="flex justify-between">
                  <span class="text-slate-400">Gross Share Amount:</span>
                  <span class="font-bold text-slate-700 dark:text-slate-300">₹${grossPayable.toLocaleString()}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-400">Platform share (15%):</span>
                  <span class="font-bold text-slate-700 dark:text-slate-300">₹${platformShare.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-400">TDS Deduction (10%):</span>
                  <span class="font-bold text-red-600">-₹${tdsDeduction.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                </div>
                <div class="flex justify-between border-t border-slate-200/50 dark:border-slate-800/50 pt-1 text-slate-800 dark:text-slate-100 font-bold">
                  <span>Net Payable Payout:</span>
                  <span>₹${netPayable.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                </div>
              </div>
            </div>
            <div class="flex justify-center border-t border-slate-200/50 dark:border-slate-800/50 pt-3">
              ${window.Components.button({ variant: "outline", size: "xs", label: "Print Payout Statement", icon: "printer", onclick: `UI.triggerRevAction('generate-statement', '${record.appNumber}')` })}
            </div>
          </div>

          <!-- Right Tab info -->
          <div class="md:col-span-6 flex flex-col gap-4">
            <!-- Navigation Tabs -->
            <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2">
              ${getTabBtn("info", "Dividend Info")}
              ${getTabBtn("payout", "Bank Account")}
            </div>
            <div class="py-2 flex-grow overflow-y-auto">
              ${tabContentHtml}
            </div>
          </div>
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Dividend Audits Log</span>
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
          ${record.status === "Pending" ? window.Components.button({ variant: "primary", size: "sm", label: "Approve Settlement", icon: "check", onclick: `UI.triggerRevAction('approve', '${record.appNumber}')` }) : ""}
          ${record.status === "Processing" ? window.Components.button({ variant: "primary", size: "sm", label: "Mark as Settled Paid", icon: "credit-card", onclick: `UI.triggerRevAction('paid', '${record.appNumber}')` }) : ""}
          ${record.status !== "Paid" && record.status !== "Cancelled" ? window.Components.button({ variant: "outline", size: "sm", label: "Cancel Settlement", icon: "x", onclick: `UI.triggerRevAction('cancel', '${record.appNumber}')` }) : ""}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Edit Payout %", icon: "edit-3", onclick: `UI.triggerRevAction('edit', '${record.appNumber}')` })}
        </div>

      </div>
    </div>
  `;
};
