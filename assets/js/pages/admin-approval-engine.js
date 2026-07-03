/*
  =========================================
  LEARNOVA FRANCHISE HUB - ADMIN APPROVAL ENGINE
  =========================================
  Centralized workflow queues workspace for student, franchise, partner, and investor applications.
*/

window.Pages = window.Pages || {};

window.Pages.adminApprovalEngine = function({ 
  activeTab = "students", 
  searchQuery = "", 
  statusFilter = "",
  selectedIds = [] 
} = {}) {
  // Navigation Navbar
  const navbarHtml = `
    <nav class="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between select-none">
      <!-- Logo -->
      <a href="javascript:UI.navigateTo('landing')" class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
          <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
        </div>
        <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova</span>
      </a>

      <!-- Status banner -->
      <div class="hidden sm:flex items-center gap-2">
        <div class="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Admin Approval Engine</span>
      </div>

      <!-- Right Actions -->
      <div class="flex items-center gap-3">
        <button onclick="UI.toggleThemeDirect()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
          <span class="dark:hidden">${window.Helpers.icon("moon", "w-4.5 h-4.5")}</span>
          <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-4.5 h-4.5")}</span>
        </button>
        ${window.Components.button({ variant: "outline", size: "sm", label: "Back to Home", onclick: "UI.navigateTo('landing')" })}
      </div>
    </nav>
  `;

  // Get queues from state
  const dataList = window.UI.state.approvalQueues[activeTab] || [];
  
  // Apply Search Query & Status Filter
  const filteredList = dataList.filter(item => {
    const matchesSearch = searchQuery === "" || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesStatus = statusFilter === "" || 
      item.status.toLowerCase() === statusFilter.toLowerCase();
      
    return matchesSearch && matchesStatus;
  });

  // Calculate counts for badges
  const getTabCount = (tabId) => {
    return (window.UI.state.approvalQueues[tabId] || []).length;
  };

  const getTabBadge = (tabId, label) => {
    const isActive = activeTab === tabId;
    const activeStyle = isActive 
      ? "border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/10 font-bold" 
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setApprovalTab('${tabId}')" class="px-4 py-2 text-xs border-b-2 transition-all flex items-center gap-2 ${activeStyle}">
        <span>${label}</span>
        <span class="px-1.5 py-0.5 text-[9px] rounded bg-slate-100 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800/50 text-slate-400 font-semibold">${getTabCount(tabId)}</span>
      </button>
    `;
  };

  // Compile bulk actions bar if selectedIds contains items
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Application(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Approve", icon: "check-circle", onclick: `UI.handleBulkAction('approve', '${activeTab}')` })}
        ${window.Components.button({ variant: "danger", size: "xs", label: "Bulk Reject", icon: "x-circle", onclick: `UI.handleBulkAction('reject', '${activeTab}')` })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Suspend", icon: "slash", onclick: `UI.handleBulkAction('suspend', '${activeTab}')` })}
      </div>
    </div>
  ` : "";

  // Compile Queues Grid
  const statusStyles = {
    Approved: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    Rejected: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    Suspended: "bg-amber-600/10 text-amber-700 dark:text-amber-500 border-amber-600/20",
    Inactive: "bg-slate-400/10 text-slate-500 border-slate-400/20"
  };

  const tableBody = filteredList.length > 0 ? filteredList.map(item => {
    const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
    const style = statusStyles[item.status] || "bg-slate-100 text-slate-500";
    return `
      <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
        <td class="p-3 align-middle">
          <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleBulkSelect('${item.appNumber}')" ${isChecked}>
        </td>
        <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
        <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.email}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.mobile}</td>
        <td class="p-3 text-xs text-slate-400 dark:text-slate-500">${item.date}</td>
        <td class="p-3 align-middle">
          <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${style}">${item.status}</span>
        </td>
        <td class="p-3 align-middle text-right">
          <div class="relative inline-block text-left group">
            <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
              ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
            </button>
            <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
              <button onclick="UI.viewApprovalDetails('${item.appNumber}', '${activeTab}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("eye", "w-3.5 h-3.5")} View Details
              </button>
              ${item.status !== "Approved" ? `
                <button onclick="UI.triggerApprovalAction('approve', '${item.appNumber}', '${activeTab}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("check-circle", "w-3.5 h-3.5")} Approve Request
                </button>
              ` : ""}
              ${item.status !== "Rejected" ? `
                <button onclick="UI.triggerApprovalAction('reject', '${item.appNumber}', '${activeTab}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("x-circle", "w-3.5 h-3.5")} Reject Request
                </button>
              ` : ""}
              ${item.status !== "Suspended" ? `
                <button onclick="UI.triggerApprovalAction('suspend', '${item.appNumber}', '${activeTab}')" class="w-full px-4 py-1.5 text-xs text-amber-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("slash", "w-3.5 h-3.5")} Suspend Account
                </button>
              ` : ""}
              ${item.status === "Suspended" || item.status === "Inactive" ? `
                <button onclick="UI.triggerApprovalAction('activate', '${item.appNumber}', '${activeTab}')" class="w-full px-4 py-1.5 text-xs text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("play-circle", "w-3.5 h-3.5")} Activate Account
                </button>
              ` : ""}
              <button onclick="UI.triggerApprovalAction('request-info', '${item.appNumber}', '${activeTab}')" class="w-full px-4 py-1.5 text-xs text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("help-circle", "w-3.5 h-3.5")} Request Info
              </button>
              <button onclick="UI.downloadApprovalDocuments('${item.appNumber}', '${activeTab}')" class="w-full px-4 py-1.5 text-xs text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 mt-1">
                ${window.Helpers.icon("download", "w-3.5 h-3.5")} Download Files
              </button>
            </div>
          </div>
        </td>
      </tr>
    `;
  }).join("") : `
    <tr>
      <td colspan="8" class="p-8 text-center text-xs text-slate-400">
        <div class="flex flex-col items-center justify-center gap-2">
          ${window.Helpers.icon("search", "w-6 h-6 text-slate-300")}
          <span>No matching application records found in this queue.</span>
        </div>
      </td>
    </tr>
  `;

  const isAllChecked = filteredList.length > 0 && filteredList.every(i => selectedIds.includes(i.appNumber)) ? "checked" : "";

  const contentHtml = `
    <section class="py-12 px-6 max-w-6xl w-full mx-auto flex flex-col gap-6">
      
      <!-- Top Title Bar -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex flex-col gap-1 text-left">
          <span class="text-xs font-bold text-indigo-600 uppercase tracking-widest">Administrative Control</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-display">Admissions & Franchise Onboarding</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Review pending portfolios, zoning safeguarded documents, and referrers network credentials.</p>
        </div>
      </div>

      <!-- Tab Selectors Row -->
      <div class="border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-1">
        ${getTabBadge("students", "Student Admissions")}
        ${getTabBadge("franchises", "Franchise Expansion")}
        ${getTabBadge("partners", "Channel Partners")}
        ${getTabBadge("investors", "Capital Investors")}
      </div>

      <!-- Filters & Actions Header Panel -->
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-left">
        <!-- Search bar -->
        <div class="sm:col-span-8">
          ${window.Components.textInput({ 
            id: "approval-search-input", 
            placeholder: "Search by number, name or registered email...", 
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleApprovalSearch(this.value)"
          })}
        </div>
        <!-- Status filter -->
        <div class="sm:col-span-4">
          ${window.Components.select({
            id: "approval-status-select",
            options: [
              { value: "", label: "All Review Statuses" },
              { value: "Pending", label: "Pending Approval" },
              { value: "Approved", label: "Approved" },
              { value: "Rejected", label: "Rejected" },
              { value: "Suspended", label: "Suspended" }
            ],
            value: statusFilter,
            onchange: "UI.handleApprovalStatusFilter(this.value)"
          })}
        </div>
      </div>

      <!-- Bulk Actions Panel -->
      ${bulkBarHtml}

      <!-- Grid Table Container -->
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3 w-10">
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleBulkSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Ref ID</th>
                <th class="p-3">Name</th>
                <th class="p-3">Email</th>
                <th class="p-3">Mobile</th>
                <th class="p-3">Submitted Date</th>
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

    </section>

    <!-- Details Modal Wrapper Mount -->
    <div id="details-modal-mount"></div>
    <div id="confirm-modal-mount"></div>
  `;

  const footerHtml = `
    <footer class="py-6 px-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 select-none text-center text-xs text-slate-400">
      <div class="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>&copy; 2026 Learnova Franchise Hub. Control Workspace.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="javascript:UI.navigateTo('sandbox')" class="hover:text-blue-500 transition-colors">Playground Console</a>
        </div>
      </div>
    </footer>
  `;

  return {
    navbarHtml,
    contentHtml,
    footerHtml
  };
};

// 2. Application Detail Modal & Timeline Compiler
window.Pages.renderApplicationDetailsModal = function({ app, type, logs, activeTab }) {
  // Enumerate field cards depending on category type
  let detailsHtml = "";

  if (type === "students") {
    detailsHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div><span class="text-slate-400">Birth Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.dob || "N/A"}</span></div>
        <div><span class="text-slate-400">Gender:</span> <span class="font-bold text-slate-800 dark:text-slate-200 uppercase">${app.gender || "N/A"}</span></div>
        <div><span class="text-slate-400">Selected Course:</span> <span class="font-bold text-blue-600 dark:text-blue-400">${app.course || "VR STEM Science Lab"}</span></div>
        <div><span class="text-slate-400">Batch Schedule:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.batch || "Weekday Evening"}</span></div>
        <div><span class="text-slate-400">Learning Mode:</span> <span class="font-bold text-slate-800 dark:text-slate-200 uppercase">${app.mode || "Online"}</span></div>
        <div><span class="text-slate-400">Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.address || "N/A"}, ${app.city || ""}, ${app.state || ""} - ${app.pincode || ""}</span></div>
      </div>
    `;
  } else if (type === "franchises") {
    detailsHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div><span class="text-slate-400">Company Entity:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.company || "Individual"}</span></div>
        <div><span class="text-slate-400">Business Experience:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.exp || "None"}</span></div>
        <div><span class="text-slate-400">Preferred Model:</span> <span class="font-bold text-blue-600 dark:text-blue-400">${app.model || "FOFO"}</span></div>
        <div><span class="text-slate-400">Capital Tier:</span> <span class="font-bold text-emerald-600 dark:text-emerald-400">${app.invest || "5-8L"}</span></div>
        <div><span class="text-slate-400">Proposed Centers:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.count || "1 center"}</span></div>
        <div><span class="text-slate-400">Target Region:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.targetCity || "N/A"}, ${app.targetState || ""}</span></div>
        <div class="sm:col-span-2"><span class="text-slate-400">Corporate Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.address || "N/A"}, ${app.city || ""}, ${app.state || ""} - ${app.pincode || ""}</span></div>
      </div>
    `;
  } else if (type === "partners") {
    detailsHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div><span class="text-slate-400">Birth Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.dob || "N/A"}</span></div>
        <div><span class="text-slate-400">Corporate Entity:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.company || "Independent"}</span></div>
        <div><span class="text-slate-400">Current Occupation:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.occupation || "N/A"}</span></div>
        <div><span class="text-slate-400">Experience:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.exp || "N/A"}</span></div>
        <div><span class="text-slate-400">Working Territory:</span> <span class="font-bold text-blue-600 dark:text-blue-400">${app.region || "N/A"}</span></div>
        <div><span class="text-slate-400">Referral Scale:</span> <span class="font-bold text-slate-800 dark:text-slate-200 uppercase">${app.refExp || "Moderate"}</span></div>
        <div><span class="text-slate-400">Sales Scale:</span> <span class="font-bold text-slate-800 dark:text-slate-200 uppercase">${app.sales || "Intermediate"}</span></div>
        <div><span class="text-slate-400">Network Size:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.network || "Under 100"}</span></div>
        <div class="sm:col-span-2"><span class="text-slate-400">Registered Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.address || "N/A"}, ${app.city || ""}, ${app.state || ""} - ${app.pincode || ""}</span></div>
        <div class="sm:col-span-2 mt-1"><span class="text-slate-400">Onboarding Strategy:</span> <p class="text-[11px] text-slate-600 dark:text-slate-400 italic mt-1 leading-normal">${app.why || "Not stated."}</p></div>
      </div>
    `;
  } else if (type === "investors") {
    detailsHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div><span class="text-slate-400">Birth Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.dob || "N/A"}</span></div>
        <div><span class="text-slate-400">Occupation:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.occupation || "Capitalist"}</span></div>
        <div><span class="text-slate-400">Capital Commitment:</span> <span class="font-bold text-emerald-600 dark:text-emerald-400">${app.amount || "10-25L"}</span></div>
        <div><span class="text-slate-400">Investor Model:</span> <span class="font-bold text-blue-600 dark:text-blue-400">${app.type || "Individual"}</span></div>
        <div><span class="text-slate-400">Investment Model:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.model || "N/A"}</span></div>
        <div><span class="text-slate-400">Investment Purpose:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.purpose || "N/A"}</span></div>
        <div><span class="text-slate-400">PAN Card ID:</span> <span class="font-bold font-mono text-slate-800 dark:text-slate-200">${app.pan || "N/A"}</span></div>
        <div><span class="text-slate-400">Aadhaar ID:</span> <span class="font-bold font-mono text-slate-800 dark:text-slate-200">${app.aadhaar || "N/A"}</span></div>
        <div class="sm:col-span-2"><span class="text-slate-400">Billing Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${app.address || "N/A"}, ${app.city || ""}, ${app.state || ""} - ${app.pincode || ""}</span></div>
      </div>
    `;
  }

  // Compile Documents list
  const docFiles = {
    students: ["Passport Photo", "Government ID"],
    franchises: ["Passport Photo", "Government ID", "Business Proof", "Address Proof", "Investment Proof"],
    partners: ["Passport Photo", "Government ID", "Resume"],
    investors: ["Passport Photo", "PAN Card", "Aadhaar Card", "Bank Proof", "Investment Proof"]
  };

  const filesHtml = (docFiles[type] || []).map(docName => `
    <div class="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
      <div class="flex items-center gap-2">
        <div class="text-slate-400">${window.Helpers.icon("file-text", "w-4 h-4")}</div>
        <span class="text-xs font-semibold text-slate-700 dark:text-slate-300">${docName}</span>
      </div>
      <button onclick="UI.showToast('${docName} download requested.', 'success')" class="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 text-blue-500 rounded-lg">
        ${window.Helpers.icon("download", "w-3.5 h-3.5")}
      </button>
    </div>
  `).join("");

  // Compile visual onboarding timeline
  const isSubmitted = true;
  const isUnderReview = true;
  const isApproved = app.status === "Approved";
  const isRejected = app.status === "Rejected";
  const isSuspended = app.status === "Suspended";

  const getTimelineStep = (label, active, status) => {
    let icon = "circle";
    let style = "text-slate-300 dark:text-slate-700 border-slate-200 dark:border-slate-800";
    if (active) {
      icon = status === "rejected" ? "x-circle" : (status === "suspended" ? "alert-circle" : "check-circle");
      style = status === "rejected" ? "text-red-500 border-red-500/20 bg-red-50 dark:bg-red-950/10" : (status === "suspended" ? "text-amber-500 border-amber-500/20 bg-amber-50 dark:bg-amber-950/10" : "text-emerald-500 border-emerald-500/20 bg-emerald-50 dark:bg-emerald-950/10");
    }
    return `
      <div class="flex flex-col items-center gap-1.5 flex-1 relative">
        <div class="w-8 h-8 rounded-full border flex items-center justify-center text-sm z-10 ${style}">
          ${window.Helpers.icon(icon, "w-4 h-4")}
        </div>
        <span class="text-[10px] font-bold ${active ? "text-slate-700 dark:text-slate-300" : "text-slate-400"}">${label}</span>
      </div>
    `;
  };

  const timelineHtml = `
    <div class="flex justify-between items-center relative w-full py-4 border border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/10 p-3 rounded-2xl">
      <!-- connector line -->
      <div class="absolute top-[30px] left-[15%] right-[15%] h-[2px] bg-slate-200 dark:bg-slate-800 z-0"></div>
      
      ${getTimelineStep("Submitted", isSubmitted, "approved")}
      ${getTimelineStep("Under Review", isUnderReview, "approved")}
      ${isRejected ? getTimelineStep("Rejected", true, "rejected") : (isSuspended ? getTimelineStep("Suspended", true, "suspended") : getTimelineStep("Approved", isApproved, "approved"))}
    </div>
  `;

  // Compile Logs List
  const logsHtml = logs && logs.length > 0 ? logs.map(log => `
    <tr class="border-b border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
      <td class="p-2 text-slate-400">${log.date}</td>
      <td class="p-2 font-bold text-slate-700 dark:text-slate-300 uppercase">${log.action}</td>
      <td class="p-2">${log.admin}</td>
      <td class="p-2 italic">${log.remarks}</td>
    </tr>
  `).join("") : `
    <tr><td colspan="4" class="p-4 text-center text-xs text-slate-400">No activity logged yet.</td></tr>
  `;

  return `
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex items-center justify-center p-4 select-none animate-fadeIn" onclick="UI.dismissApprovalDetailsModal()">
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-6 text-left" onclick="event.stopPropagation()">
        
        <!-- Modal Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Ref: ${app.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusStyles[app.status]}">${app.status}</span>
          </div>
          <button onclick="UI.dismissApprovalDetailsModal()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Section A: Primary Profile -->
        <div class="flex flex-col sm:flex-row justify-between gap-4">
          <div class="flex flex-col leading-tight">
            <h2 class="text-xl font-extrabold text-slate-800 dark:text-slate-100 font-display">${app.name}</h2>
            <span class="text-xs text-slate-400 mt-1">${app.email} &bull; ${app.mobile}</span>
          </div>
          <div class="text-[10px] text-slate-400 font-semibold tracking-wider self-start sm:self-center">Submitted: ${app.date}</div>
        </div>

        <!-- Section B: Onboarding Progress Timeline -->
        <div class="flex flex-col gap-2">
          <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Workflow Timeline</span>
          ${timelineHtml}
        </div>

        <!-- Section C: Application Fields Details Grid -->
        <div class="flex flex-col gap-2">
          <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Registration Profile</span>
          <div class="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/20 dark:bg-slate-900/10">
            ${detailsHtml}
          </div>
        </div>

        <!-- Section D: Documents and Activity Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <!-- Document download list -->
          <div class="flex flex-col gap-2">
            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Uploaded Files (${docFiles[type].length})</span>
            <div class="flex flex-col gap-2 max-h-40 overflow-y-auto">
              ${filesHtml}
            </div>
          </div>
          <!-- History Log -->
          <div class="flex flex-col gap-2">
            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Activity Audit Logs</span>
            <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden max-h-40 overflow-y-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/50 text-[9px] font-bold text-slate-400 uppercase">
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
        </div>

        <!-- Action footer bar -->
        <div class="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800 pt-5">
          ${app.status !== "Approved" ? window.Components.button({ variant: "primary", size: "sm", label: "Approve Request", icon: "check", onclick: `UI.triggerApprovalAction('approve', '${app.appNumber}', '${activeTab}')` }) : ""}
          ${app.status !== "Rejected" ? window.Components.button({ variant: "danger", size: "sm", label: "Reject Application", icon: "x", onclick: `UI.triggerApprovalAction('reject', '${app.appNumber}', '${activeTab}')` }) : ""}
          ${app.status !== "Suspended" ? window.Components.button({ variant: "outline", size: "sm", label: "Suspend Account", icon: "slash", onclick: `UI.triggerApprovalAction('suspend', '${app.appNumber}', '${activeTab}')` }) : ""}
          ${app.status === "Suspended" || app.status === "Inactive" ? window.Components.button({ variant: "primary", size: "sm", label: "Activate Account", icon: "play", onclick: `UI.triggerApprovalAction('activate', '${app.appNumber}', '${activeTab}')` }) : ""}
        </div>

      </div>
    </div>
  `;
};
