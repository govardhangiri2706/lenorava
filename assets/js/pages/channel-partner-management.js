/*
  =========================================
  LEARNOVA FRANCHISE HUB - CHANNEL PARTNER MANAGEMENT
  =========================================
  Roster workspace for approved channel partners, lead pipelines, commissions approvals, and performance trend charts.
*/

window.Pages = window.Pages || {};

window.Pages.channelPartnerManagement = function({
  searchQuery = "",
  expFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "name",
  sortOrder = "asc",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.partnerList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesExp = expFilter === "" || item.experience.toString() === expFilter;
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesExp && matchesStatus;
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
  const totalLeads = rawList.reduce((acc, f) => acc + f.totalLeads, 0);
  const convertedLeads = rawList.reduce((acc, f) => acc + f.convertedLeads, 0);
  const totalCommission = rawList.reduce((acc, f) => acc + f.commission, 0);
  const pendingCommission = rawList.reduce((acc, f) => acc + f.pendingCommission, 0);

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      ${window.Components.kpiCard({ title: "Total Partners", value: total.toString(), growth: "+4.5%", icon: "users", positive: true })}
      ${window.Components.kpiCard({ title: "Active Partners", value: active.toString(), growth: "+5.2%", icon: "user-check", positive: true })}
      ${window.Components.kpiCard({ title: "Total Leads Generated", value: totalLeads.toString(), growth: "+12.4%", icon: "trending-up", positive: true })}
      ${window.Components.kpiCard({ title: "Lead Conversions", value: `${convertedLeads} (${((convertedLeads/totalLeads)*100).toFixed(0)}%)`, growth: "+8.5%", icon: "check-circle", positive: true })}
      ${window.Components.kpiCard({ title: "Commission Earned", value: `₹${(totalCommission/100000).toFixed(1)}L`, growth: "+15.2%", icon: "indian-rupee", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Commissions", value: `₹${(pendingCommission/10000).toFixed(0)}K`, growth: `${pendingCommission > 0 ? "Action Required" : "All Paid"}`, icon: "clock", positive: pendingCommission === 0 })}
      ${window.Components.kpiCard({ title: "New Partners Month", value: newThisMonth.toString(), growth: "+2.1%", icon: "calendar", positive: true })}
      ${window.Components.kpiCard({ title: "Conversion Ratio", value: `${((convertedLeads/totalLeads)*100).toFixed(0)}%`, growth: "Target: 40%", icon: "bar-chart-2", positive: true })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Partner(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Activate", icon: "user-check", onclick: "UI.handlePartnerBulkAction('activate')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Deactivate", icon: "user-x", onclick: "UI.handlePartnerBulkAction('deactivate')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Approve Commissions", icon: "check", onclick: "UI.handlePartnerBulkAction('approve-commission')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Export", icon: "download", onclick: "UI.handlePartnerBulkAction('export')" })}
      </div>
    </div>
  ` : "";

  // Table Body Rows
  const statusStyles = {
    Active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    Inactive: "bg-slate-400/10 text-slate-500 border-slate-400/20",
    Suspended: "bg-amber-600/10 text-amber-700 dark:text-amber-500 border-amber-600/20"
  };

  const tableBody = filteredList.length > 0 ? filteredList.map(item => {
    const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
    return `
      <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
        <td class="p-3 align-middle">
          <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.togglePartnerSelect('${item.appNumber}')" ${isChecked}>
        </td>
        <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
        <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.mobile}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.email}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.city}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400 font-semibold">${item.experience} Yrs</td>
        <td class="p-3 text-xs font-bold text-slate-700 dark:text-slate-300">${item.totalLeads}</td>
        <td class="p-3 text-xs font-bold text-emerald-600 dark:text-emerald-400">${item.convertedLeads}</td>
        <td class="p-3 text-xs font-bold text-slate-800 dark:text-slate-200">₹${item.commission.toLocaleString()}</td>
        <td class="p-3 align-middle">
          <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
        </td>
        <td class="p-3 align-middle text-right">
          <div class="relative inline-block text-left group">
            <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
              ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
            </button>
            <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
              <button onclick="UI.viewPartnerProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("eye", "w-3.5 h-3.5")} View Profile
              </button>
              <button onclick="UI.editPartnerProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("edit", "w-3.5 h-3.5")} Edit Partner
              </button>
              ${item.pendingCommission > 0 ? `
                <button onclick="UI.triggerPartnerAction('approve-commission', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 font-semibold">
                  ${window.Helpers.icon("check", "w-3.5 h-3.5")} Approve Commission
                </button>
              ` : ""}
              ${item.status !== "Active" ? `
                <button onclick="UI.triggerPartnerAction('activate', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("check-circle", "w-3.5 h-3.5")} Activate Account
                </button>
              ` : `
                <button onclick="UI.triggerPartnerAction('deactivate', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("slash", "w-3.5 h-3.5")} Deactivate Account
                </button>
              `}
              <button onclick="UI.triggerPartnerAction('suspend', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-amber-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("alert-triangle", "w-3.5 h-3.5")} Suspend Account
              </button>
              <button onclick="UI.downloadPartnerDocuments('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 mt-1">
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
          <span>No approved channel partners matching filters found.</span>
        </div>
      </td>
    </tr>
  `;

  const isAllChecked = filteredList.length > 0 && filteredList.every(i => selectedIds.includes(i.appNumber)) ? "checked" : "";

  return `
    <div class="flex flex-col gap-6 text-left font-display">
      <!-- Title & Breadcrumbs -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Active Zonal Marketing Expansion</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Channel Partner Registry</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Lifecycle management of approved affiliate marketers, lead conversion pipelines, payouts commission log checks, and performance graphs.</p>
      </div>

      <!-- KPI stats summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-5">
          ${window.Components.textInput({
            id: "partner-search-input",
            placeholder: "Search by partner ID, name, email or city location...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handlePartnerSearch(this.value)"
          })}
        </div>
        <!-- Experience Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "partner-exp-select",
            options: [
              { value: "", label: "All Experience Ranges" },
              { value: "5", label: "5 Years Experience" },
              { value: "8", label: "8 Years Experience" },
              { value: "10", label: "10 Years Experience" }
            ],
            value: expFilter,
            onchange: "UI.handlePartnerExpFilter(this.value)"
          })}
        </div>
        <!-- Review Status Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "partner-status-select",
            options: [
              { value: "", label: "All Statuses" },
              { value: "Active", label: "Active" },
              { value: "Inactive", label: "Inactive" },
              { value: "Suspended", label: "Suspended" }
            ],
            value: statusFilter,
            onchange: "UI.handlePartnerStatusFilter(this.value)"
          })}
        </div>
        <!-- Exports dropdown -->
        <div class="md:col-span-1 flex justify-end">
          <div class="relative group inline-block text-left w-full">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Export", icon: "download", fullWidth: true })}
            <div class="hidden group-hover:block absolute right-0 top-full mt-1 w-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-xs">
              <button onclick="UI.handlePartnerExport('csv')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
                ${window.Helpers.icon("file-text", "w-3.5 h-3.5")} CSV Format
              </button>
              <button onclick="UI.handlePartnerExport('xlsx')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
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
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.togglePartnerSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Partner ID</th>
                <th class="p-3">Partner Name</th>
                <th class="p-3">Mobile</th>
                <th class="p-3">Email</th>
                <th class="p-3">City</th>
                <th class="p-3">Experience</th>
                <th class="p-3">Total Leads</th>
                <th class="p-3">Conversions</th>
                <th class="p-3">Commission Earned</th>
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
      <div id="partner-profile-mount"></div>
      <div id="partner-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Tab Drawer Overlay Compiler
