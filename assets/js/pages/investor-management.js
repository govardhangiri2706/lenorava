/*
  =========================================
  LEARNOVA FRANCHISE HUB - INVESTOR MANAGEMENT
  =========================================
  Roster workspace for approved investors, bonds, withdrawal approvals, and revenue share logs.
*/

window.Pages = window.Pages || {};

window.Pages.investorManagement = function({
  searchQuery = "",
  typeFilter = "",
  bondFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "name",
  sortOrder = "asc",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.investorList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === "" || item.investorType.toLowerCase() === typeFilter.toLowerCase();
    const matchesBond = bondFilter === "" || item.bondStatus.toLowerCase() === bondFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesType && matchesBond && matchesStatus;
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
  const active = rawList.filter(f => f.status === "Active").length;
  const newThisMonth = rawList.filter(f => f.date.startsWith("2026-06")).length;
  const totalInvestment = rawList.reduce((acc, f) => acc + f.amount, 0);
  const monthlyRevenueShare = rawList.reduce((acc, f) => acc + f.monthlyShare, 0);
  const pendingWithdrawals = rawList.reduce((acc, f) => {
    const pend = f.withdrawals ? f.withdrawals.filter(w => w.status === "Pending").length : 0;
    return acc + pend;
  }, 0);
  const activeBonds = rawList.filter(f => f.bondStatus === "Active").length;

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      ${window.Components.kpiCard({ title: "Total Investors", value: total.toString(), growth: "+5.1%", icon: "trending-up", positive: true })}
      ${window.Components.kpiCard({ title: "Active Investors", value: active.toString(), growth: "+6.2%", icon: "user-check", positive: true })}
      ${window.Components.kpiCard({ title: "Total Investment Committed", value: `₹${(totalInvestment/10000000).toFixed(1)}Cr`, growth: "+12.5%", icon: "briefcase", positive: true })}
      ${window.Components.kpiCard({ title: "Monthly Share Royalty", value: `₹${(monthlyRevenueShare/100000).toFixed(1)}L`, growth: "+14.2%", icon: "indian-rupee", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Withdrawals", value: pendingWithdrawals.toString(), growth: `${pendingWithdrawals} Requests`, icon: "clock", positive: false })}
      ${window.Components.kpiCard({ title: "Active Capital Bonds", value: activeBonds.toString(), growth: "+8.5%", icon: "check-circle", positive: true })}
      ${window.Components.kpiCard({ title: "New Investors Month", value: newThisMonth.toString(), growth: "+2.1%", icon: "calendar", positive: true })}
      ${window.Components.kpiCard({ title: "Matured Bonds", value: "0", growth: "0 Pending", icon: "alert-circle", positive: true })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Investor(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Activate", icon: "user-check", onclick: "UI.handleInvestorBulkAction('activate')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Deactivate", icon: "user-x", onclick: "UI.handleInvestorBulkAction('deactivate')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Export", icon: "download", onclick: "UI.handleInvestorBulkAction('export')" })}
      </div>
    </div>
  ` : "";

  // Table Body Rows
  const statusStyles = {
    Active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    Inactive: "bg-slate-400/10 text-slate-500 border-slate-400/20",
    Suspended: "bg-amber-600/10 text-amber-700 dark:text-amber-500 border-amber-600/20"
  };

  const bondStyles = {
    Active: "text-emerald-500 font-bold",
    Expired: "text-red-500 font-bold",
    Pending: "text-amber-500 font-bold"
  };

  const tableBody = filteredList.length > 0 ? filteredList.map(item => {
    const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
    return `
      <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
        <td class="p-3 align-middle">
          <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleInvestorSelect('${item.appNumber}')" ${isChecked}>
        </td>
        <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
        <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.mobile}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.email}</td>
        <td class="p-3 text-xs font-bold text-slate-800 dark:text-slate-200">₹${item.amount.toLocaleString()}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">${item.investorType}</td>
        <td class="p-3 text-xs ${bondStyles[item.bondStatus] || ""}">${item.bondStatus}</td>
        <td class="p-3 text-xs font-bold text-emerald-600 dark:text-emerald-400">₹${item.monthlyShare.toLocaleString()}</td>
        <td class="p-3 align-middle">
          <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
        </td>
        <td class="p-3 align-middle text-right">
          <div class="relative inline-block text-left group">
            <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
              ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
            </button>
            <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
              <button onclick="UI.viewInvestorProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("eye", "w-3.5 h-3.5")} View Profile
              </button>
              <button onclick="UI.editInvestorProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("edit", "w-3.5 h-3.5")} Edit Investor
              </button>
              <button onclick="UI.triggerInvestorAction('withdrawals', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-amber-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("clock", "w-3.5 h-3.5")} View Withdrawals
              </button>
              ${item.status !== "Active" ? `
                <button onclick="UI.triggerInvestorAction('activate', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("check-circle", "w-3.5 h-3.5")} Activate Account
                </button>
              ` : `
                <button onclick="UI.triggerInvestorAction('deactivate', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("slash", "w-3.5 h-3.5")} Deactivate Account
                </button>
              `}
              <button onclick="UI.triggerInvestorAction('suspend', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-amber-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("alert-triangle", "w-3.5 h-3.5")} Suspend Account
              </button>
              <button onclick="UI.downloadInvestorDocuments('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 mt-1">
                ${window.Helpers.icon("download", "w-3.5 h-3.5")} Download Files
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
          <span>No approved investors matching search criteria found.</span>
        </div>
      </td>
    </tr>
  `;

  const isAllChecked = filteredList.length > 0 && filteredList.every(i => selectedIds.includes(i.appNumber)) ? "checked" : "";

  return `
    <div class="flex flex-col gap-6 text-left font-display">
      <!-- Title & Breadcrumbs -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Active capital Funding overview</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">System Investors Ledger</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Lifecycle management of capital investments, active capital bonds certificates, monthly revenue-share royalties, and withdrawal request vouchers.</p>
      </div>

      <!-- KPI stats summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-4">
          ${window.Components.textInput({
            id: "investor-search-input",
            placeholder: "Search by investor ID, name or email address...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleInvestorSearch(this.value)"
          })}
        </div>
        <!-- Type Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "investor-type-select",
            options: [
              { value: "", label: "All Investment Types" },
              { value: "Individual", label: "Individual Investor" },
              { value: "Company", label: "Company / Corporate" },
              { value: "Angel Investor", label: "Angel Investor" },
              { value: "Strategic Investor", label: "Strategic Investor" }
            ],
            value: typeFilter,
            onchange: "UI.handleInvestorTypeFilter(this.value)"
          })}
        </div>
        <!-- Bond status Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "investor-bond-select",
            options: [
              { value: "", label: "All Bond Statuses" },
              { value: "Active", label: "Active Bonds" },
              { value: "Expired", label: "Expired Bonds" },
              { value: "Pending", label: "Pending Issue" }
            ],
            value: bondFilter,
            onchange: "UI.handleInvestorBondFilter(this.value)"
          })}
        </div>
        <!-- Review Status Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "investor-status-select",
            options: [
              { value: "", label: "All Account Status" },
              { value: "Active", label: "Active" },
              { value: "Inactive", label: "Inactive" },
              { value: "Suspended", label: "Suspended" }
            ],
            value: statusFilter,
            onchange: "UI.handleInvestorStatusFilter(this.value)"
          })}
        </div>
        <!-- Exports dropdown -->
        <div class="md:col-span-1 flex justify-end">
          <div class="relative group inline-block text-left w-full">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Export", icon: "download", fullWidth: true })}
            <div class="hidden group-hover:block absolute right-0 top-full mt-1 w-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-xs">
              <button onclick="UI.handleInvestorExport('csv')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
                ${window.Helpers.icon("file-text", "w-3.5 h-3.5")} CSV Format
              </button>
              <button onclick="UI.handleInvestorExport('xlsx')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
                ${window.Helpers.icon("file", "w-3.5 h-3.5")} Excel Sheet
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bulk bar -->
      ${bulkBarHtml}

      <!-- Main Data Table Panel -->
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3 w-10">
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleInvestorSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Investor ID</th>
                <th class="p-3">Investor Name</th>
                <th class="p-3">Mobile</th>
                <th class="p-3">Email</th>
                <th class="p-3">Committed Capital</th>
                <th class="p-3">Type</th>
                <th class="p-3">Bond Status</th>
                <th class="p-3">Monthly Royalty</th>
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

      <!-- Mount Containers for Profile drawer overlay & Modal overlays -->
      <div id="investor-profile-mount"></div>
      <div id="investor-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Tab Drawer Overlay Compiler
