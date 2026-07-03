/*
  =========================================
  LEARNOVA FRANCHISE HUB - PAYMENT MANAGEMENT
  =========================================
  DMS ledger workspace for collections statement sheets, invoices generation, tax billing, and revenue charts.
*/

window.Pages = window.Pages || {};

window.Pages.paymentManagement = function({
  searchQuery = "",
  catFilter = "",
  methodFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "paymentDate",
  sortOrder = "desc",
  activeTab = "ledger",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.paymentList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.refNo.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat = catFilter === "" || item.category.toLowerCase() === catFilter.toLowerCase();
    const matchesMethod = methodFilter === "" || item.method.toLowerCase() === methodFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesCat && matchesMethod && matchesStatus;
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
  const totalRevenue = rawList.filter(f => f.status === "Paid").reduce((acc, f) => acc + f.amount, 0);
  const totalReceived = rawList.filter(f => f.status === "Paid").length;
  const pendingAmount = rawList.filter(f => f.status === "Pending").reduce((acc, f) => acc + f.amount, 0);
  const overdueAmount = rawList.filter(f => f.status === "Failed").reduce((acc, f) => acc + f.amount, 0); // Failed or mock Overdue
  const refundRequests = rawList.filter(f => f.status === "Refunded").length;
  const todayCollections = rawList.filter(f => f.status === "Paid" && f.paymentDate === "2026-06-27").reduce((acc, f) => acc + f.amount, 0);

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total Revenue Paid", value: `₹${(totalRevenue/100000).toFixed(1)}L`, growth: `+${totalReceived} Collections`, icon: "indian-rupee", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Collections", value: `₹${(pendingAmount/100000).toFixed(1)}L`, growth: "Pipeline Dues", icon: "clock", positive: pendingAmount === 0 })}
      ${window.Components.kpiCard({ title: "Today's Collections", value: `₹${(todayCollections/1000).toFixed(0)}K`, growth: "Today's cashflow", icon: "trending-up", positive: true })}
      ${window.Components.kpiCard({ title: "Refund Reversals", value: refundRequests.toString(), growth: "Processed reversals", icon: "alert-triangle", positive: refundRequests === 0 })}
      ${window.Components.kpiCard({ title: "Overdue / Failed Payments", value: `₹${(overdueAmount/1000).toFixed(0)}K`, growth: "Collection Alerts", icon: "user-x", positive: overdueAmount === 0 })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Payments(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Mark Paid", icon: "check", onclick: "UI.handlePayBulkAction('paid')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Download Receipts", icon: "download", onclick: "UI.handlePayBulkAction('download')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Invoice Generation", icon: "file-text", onclick: "UI.handlePayBulkAction('invoice')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Export", icon: "download", onclick: "UI.handlePayBulkAction('export')" })}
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
      <button onclick="UI.setPayActiveTab('${tabId}')" class="px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${activeStyle}">
        ${window.Helpers.icon(icon, "w-4 h-4")} ${label}
      </button>
    `;
  };

  const tabsHtml = `
    <div class="flex gap-2 mb-4">
      ${getTabBtn("ledger", "Payments Ledger", "credit-card")}
      ${getTabBtn("analytics", "Financial Analytics", "bar-chart-2")}
    </div>
  `;

  // Status mapping styles
  const statusStyles = {
    Pending: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    Paid: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    "Partially Paid": "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
    Failed: "bg-red-500/10 text-red-600 border-red-500/20",
    Refunded: "bg-amber-600/10 text-amber-700 dark:text-amber-500 border-amber-600/20",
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
            <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.togglePaySelect('${item.appNumber}')" ${isChecked}>
          </td>
          <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
          <td class="p-3 text-xs font-bold font-mono text-slate-400">${item.refNo}</td>
          <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400 font-semibold">${item.category}</td>
          <td class="p-3 text-xs text-slate-800 dark:text-slate-200 font-bold">₹${item.amount.toLocaleString()}</td>
          <td class="p-3 text-xs text-slate-400 font-bold uppercase">${item.method}</td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
          </td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.paymentDate}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.dueDate || "N/A"}</td>
          <td class="p-3 align-middle text-right">
            <div class="relative inline-block text-left group">
              <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
              </button>
              <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
                <button onclick="UI.viewPayProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("eye", "w-3.5 h-3.5")} View Details & Invoice
                </button>
                <button onclick="UI.triggerPayAction('download-receipt', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("download", "w-3.5 h-3.5")} Download Receipt
                </button>
                <button onclick="UI.triggerPayAction('generate-invoice', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("file-text", "w-3.5 h-3.5")} Generate Invoice
                </button>
                <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                ${item.status !== "Paid" ? `
                  <button onclick="UI.triggerPayAction('paid', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 font-semibold">
                    ${window.Helpers.icon("check-circle", "w-3.5 h-3.5")} Mark as Paid
                  </button>
                  <button onclick="UI.triggerPayAction('pending', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                    ${window.Helpers.icon("clock", "w-3.5 h-3.5")} Mark as Pending
                  </button>
                ` : `
                  <button onclick="UI.triggerPayAction('refund', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-amber-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 font-semibold">
                    ${window.Helpers.icon("refresh-ccw", "w-3.5 h-3.5")} Issue Refund Payout
                  </button>
                `}
                <button onclick="UI.triggerPayAction('delete', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("trash-2", "w-3.5 h-3.5")} Delete Transaction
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
            <span>No payment records matching search filters found.</span>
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
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.togglePaySelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Payment ID</th>
                <th class="p-3">Reference No.</th>
                <th class="p-3">Payer Name</th>
                <th class="p-3">Category</th>
                <th class="p-3">Amount</th>
                <th class="p-3">Method</th>
                <th class="p-3">Status</th>
                <th class="p-3">Payment Date</th>
                <th class="p-3">Due Date</th>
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
      title: "Revenue Collection by Category",
      height: 120
    });

    const chartFormats = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly Cashflow collections trend",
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
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Financial Ledger Statement</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Payments Management</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400"> केन्द्रीय accounting ledger where student fees, franchise royalties, and investor payouts statements are processed.</p>
        </div>
        <div>
          ${window.Components.button({ variant: "primary", size: "sm", label: "Record Cash Payment", icon: "plus", onclick: "UI.triggerRecordPay()" })}
        </div>
      </div>

      <!-- KPI stats summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-4">
          ${window.Components.textInput({
            id: "pay-search-input",
            placeholder: "Search by payment ID, reference no. or payer...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handlePaySearch(this.value)"
          })}
        </div>
        <!-- Category Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "pay-cat-select",
            options: [
              { value: "", label: "All Payment Categories" },
              { value: "Student Fees", label: "Student Tuition Fees" },
              { value: "Franchise Fees", label: "Franchise Royalty Fees" },
              { value: "Investor Transactions", label: "Investor Capital Funding" },
              { value: "Revenue Sharing", label: "Revenue Sharing Payouts" },
              { value: "Training Fees", label: "Training & Onboarding Fees" }
            ],
            value: catFilter,
            onchange: "UI.handlePayCatFilter(this.value)"
          })}
        </div>
        <!-- Payment Method Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "pay-method-select",
            options: [
              { value: "", label: "All Methods" },
              { value: "UPI", label: "UPI Instant Transfer" },
              { value: "Bank Transfer", label: "Direct Bank Transfer" },
              { value: "Cash", label: "Cash Collections" },
              { value: "Cheque", label: "Cheque Clearing" }
            ],
            value: methodFilter,
            onchange: "UI.handlePayMethodFilter(this.value)"
          })}
        </div>
        <!-- Verification Status Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "pay-status-select",
            options: [
              { value: "", label: "All Statuses" },
              { value: "Paid", label: "Paid" },
              { value: "Pending", label: "Pending" },
              { value: "Refunded", label: "Refunded" },
              { value: "Failed", label: "Failed / Overdue" }
            ],
            value: statusFilter,
            onchange: "UI.handlePayStatusFilter(this.value)"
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
      <div id="pay-profile-mount"></div>
      <div id="pay-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Side Drawer Overlay Compiler
window.Pages.renderPayProfileDrawer = function({ payment, logs, activeTab = "details" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setPayProfileTab('${payment.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "details") {
    // Details Tab: personal + method + tax calculations + transaction timeline
    const stages = ["Generated", "Initiated", "Settled"];
    const currentIdx = payment.status === "Paid" ? 2 : payment.status === "Pending" ? 1 : 0;

    const timelineNodesHtml = stages.map((stg, idx) => {
      const isPast = idx <= currentIdx;
      const isFailed = payment.status === "Failed" && stg === "Settled";
      const isRefunded = payment.status === "Refunded" && stg === "Settled";
      
      let nodeStyle = "text-slate-300 dark:text-slate-700 border-slate-200 dark:border-slate-800";
      if (isPast) {
        nodeStyle = "text-blue-500 border-blue-500/20 bg-blue-50 dark:bg-blue-950/10";
      }
      if (isFailed) {
        nodeStyle = "text-red-500 border-red-500/20 bg-red-50 dark:bg-red-950/10";
      }
      if (isRefunded) {
        nodeStyle = "text-amber-500 border-amber-500/20 bg-amber-50 dark:bg-amber-950/10";
      }

      return `
        <div class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold z-10 ${nodeStyle}">
            ${idx + 1}
          </div>
          <div class="flex flex-col">
            <span class="text-xs font-bold ${isPast ? "text-slate-700 dark:text-slate-200" : "text-slate-400"}">${isFailed ? "Failed" : isRefunded ? "Refunded" : stg}</span>
            <span class="text-[9px] text-slate-400">${isPast ? "Workflow stage checkpoint" : "Upcoming phase"}</span>
          </div>
        </div>
      `;
    }).join("");

    tabContentHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-left animate-fadeIn">
        <div class="flex flex-col gap-4 border-r border-slate-100 dark:border-slate-800 pr-4">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Metadata details</span>
          <div class="flex flex-col gap-2">
            <div><span class="text-slate-400">Payee Category:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${payment.category}</span></div>
            <div><span class="text-slate-400">Payment Method:</span> <span class="font-bold text-slate-800 dark:text-slate-200 uppercase">${payment.method}</span></div>
            <div><span class="text-slate-400">Gross Amount:</span> <span class="font-bold text-slate-800 dark:text-slate-200">₹${payment.amount.toLocaleString()}</span></div>
            <div><span class="text-slate-400">Payment Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${payment.paymentDate}</span></div>
            <div><span class="text-slate-400">Linked Entity:</span> <span class="font-bold text-blue-600 dark:text-blue-400">${payment.name}</span></div>
          </div>
        </div>
        <div class="flex flex-col gap-4">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Transaction Timeline</span>
          <div class="flex flex-col gap-3.5 relative">
            <div class="absolute top-3 bottom-3 left-3 w-[2px] bg-slate-200 dark:bg-slate-800 z-0"></div>
            ${timelineNodesHtml}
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
    <tr><td colspan="4" class="p-3 text-center text-[10px] text-slate-400">No activity logs logs.</td></tr>
  `;

  // Tax calculations
  const netAmount = payment.amount / 1.18;
  const gstAmount = payment.amount - netAmount;

  return `
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissPayProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-3xl h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Payment ID: ${payment.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${payment.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${payment.status}</span>
          </div>
          <button onclick="UI.dismissPayProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Split Grid (Invoice statement visual sheet + Info tabs) -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 my-4 flex-grow overflow-y-auto">
          <!-- Left Visual Invoice Statement Document -->
          <div class="md:col-span-6 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex flex-col justify-between p-4 text-xs font-sans shadow-inner">
            <div class="flex flex-col gap-3">
              <div class="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
                <span class="font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest text-[9px]">Learnova Statement</span>
                <span class="text-[9px] text-slate-400 font-mono">Invoice No: ${payment.refNo}</span>
              </div>
              <div class="flex flex-col gap-1 text-[10px] text-slate-500">
                <div><span class="font-semibold text-slate-700 dark:text-slate-300">Bill To:</span> ${payment.name}</div>
                <div><span class="font-semibold text-slate-700 dark:text-slate-300">Category:</span> ${payment.category}</div>
                <div><span class="font-semibold text-slate-700 dark:text-slate-300">Method:</span> ${payment.method}</div>
                <div><span class="font-semibold text-slate-700 dark:text-slate-300">Settlement Date:</span> ${payment.paymentDate}</div>
              </div>
              <div class="border-t border-slate-200/50 dark:border-slate-800/50 pt-2 flex flex-col gap-1">
                <div class="flex justify-between">
                  <span class="text-slate-400">Net Amount:</span>
                  <span class="font-bold text-slate-700 dark:text-slate-300">₹${netAmount.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-400">CGST + SGST (18%):</span>
                  <span class="font-bold text-slate-700 dark:text-slate-300">₹${gstAmount.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                </div>
                <div class="flex justify-between border-t border-slate-200/50 dark:border-slate-800/50 pt-1 text-slate-800 dark:text-slate-100 font-bold">
                  <span>Gross Total Amount:</span>
                  <span>₹${payment.amount.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div class="flex justify-center border-t border-slate-200/50 dark:border-slate-800/50 pt-3">
              ${window.Components.button({ variant: "outline", size: "xs", label: "Print Receipt Statement", icon: "printer", onclick: `UI.triggerPayAction('download-receipt', '${payment.appNumber}')` })}
            </div>
          </div>

          <!-- Right Tab info -->
          <div class="md:col-span-6 flex flex-col gap-4">
            <!-- Navigation Tabs -->
            <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2">
              ${getTabBtn("details", "Statement Info")}
            </div>
            <div class="py-2 flex-grow overflow-y-auto">
              ${tabContentHtml}
            </div>
          </div>
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Payouts Sync Ledger</span>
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
          ${payment.status !== "Paid" ? window.Components.button({ variant: "primary", size: "sm", label: "Mark as Paid", icon: "check", onclick: `UI.triggerPayAction('paid', '${payment.appNumber}')` }) : ""}
          ${payment.status !== "Refunded" && payment.status === "Paid" ? window.Components.button({ variant: "outline", size: "sm", label: "Issue Refund", icon: "refresh-ccw", onclick: `UI.triggerPayAction('refund', '${payment.appNumber}')` }) : ""}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Generate Tax Invoice", icon: "file-text", onclick: `UI.triggerPayAction('generate-invoice', '${payment.appNumber}')` })}
        </div>

      </div>
    </div>
  `;
};
