/*
  =========================================
  LEARNOVA FRANCHISE HUB - FRANCHISE MANAGEMENT
  =========================================
  Centralized roster workspace for approved franchisee centers, agreements, billing, and tickets.
*/

window.Pages = window.Pages || {};

window.Pages.franchiseManagement = function({
  searchQuery = "",
  typeFilter = "",
  agreementFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "name",
  sortOrder = "asc",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.franchiseList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ownerName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === "" || item.model.toLowerCase() === typeFilter.toLowerCase();
    const matchesAgreement = agreementFilter === "" || item.agreementStatus.toLowerCase() === agreementFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesType && matchesAgreement && matchesStatus;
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
  const inactive = rawList.filter(f => f.status === "Inactive").length;
  const newThisMonth = rawList.filter(f => f.date.startsWith("2026-06")).length;
  const totalCenters = rawList.reduce((acc, f) => acc + (f.centers ? f.centers.length : 0), 0);
  const monthlyRevenue = rawList.reduce((acc, f) => acc + f.revenue, 0);
  const pendingRenewals = rawList.filter(f => f.agreementStatus === "Pending Renewal").length;
  const activeAgreements = rawList.filter(f => f.agreementStatus === "Active").length;

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      ${window.Components.kpiCard({ title: "Total Franchisees", value: total.toString(), growth: "+8.2%", icon: "briefcase", positive: true })}
      ${window.Components.kpiCard({ title: "Active Franchisees", value: active.toString(), growth: "+6.5%", icon: "user-check", positive: true })}
      ${window.Components.kpiCard({ title: "Total VRX Centers", value: totalCenters.toString(), growth: "+12.4%", icon: "home", positive: true })}
      ${window.Components.kpiCard({ title: "Monthly Royalty Rev", value: `₹${(monthlyRevenue/100000).toFixed(1)}L`, growth: "+15.3%", icon: "indian-rupee", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Renewals", value: pendingRenewals.toString(), growth: "2 Pending", icon: "clock", positive: false })}
      ${window.Components.kpiCard({ title: "Active Agreements", value: activeAgreements.toString(), growth: "+10%", icon: "check-circle", positive: true })}
      ${window.Components.kpiCard({ title: "Inactive Centers", value: inactive.toString(), growth: "0 Suspended", icon: "user-x", positive: true })}
      ${window.Components.kpiCard({ title: "New Centers This Month", value: newThisMonth.toString(), growth: "+4.2%", icon: "calendar", positive: true })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Franchisee(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Activate", icon: "user-check", onclick: "UI.handleFranchiseBulkAction('activate')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Deactivate", icon: "user-x", onclick: "UI.handleFranchiseBulkAction('deactivate')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Renew Agreements", icon: "refresh-cw", onclick: "UI.handleFranchiseBulkAction('renew')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Send Notifications", icon: "bell", onclick: "UI.handleFranchiseBulkAction('notify')" })}
      </div>
    </div>
  ` : "";

  // Table Body Rows
  const statusStyles = {
    Active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    Inactive: "bg-slate-400/10 text-slate-500 border-slate-400/20",
    Suspended: "bg-amber-600/10 text-amber-700 dark:text-amber-500 border-amber-600/20"
  };

  const agreementStyles = {
    Active: "text-emerald-500 font-bold",
    Expired: "text-red-500 font-bold animate-pulse",
    "Pending Renewal": "text-amber-500 font-bold"
  };

  const tableBody = filteredList.length > 0 ? filteredList.map(item => {
    const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
    return `
      <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
        <td class="p-3 align-middle">
          <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleFranchiseSelect('${item.appNumber}')" ${isChecked}>
        </td>
        <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
        <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.code || "FRAN-001"}</td>
        <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.ownerName}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.city}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.state}</td>
        <td class="p-3 text-xs text-slate-800 dark:text-slate-200 font-bold uppercase">${item.model}</td>
        <td class="p-3 text-xs ${agreementStyles[item.agreementStatus] || ""}">${item.agreementStatus}</td>
        <td class="p-3 text-xs font-bold text-emerald-600 dark:text-emerald-400">₹${item.revenue.toLocaleString()}</td>
        <td class="p-3 align-middle">
          <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
        </td>
        <td class="p-3 align-middle text-right">
          <div class="relative inline-block text-left group">
            <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
              ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
            </button>
            <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
              <button onclick="UI.viewFranchiseProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("eye", "w-3.5 h-3.5")} View Profile
              </button>
              <button onclick="UI.editFranchiseProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("edit", "w-3.5 h-3.5")} Edit Franchise
              </button>
              <button onclick="UI.triggerFranchiseAction('renew', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("refresh-cw", "w-3.5 h-3.5")} Renew Agreement
              </button>
              <button onclick="UI.triggerFranchiseAction('revenue', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("indian-rupee", "w-3.5 h-3.5")} View Revenue
              </button>
              ${item.status !== "Active" ? `
                <button onclick="UI.triggerFranchiseAction('activate', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("check-circle", "w-3.5 h-3.5")} Activate Account
                </button>
              ` : `
                <button onclick="UI.triggerFranchiseAction('deactivate', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("slash", "w-3.5 h-3.5")} Deactivate Account
                </button>
              `}
              <button onclick="UI.triggerFranchiseAction('suspend', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-amber-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("alert-triangle", "w-3.5 h-3.5")} Suspend Account
              </button>
              <button onclick="UI.downloadFranchiseDocuments('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 mt-1">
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
          <span>No franchise partners matching filters found.</span>
        </div>
      </td>
    </tr>
  `;

  const isAllChecked = filteredList.length > 0 && filteredList.every(i => selectedIds.includes(i.appNumber)) ? "checked" : "";

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Breadcrumbs -->
      <div class="flex flex-col gap-1">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Active Expand Expansion Console</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Franchise Center Partners</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Review zonal center locations, agreement renewal schedules, billing collection invoices, and lead pipelines support tickers.</p>
      </div>

      <!-- KPI summaries -->
      ${kpisHtml}

      <!-- Search & Filters Row -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-4">
          ${window.Components.textInput({
            id: "franchise-search-input",
            placeholder: "Search by franchise ID, name or owner name...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleFranchiseSearch(this.value)"
          })}
        </div>
        <!-- Type Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "franchise-type-select",
            options: [
              { value: "", label: "All Franchise Models" },
              { value: "FOFO", label: "FOFO Model" },
              { value: "FICO", label: "FICO Model" }
            ],
            value: typeFilter,
            onchange: "UI.handleFranchiseTypeFilter(this.value)"
          })}
        </div>
        <!-- Agreement Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "franchise-agreement-select",
            options: [
              { value: "", label: "All Agreement Status" },
              { value: "Active", label: "Active" },
              { value: "Expired", label: "Expired" },
              { value: "Pending Renewal", label: "Pending Renewal" }
            ],
            value: agreementFilter,
            onchange: "UI.handleFranchiseAgreementFilter(this.value)"
          })}
        </div>
        <!-- Status Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "franchise-status-select",
            options: [
              { value: "", label: "All Review Status" },
              { value: "Active", label: "Active" },
              { value: "Inactive", label: "Inactive" },
              { value: "Suspended", label: "Suspended" }
            ],
            value: statusFilter,
            onchange: "UI.handleFranchiseStatusFilter(this.value)"
          })}
        </div>
        <!-- Exports dropdown -->
        <div class="md:col-span-1 flex justify-end">
          <div class="relative group inline-block text-left w-full">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Export", icon: "download", fullWidth: true })}
            <div class="hidden group-hover:block absolute right-0 top-full mt-1 w-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-xs">
              <button onclick="UI.handleFranchiseExport('csv')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
                ${window.Helpers.icon("file-text", "w-3.5 h-3.5")} CSV Format
              </button>
              <button onclick="UI.handleFranchiseExport('xlsx')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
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
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleFranchiseSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Franchise ID</th>
                <th class="p-3">Code</th>
                <th class="p-3">Partner Name</th>
                <th class="p-3">Owner Name</th>
                <th class="p-3">City</th>
                <th class="p-3">State</th>
                <th class="p-3">Type</th>
                <th class="p-3">Agreement</th>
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
      <div id="franchise-profile-mount"></div>
      <div id="franchise-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Tab Drawer Overlay Compiler
window.Pages.renderFranchiseProfileDrawer = function({ partner, logs, activeTab = "profile" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setFranchiseProfileTab('${partner.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "profile") {
    // Business Info tab: details + timeline + docs list
    const docs = ["Agreement Agreement.pdf", "Owner ID Aadhaar.pdf", "Business Registration GST.pdf", "PAN Identity Card.pdf"];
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
        ${getTimelineNode("Submitted", isSubmitted, "active")}
        ${getTimelineNode("Reviewed", isReview, "active")}
        ${isSuspended ? getTimelineNode("Suspended", true, "suspended") : getTimelineNode("Approved", isApproved, "active")}
      </div>
    `;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <!-- Business Details -->
        <div class="flex flex-col gap-1">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Business & Contact Info</span>
          <div class="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/20 dark:bg-slate-900/10 grid grid-cols-2 gap-3">
            <div><span class="text-slate-400">Franchise Code:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.code || "FRAN-001"}</span></div>
            <div><span class="text-slate-400">Owner Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.ownerName}</span></div>
            <div><span class="text-slate-400">Mobile Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.mobile}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.email}</span></div>
            <div><span class="text-slate-400">Franchise Model:</span> <span class="font-bold text-blue-600 dark:text-blue-400 uppercase">${partner.model}</span></div>
            <div><span class="text-slate-400">Agreement Expiry:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.expiry || "2027-06-25"}</span></div>
            <div class="col-span-2"><span class="text-slate-400">Registered Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.address || "N/A"}, ${partner.city || ""}, ${partner.state || ""} - ${partner.pincode || ""}</span></div>
          </div>
        </div>

        <!-- Agreement timeline -->
        <div class="flex flex-col gap-1">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Enrollment Timeline</span>
          ${timelineHtml}
        </div>

        <!-- Attachment documents -->
        <div class="flex flex-col gap-1.5">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Onboarding Attachments Documents</span>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${docHtml}
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "centers") {
    // VRX Centers tab: centers list + Add Center option
    const centers = partner.centers || [];
    const centersListHtml = centers.length > 0 ? centers.map((ctr, idx) => `
      <div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-xs">
        <div class="flex flex-col gap-0.5">
          <span class="font-bold text-slate-700 dark:text-slate-300">${ctr.name}</span>
          <span class="text-[10px] text-slate-400">${ctr.location} &bull; Capacity: ${ctr.capacity || "N/A"} students</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-emerald-500/10 text-emerald-600">${ctr.status || "Active"}</span>
          <button onclick="UI.deactivateFranchiseCenter('${partner.appNumber}', ${idx})" class="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 text-red-500 rounded-lg">
            ${window.Helpers.icon("slash", "w-3.5 h-3.5")}
          </button>
        </div>
      </div>
    `).join("") : `<div class="text-xs text-slate-400 italic text-center p-4">No active centers registered yet. Click "Add Center Location" below.</div>`;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn">
        <div class="flex justify-between items-center">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">VRX Zonal Center Listings</span>
          ${window.Components.button({ variant: "primary", size: "xs", label: "Add Center Location", icon: "plus", onclick: `UI.triggerAddCenter('${partner.appNumber}')` })}
        </div>
        <div class="flex flex-col gap-3">
          ${centersListHtml}
        </div>
      </div>
    `;
  } else if (activeTab === "billing") {
    // Payments & Revenue tab: outstanding + payments list + SVG Revenue Graph
    const feeHtml = `
      <div class="grid grid-cols-3 gap-4 text-center bg-blue-50/20 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/30 p-3 rounded-2xl text-xs mb-4">
        <div class="flex flex-col">
          <span class="text-[9px] text-slate-400 uppercase font-black">Franchise Fee</span>
          <span class="text-sm font-black text-slate-700 dark:text-slate-300">₹5,00,000</span>
        </div>
        <div class="flex flex-col">
          <span class="text-[9px] text-slate-400 uppercase font-black">Renewal Fee</span>
          <span class="text-sm font-black text-slate-700 dark:text-slate-300">₹50,000</span>
        </div>
        <div class="flex flex-col">
          <span class="text-[9px] text-slate-400 uppercase font-black">Outstanding</span>
          <span class="text-sm font-black text-red-600 dark:text-red-400">₹15,000</span>
        </div>
      </div>
    `;

    const chartHtml = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly Center Royalty Growth Trends",
      height: 120
    });

    const paymentLogHtml = `
      <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden mt-3 max-h-32 overflow-y-auto">
        <table class="w-full text-left border-collapse text-[10px]">
          <thead>
            <tr class="bg-slate-50 dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/50 font-bold text-slate-400 uppercase">
              <th class="p-2">Date</th>
              <th class="p-2">Description</th>
              <th class="p-2">Amount</th>
              <th class="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-slate-100 dark:border-slate-800/60 text-slate-500">
              <td class="p-2">2026-06-25</td>
              <td class="p-2 font-semibold">Royalty Fees Sync</td>
              <td class="p-2">₹1,80,000</td>
              <td class="p-2"><span class="px-1.5 py-0.5 rounded text-[8px] font-bold bg-emerald-500/10 text-emerald-600">PAID</span></td>
            </tr>
            <tr class="border-b border-slate-100 dark:border-slate-800/60 text-slate-500">
              <td class="p-2">2026-05-25</td>
              <td class="p-2 font-semibold">Royalty Fees Sync</td>
              <td class="p-2">₹1,50,000</td>
              <td class="p-2"><span class="px-1.5 py-0.5 rounded text-[8px] font-bold bg-emerald-500/10 text-emerald-600">PAID</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn">
        <!-- balances -->
        ${feeHtml}
        <!-- graph -->
        ${chartHtml}
        <!-- logs -->
        <div class="flex flex-col gap-1 mt-2">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Invoices Sync Ledger</span>
          ${paymentLogHtml}
        </div>
      </div>
    `;
  } else if (activeTab === "support") {
    // Training & Support tab: Completed Trainings + support tickets
    const supportLogHtml = `
      <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden max-h-32 overflow-y-auto">
        <table class="w-full text-left border-collapse text-[10px]">
          <thead>
            <tr class="bg-slate-50 dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/50 font-bold text-slate-400 uppercase">
              <th class="p-2">Ticket ID</th>
              <th class="p-2">Subject</th>
              <th class="p-2">Priority</th>
              <th class="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-slate-100 dark:border-slate-800/60 text-slate-500">
              <td class="p-2 font-mono font-bold">TCK-294</td>
              <td class="p-2 font-semibold">Lead Tracking CRM dashboard</td>
              <td class="p-2"><span class="px-1.5 py-0.5 rounded text-[8px] font-bold bg-red-500/10 text-red-600">High</span></td>
              <td class="p-2"><span class="px-1.5 py-0.5 rounded text-[8px] font-bold bg-amber-500/10 text-amber-600">Open</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn text-xs">
        <!-- Trainings -->
        <div class="flex flex-col gap-2">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Franchise Onboarding Training Progress</span>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div class="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
              <div class="text-emerald-500">${window.Helpers.icon("check-circle", "w-4 h-4")}</div>
              <span class="font-semibold text-slate-700 dark:text-slate-300">Onboarding Workshop</span>
            </div>
            <div class="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
              <div class="text-emerald-500">${window.Helpers.icon("check-circle", "w-4 h-4")}</div>
              <span class="font-semibold text-slate-700 dark:text-slate-300">VRX Hardware Setup Guide</span>
            </div>
            <div class="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
              <div class="text-slate-300 dark:text-slate-700">${window.Helpers.icon("circle", "w-4 h-4")}</div>
              <span class="text-slate-400">Staff Hiring Best Practices</span>
            </div>
          </div>
        </div>

        <!-- support tickets -->
        <div class="flex flex-col gap-2 mt-2">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Open Support Tickets</span>
          ${supportLogHtml}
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
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissFranchiseProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-lg h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Ref Code: ${partner.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${partner.status === "Active" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-slate-400/10 text-slate-500 border-slate-400/20"}">${partner.status}</span>
          </div>
          <button onclick="UI.dismissFranchiseProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Navigation Tabs -->
        <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2 mt-4">
          ${getTabBtn("profile", "Business profile")}
          ${getTabBtn("centers", "VRX Centers")}
          ${getTabBtn("billing", "Billing & payments")}
          ${getTabBtn("support", "Training & support")}
        </div>

        <!-- Body -->
        <div class="flex-grow py-4 overflow-y-auto pr-1">
          ${tabContentHtml}
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Activity Audit Logs</span>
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
          ${partner.status !== "Active" ? window.Components.button({ variant: "primary", size: "sm", label: "Activate Partner", icon: "check", onclick: `UI.triggerFranchiseAction('activate', '${partner.appNumber}')` }) : ""}
          ${partner.status !== "Inactive" ? window.Components.button({ variant: "outline", size: "sm", label: "Deactivate", icon: "slash", onclick: `UI.triggerFranchiseAction('deactivate', '${partner.appNumber}')` }) : ""}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Renew Agreement", icon: "refresh-cw", onclick: `UI.triggerFranchiseAction('renew', '${partner.appNumber}')` })}
        </div>

      </div>
    </div>
  `;
};