window.Pages.renderInvestorProfileDrawer = function({ partner, logs, activeTab = "profile" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setInvestorProfileTab('${partner.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "profile") {
    // Personal Info & Documents Tab
    const docs = ["Signed_Investment_Agreement.pdf", "Investor_PAN_Card.pdf", "Aadhaar_Govt_ID.pdf", "Capital_Transfer_Proof.pdf"];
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

    const isSubmitted = true;
    const isReview = true;
    const isApproved = partner.status === "Active" || partner.status === "Inactive";
    const isSuspended = partner.status === "Suspended";

    const getTimelineNode = (label, active, status) => {
      let icon = "circle";
      let style = "text-slate-300 dark:text-slate-700 border-slate-200 dark:border-slate-800";
      if (active) {
        icon = status === "suspended" ? "alert-circle" : "check-circle";
        style = status === "suspended" ? "text-amber-500 border-amber-500/20 bg-amber-50 dark:bg-amber-950/10" : "text-emerald-500 border-emerald-500/20 bg-emerald-50 dark:bg-emerald-950/10";
      }
      return `
        <div class="flex flex-col items-center gap-1 flex-1 relative">
          <div class="w-6.5 h-6.5 rounded-full border flex items-center justify-center text-[10px] z-10 ${style}">
            ${window.Helpers.icon(icon, "w-3 h-3")}
          </div>
          <span class="text-[8px] font-black ${active ? "text-slate-700 dark:text-slate-300" : "text-slate-400"}">${label}</span>
        </div>
      `;
    };

    const timelineHtml = `
      <div class="flex justify-between items-center relative w-full py-2 border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/5 p-3 rounded-2xl">
        <div class="absolute top-[23px] left-[15%] right-[15%] h-[2px] bg-slate-200 dark:bg-slate-800 z-0"></div>
        ${getTimelineNode("App Submitted", isSubmitted, "active")}
        ${getTimelineNode("KYC Checked", isReview, "active")}
        ${isSuspended ? getTimelineNode("Suspended", true, "suspended") : getTimelineNode("Approved Fund", isApproved, "active")}
      </div>
    `;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <!-- Investor Info -->
        <div class="flex flex-col gap-1">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Personal & Contact Info</span>
          <div class="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/20 dark:bg-slate-900/10 grid grid-cols-2 gap-3">
            <div><span class="text-slate-400">Investor Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.name}</span></div>
            <div><span class="text-slate-400">Mobile Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.mobile}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.email}</span></div>
            <div><span class="text-slate-400">Investor Type:</span> <span class="font-bold text-blue-600 dark:text-blue-400 uppercase">${partner.investorType}</span></div>
            <div><span class="text-slate-400">Capital Committed:</span> <span class="font-bold text-slate-800 dark:text-slate-200">₹${partner.amount.toLocaleString()}</span></div>
            <div><span class="text-slate-400">Monthly Share %:</span> <span class="font-bold text-slate-800 dark:text-slate-200">₹${partner.monthlyShare.toLocaleString()}</span></div>
            <div class="col-span-2"><span class="text-slate-400">Registration Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.address || "N/A"}, ${partner.city || ""}, ${partner.state || ""} - ${partner.pincode || ""}</span></div>
          </div>
        </div>

        <!-- timeline -->
        <div class="flex flex-col gap-1">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Onboarding Timeline</span>
          ${timelineHtml}
        </div>

        <!-- attachments -->
        <div class="flex flex-col gap-1.5">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">KYC Attachments & Contracts</span>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${docHtml}
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "bond") {
    // Bond details Tab
    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Capital Bond Certificate</span>
          <span class="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-emerald-500/10 text-emerald-600">ACTIVE BOND</span>
        </div>
        <div class="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/20 dark:bg-slate-900/10 grid grid-cols-2 gap-4">
          <div>
            <span class="text-slate-400 block mb-0.5">Bond Serial Number</span>
            <span class="font-bold text-slate-800 dark:text-slate-100 font-mono">BND-VRX-9942</span>
          </div>
          <div>
            <span class="text-slate-400 block mb-0.5">Committed Investment</span>
            <span class="font-bold text-slate-800 dark:text-slate-100">₹${partner.amount.toLocaleString()}</span>
          </div>
          <div>
            <span class="text-slate-400 block mb-0.5">Certificate Issue Date</span>
            <span class="font-bold text-slate-800 dark:text-slate-100">2026-06-01</span>
          </div>
          <div>
            <span class="text-slate-400 block mb-0.5">Bond Maturity Date</span>
            <span class="font-bold text-slate-800 dark:text-slate-100">2029-06-01</span>
          </div>
        </div>
        <div class="flex justify-end mt-2">
          ${window.Components.button({ variant: "outline", size: "sm", label: "Download Certified Bond Certificate", icon: "download", onclick: "UI.showToast('Bond Certificate PDF download triggered.', 'success')" })}
        </div>
      </div>
    `;
  } else if (activeTab === "billing") {
    // Revenue share Tab: monthly chart + list
    const chartHtml = window.Components.chartPlaceholder({
      type: "bar",
      title: "Monthly Revenue Share Growth",
      height: 120
    });

    const paymentLogHtml = `
      <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden mt-3 max-h-32 overflow-y-auto">
        <table class="w-full text-left border-collapse text-[10px]">
          <thead>
            <tr class="bg-slate-50 dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/50 font-bold text-slate-400 uppercase">
              <th class="p-2">Settlement Date</th>
              <th class="p-2">Description</th>
              <th class="p-2">Capital Disbursed</th>
              <th class="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-slate-100 dark:border-slate-800/60 text-slate-500">
              <td class="p-2">2026-06-25</td>
              <td class="p-2 font-semibold">Royalty Payout Share</td>
              <td class="p-2">₹${partner.monthlyShare.toLocaleString()}</td>
              <td class="p-2"><span class="px-1.5 py-0.5 rounded text-[8px] font-bold bg-emerald-500/10 text-emerald-600">DISBURSED</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn">
        <div class="grid grid-cols-2 gap-4 text-center bg-blue-50/20 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/30 p-3 rounded-2xl mb-2">
          <div class="flex flex-col">
            <span class="text-[9px] text-slate-400 uppercase font-black">Monthly Royalty Payout</span>
            <span class="text-sm font-black text-emerald-600 dark:text-emerald-400">₹${partner.monthlyShare.toLocaleString()}</span>
          </div>
          <div class="flex flex-col">
            <span class="text-[9px] text-slate-400 uppercase font-black">Total Revenue Shared</span>
            <span class="text-sm font-black text-slate-700 dark:text-slate-300">₹${(partner.monthlyShare * 2).toLocaleString()}</span>
          </div>
        </div>
        ${chartHtml}
        <div class="flex flex-col gap-1 mt-2">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Disbursement Ledgers</span>
          ${paymentLogHtml}
        </div>
      </div>
    `;
  } else if (activeTab === "withdrawals") {
    // Withdrawals Requests Tab: Pending Requests approve/reject
    const requests = partner.withdrawals || [];
    const requestsHtml = requests.length > 0 ? requests.map((req, idx) => {
      const isPending = req.status === "Pending";
      return `
        <div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-xs mb-2">
          <div class="flex flex-col gap-0.5">
            <span class="font-bold text-slate-700 dark:text-slate-300">Request: ${req.reqId}</span>
            <span class="text-[10px] text-slate-400">Date: ${req.date} &bull; Amount: <span class="font-bold text-slate-800 dark:text-slate-200">₹${req.amount.toLocaleString()}</span></span>
          </div>
          <div class="flex items-center gap-2">
            ${isPending ? `
              ${window.Components.button({ variant: "primary", size: "xs", label: "Approve", onclick: `UI.processWithdrawalRequest('${partner.appNumber}', ${idx}, 'approve')` })}
              ${window.Components.button({ variant: "danger", size: "xs", label: "Reject", onclick: `UI.processWithdrawalRequest('${partner.appNumber}', ${idx}, 'reject')` })}
            ` : `
              <span class="px-2 py-0.5 rounded text-[8px] font-bold uppercase ${req.status === "Approved" ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-600"}">${req.status}</span>
            `}
          </div>
        </div>
      `;
    }).join("") : `<div class="text-xs text-slate-400 italic text-center p-4">No withdrawals requested yet.</div>`;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Withdrawals Vouchers Approval Desk</span>
        <div class="flex flex-col gap-1">
          ${requestsHtml}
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
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissInvestorProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-lg h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Investor Ref: ${partner.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${partner.status === "Active" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-slate-400/10 text-slate-500 border-slate-400/20"}">${partner.status}</span>
          </div>
          <button onclick="UI.dismissInvestorProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Navigation Tabs -->
        <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2 mt-4">
          ${getTabBtn("profile", "KYC profile")}
          ${getTabBtn("bond", "VRX Capital Bond")}
          ${getTabBtn("billing", "Monthly share")}
          ${getTabBtn("withdrawals", "Withdrawals request")}
        </div>

        <!-- Body -->
        <div class="flex-grow py-4 overflow-y-auto pr-1">
          ${tabContentHtml}
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Investor History Audit Logs</span>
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
          ${partner.status !== "Active" ? window.Components.button({ variant: "primary", size: "sm", label: "Activate Investor", icon: "check", onclick: `UI.triggerInvestorAction('activate', '${partner.appNumber}')` }) : ""}
          ${partner.status !== "Inactive" ? window.Components.button({ variant: "outline", size: "sm", label: "Deactivate", icon: "slash", onclick: `UI.triggerInvestorAction('deactivate', '${partner.appNumber}')` }) : ""}
        </div>

      </div>
    </div>
  `;
};