window.Pages.renderPartnerProfileDrawer = function({ partner, logs, activeTab = "profile" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setPartnerProfileTab('${partner.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "profile") {
    // Personal Info & Documents Tab
    const docs = ["Signed_Partner_Agreement.pdf", "Partner_Government_ID.pdf", "Marketing_Certificates.pdf"];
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
        ${getTimelineNode("Credentials Checked", isReview, "active")}
        ${isSuspended ? getTimelineNode("Suspended", true, "suspended") : getTimelineNode("Approved Partner", isApproved, "active")}
      </div>
    `;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <!-- Partner Info -->
        <div class="flex flex-col gap-1">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Business & Contact Info</span>
          <div class="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/20 dark:bg-slate-900/10 grid grid-cols-2 gap-3">
            <div><span class="text-slate-400">Partner Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.name}</span></div>
            <div><span class="text-slate-400">Mobile Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.mobile}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.email}</span></div>
            <div><span class="text-slate-400">City Location:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.city}</span></div>
            <div><span class="text-slate-400">Experience Level:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.experience} Years</span></div>
            <div><span class="text-slate-400">Preferred Region:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.region || "South Zone"}</span></div>
            <div class="col-span-2"><span class="text-slate-400">Registered Office:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${partner.address || "N/A"}, ${partner.city || ""}, ${partner.state || ""} - ${partner.pincode || ""}</span></div>
          </div>
        </div>

        <!-- timeline -->
        <div class="flex flex-col gap-1">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Registration Onboarding Timeline</span>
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
  } else if (activeTab === "leads") {
    // Lead history Tab
    const leads = partner.leadsList || [];
    const leadsListHtml = leads.length > 0 ? leads.map(ld => `
      <div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-xs mb-2">
        <div class="flex flex-col gap-0.5">
          <span class="font-bold text-slate-700 dark:text-slate-300">${ld.name}</span>
          <span class="text-[10px] text-slate-400">Location: ${ld.city} &bull; Date: ${ld.date}</span>
        </div>
        <span class="px-2 py-0.5 rounded text-[8px] font-bold uppercase ${ld.status === "Converted" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}">${ld.status}</span>
      </div>
    `).join("") : `<div class="text-xs text-slate-400 italic text-center p-4">No leads submitted yet.</div>`;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Acquisitions Lead Pipelines</span>
        <div class="flex flex-col gap-1">
          ${leadsListHtml}
        </div>
      </div>
    `;
  } else if (activeTab === "commission") {
    // Commission management Tab: balances + approve button + history + graph
    const balanceHtml = `
      <div class="grid grid-cols-3 gap-4 text-center bg-blue-50/20 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/30 p-3 rounded-2xl text-xs mb-2">
        <div class="flex flex-col">
          <span class="text-[9px] text-slate-400 uppercase font-black">Total Earned</span>
          <span class="text-sm font-black text-slate-700 dark:text-slate-300">₹${partner.commission.toLocaleString()}</span>
        </div>
        <div class="flex flex-col">
          <span class="text-[9px] text-slate-400 uppercase font-black">Commission Paid</span>
          <span class="text-sm font-black text-slate-700 dark:text-slate-300">₹${(partner.commission - partner.pendingCommission).toLocaleString()}</span>
        </div>
        <div class="flex flex-col">
          <span class="text-[9px] text-slate-400 uppercase font-black">Pending Approval</span>
          <span class="text-sm font-black text-red-600 dark:text-red-400">₹${partner.pendingCommission.toLocaleString()}</span>
        </div>
      </div>
    `;

    const chartHtml = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly Commission Royalty Growth",
      height: 120
    });

    const paymentLogHtml = `
      <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden mt-3 max-h-32 overflow-y-auto">
        <table class="w-full text-left border-collapse text-[10px]">
          <thead>
            <tr class="bg-slate-50 dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/50 font-bold text-slate-400 uppercase">
              <th class="p-2">Settlement Date</th>
              <th class="p-2">Description</th>
              <th class="p-2">Commission Amount</th>
              <th class="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-slate-100 dark:border-slate-800/60 text-slate-500">
              <td class="p-2">2026-06-25</td>
              <td class="p-2 font-semibold">Royalty Commission Disbursement</td>
              <td class="p-2">₹${(partner.commission - partner.pendingCommission).toLocaleString()}</td>
              <td class="p-2"><span class="px-1.5 py-0.5 rounded text-[8px] font-bold bg-emerald-500/10 text-emerald-600">PAID</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn">
        <!-- balances -->
        ${balanceHtml}
        <!-- chart -->
        ${chartHtml}
        <!-- actions -->
        ${partner.pendingCommission > 0 ? `
          <div class="flex justify-end gap-2 mt-2">
            ${window.Components.button({ variant: "primary", size: "sm", label: "Approve Pending Commission", icon: "check", onclick: `UI.triggerPartnerAction('approve-commission', '${partner.appNumber}')` })}
          </div>
        ` : ""}
        <!-- ledger logs -->
        <div class="flex flex-col gap-1 mt-2">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Payouts Sync Ledger</span>
          ${paymentLogHtml}
        </div>
      </div>
    `;
  } else if (activeTab === "performance") {
    // Performance analytics Tab: monthly leads + conversion chart
    const chartHtml = window.Components.chartPlaceholder({
      type: "bar",
      title: "Monthly Lead Conversion Ratios",
      height: 120
    });

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn text-xs">
        <div class="grid grid-cols-2 gap-4 text-center bg-blue-50/20 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/30 p-3 rounded-2xl mb-2">
          <div class="flex flex-col">
            <span class="text-[9px] text-slate-400 uppercase font-black">Total Leads Generated</span>
            <span class="text-sm font-black text-slate-700 dark:text-slate-300">${partner.totalLeads} Leads</span>
          </div>
          <div class="flex flex-col">
            <span class="text-[9px] text-slate-400 uppercase font-black">Conversion Ratio %</span>
            <span class="text-sm font-black text-emerald-600 dark:text-emerald-400">${((partner.convertedLeads / partner.totalLeads) * 100).toFixed(0)}%</span>
          </div>
        </div>
        ${chartHtml}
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
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissPartnerProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-lg h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Partner Code ID: ${partner.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${partner.status === "Active" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-slate-400/10 text-slate-500 border-slate-400/20"}">${partner.status}</span>
          </div>
          <button onclick="UI.dismissPartnerProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Navigation Tabs -->
        <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2 mt-4">
          ${getTabBtn("profile", "Business profile")}
          ${getTabBtn("leads", "Leads history")}
          ${getTabBtn("commission", "Commission ledger")}
          ${getTabBtn("performance", "Performance ratios")}
        </div>

        <!-- Body -->
        <div class="flex-grow py-4 overflow-y-auto pr-1">
          ${tabContentHtml}
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Partner Activity Audit Logs</span>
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
          ${partner.status !== "Active" ? window.Components.button({ variant: "primary", size: "sm", label: "Activate Partner", icon: "check", onclick: `UI.triggerPartnerAction('activate', '${partner.appNumber}')` }) : ""}
          ${partner.status !== "Inactive" ? window.Components.button({ variant: "outline", size: "sm", label: "Deactivate", icon: "slash", onclick: `UI.triggerPartnerAction('deactivate', '${partner.appNumber}')` }) : ""}
        </div>

      </div>
    </div>
  `;
};
