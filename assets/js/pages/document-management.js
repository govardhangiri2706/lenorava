/*
  =========================================
  LEARNOVA FRANCHISE HUB - DOCUMENT MANAGEMENT
  =========================================
  DMS workspace for document registries, version histories, verifications workflow, and categories settings.
*/

window.Pages = window.Pages || {};

window.Pages.documentManagement = function({
  searchQuery = "",
  catFilter = "",
  typeFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "uploadDate",
  sortOrder = "desc",
  activeTab = "repository", // repository, analytics
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.documentList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.relatedEntityName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat = catFilter === "" || item.category.toLowerCase() === catFilter.toLowerCase();
    const matchesType = typeFilter === "" || item.fileType.toLowerCase() === typeFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesCat && matchesType && matchesStatus;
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
  const uploadedToday = rawList.filter(f => f.uploadDate === "2026-06-27").length;
  const pendingVerification = rawList.filter(f => f.status === "Pending").length;
  const verified = rawList.filter(f => f.status === "Verified").length;
  const expired = rawList.filter(f => f.status === "Rejected").length; // Rejected or Expired mock
  const storageUsed = "1.2 GB / 10 GB";

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total Documents", value: total.toString(), growth: "+8.4%", icon: "file-text", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Verification", value: pendingVerification.toString(), growth: `${pendingVerification} Pending`, icon: "clock", positive: pendingVerification === 0 })}
      ${window.Components.kpiCard({ title: "Verified Documents", value: verified.toString(), growth: "+92%", icon: "check-circle", positive: true })}
      ${window.Components.kpiCard({ title: "Mock Storage Used", value: storageUsed, growth: "12% Limit", icon: "database", positive: true })}
      ${window.Components.kpiCard({ title: "Uploaded Today", value: uploadedToday.toString(), growth: "+2 additions", icon: "upload-cloud", positive: true })}
      ${window.Components.kpiCard({ title: "Rejected / Expired", value: expired.toString(), growth: "Review required", icon: "alert-triangle", positive: expired === 0 })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Document(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Verify", icon: "check", onclick: "UI.handleDocBulkAction('verify')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Reject", icon: "slash", onclick: "UI.handleDocBulkAction('reject')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Move Category", icon: "folder", onclick: "UI.handleDocBulkAction('move')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Delete", icon: "trash-2", onclick: "UI.handleDocBulkAction('delete')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Download", icon: "download", onclick: "UI.handleDocBulkAction('download')" })}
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
      <button onclick="UI.setDocActiveTab('${tabId}')" class="px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${activeStyle}">
        ${window.Helpers.icon(icon, "w-4 h-4")} ${label}
      </button>
    `;
  };

  const tabsHtml = `
    <div class="flex gap-2 mb-4">
      ${getTabBtn("repository", "DMS Repository", "folder")}
      ${getTabBtn("analytics", "Storage Analytics", "bar-chart-2")}
    </div>
  `;

  // Status mapping styles
  const statusStyles = {
    Pending: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    "Under Review": "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Verified: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    Rejected: "bg-red-500/10 text-red-600 border-red-500/20"
  };

  // Switch Workspace content HTML
  let workspaceContentHtml = "";

  if (activeTab === "repository") {
    const tableBody = filteredList.length > 0 ? filteredList.map(item => {
      const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
      return `
        <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
          <td class="p-3 align-middle">
            <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleDocSelect('${item.appNumber}')" ${isChecked}>
          </td>
          <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
          <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400 font-semibold">${item.category}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.relatedEntityName}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.uploadedBy}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.uploadDate}</td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
          </td>
          <td class="p-3 text-xs text-slate-400 font-bold uppercase">${item.fileType}</td>
          <td class="p-3 align-middle text-right">
            <div class="relative inline-block text-left group">
              <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
              </button>
              <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
                <button onclick="UI.viewDocProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("eye", "w-3.5 h-3.5")} Preview details
                </button>
                <button onclick="UI.triggerDocAction('download', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("download", "w-3.5 h-3.5")} Download Document
                </button>
                <button onclick="UI.triggerDocAction('replace', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("refresh-cw", "w-3.5 h-3.5")} Replace Document
                </button>
                <button onclick="UI.triggerDocAction('move', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("folder", "w-3.5 h-3.5")} Move Category
                </button>
                <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                ${item.status !== "Verified" ? `
                  <button onclick="UI.triggerDocAction('verify', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 font-semibold">
                    ${window.Helpers.icon("check", "w-3.5 h-3.5")} Verify Document
                  </button>
                  <button onclick="UI.triggerDocAction('reject', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                    ${window.Helpers.icon("x", "w-3.5 h-3.5")} Reject Document
                  </button>
                ` : ""}
                <button onclick="UI.triggerDocAction('delete', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("trash-2", "w-3.5 h-3.5")} Delete Document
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
            <span>No documents matching categories/filters found.</span>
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
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleDocSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Doc ID</th>
                <th class="p-3">Document Name</th>
                <th class="p-3">Category</th>
                <th class="p-3">Linked Entity</th>
                <th class="p-3">Uploaded By</th>
                <th class="p-3">Upload Date</th>
                <th class="p-3">Status</th>
                <th class="p-3">Format</th>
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
      title: "Document Categories Storage MB",
      height: 120
    });

    const chartFormats = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly Storage Growth Trend",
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
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Centralized DMS Repository</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Document Management System</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400"> केन्द्रीय DMS workspace where all agreements, student proofs, investor bonds, and invoices attachments are managed.</p>
        </div>
        <div>
          ${window.Components.button({ variant: "primary", size: "sm", label: "Upload Document", icon: "upload", onclick: "UI.triggerUploadDoc()" })}
        </div>
      </div>

      <!-- KPI stats summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-4">
          ${window.Components.textInput({
            id: "doc-search-input",
            placeholder: "Search by document ID, name or linked entity...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleDocSearch(this.value)"
          })}
        </div>
        <!-- Category Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "doc-cat-select",
            options: [
              { value: "", label: "All DMS Categories" },
              { value: "Agreements", label: "Agreements Contract" },
              { value: "Identity Proof", label: "Identity Proof KYC" },
              { value: "Certificates", label: "Training Certificates" },
              { value: "Invoices", label: "Billing Invoices" },
              { value: "Business Card", label: "Business Card" }
            ],
            value: catFilter,
            onchange: "UI.handleDocCatFilter(this.value)"
          })}
        </div>
        <!-- File Format Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "doc-type-select",
            options: [
              { value: "", label: "All Formats" },
              { value: "PDF", label: "PDF Format" },
              { value: "JPG", label: "JPG Image" },
              { value: "PNG", label: "PNG Image" },
              { value: "ZIP", label: "ZIP Archive" }
            ],
            value: typeFilter,
            onchange: "UI.handleDocTypeFilter(this.value)"
          })}
        </div>
        <!-- Verification Status Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "doc-status-select",
            options: [
              { value: "", label: "All Verifications" },
              { value: "Pending", label: "Pending Verification" },
              { value: "Under Review", label: "Under Review" },
              { value: "Verified", label: "Verified" },
              { value: "Rejected", label: "Rejected" }
            ],
            value: statusFilter,
            onchange: "UI.handleDocStatusFilter(this.value)"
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
      <div id="doc-profile-mount"></div>
      <div id="doc-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Side Drawer Overlay Compiler
window.Pages.renderDocProfileDrawer = function({ document, logs, activeTab = "info" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setDocProfileTab('${document.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "info") {
    // Info Tab: Details, Linked entity, Verification timeline
    const stages = ["Pending", "Under Review", "Verified"];
    const currentIdx = stages.indexOf(document.status);

    const timelineNodesHtml = stages.map((stg, idx) => {
      const isPast = idx <= currentIdx;
      const isRejected = document.status === "Rejected" && stg === "Verified";
      
      let nodeStyle = "text-slate-300 dark:text-slate-700 border-slate-200 dark:border-slate-800";
      if (isPast) {
        nodeStyle = "text-blue-500 border-blue-500/20 bg-blue-50 dark:bg-blue-950/10";
      }
      if (isRejected) {
        nodeStyle = "text-red-500 border-red-500/20 bg-red-50 dark:bg-red-950/10";
      }

      return `
        <div class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold z-10 ${nodeStyle}">
            ${idx + 1}
          </div>
          <div class="flex flex-col">
            <span class="text-xs font-bold ${isPast ? "text-slate-700 dark:text-slate-200" : "text-slate-400"}">${isRejected ? "Rejected" : stg}</span>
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
            <div><span class="text-slate-400">Doc Category:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${document.category}</span></div>
            <div><span class="text-slate-400">File Format:</span> <span class="font-bold text-slate-800 dark:text-slate-200 uppercase">${document.fileType}</span></div>
            <div><span class="text-slate-400">Linked Entity:</span> <span class="font-bold text-blue-600 dark:text-blue-400">${document.relatedEntityName}</span></div>
            <div><span class="text-slate-400">Uploaded By:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${document.uploadedBy}</span></div>
            <div><span class="text-slate-400">Upload Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${document.uploadDate}</span></div>
          </div>
        </div>
        <div class="flex flex-col gap-4">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Verification Timeline</span>
          <div class="flex flex-col gap-3.5 relative">
            <div class="absolute top-3 bottom-3 left-3 w-[2px] bg-slate-200 dark:bg-slate-800 z-0"></div>
            ${timelineNodesHtml}
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "versions") {
    // Versions History Tab: list of V1, V2, V3 etc.
    const versions = document.versionHistory || [
      { ver: "V1", date: document.uploadDate, author: document.uploadedBy, notes: "Initial document upload and registration." }
    ];

    const versionsHtml = versions.map(v => `
      <div class="flex flex-col gap-1 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-xs mb-2">
        <div class="flex justify-between items-center text-[10px] text-slate-400">
          <span class="font-bold text-blue-600 uppercase">${v.ver} Version</span>
          <span>${v.date} &bull; ${v.author}</span>
        </div>
        <p class="text-slate-600 dark:text-slate-300 italic">Notes: "${v.notes}"</p>
      </div>
    `).join("");

    tabContentHtml = `
      <div class="flex flex-col gap-4 text-left animate-fadeIn">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Version log changes</span>
        <div class="flex flex-col gap-1 max-h-48 overflow-y-auto pr-1">
          ${versionsHtml}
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

  return `
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissDocProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-2xl h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">DMS Reference: ${document.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusStyles[document.status] || ""}">${document.status}</span>
          </div>
          <button onclick="UI.dismissDocProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Split Grid (Preview canvas + Info blocks) -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 my-4 flex-grow overflow-y-auto">
          <!-- Left Preview Placeholder -->
          <div class="md:col-span-5 bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex flex-col items-center justify-center gap-3 p-4 h-64 md:h-full">
            <div class="text-slate-400">${window.Helpers.icon("file-text", "w-16 h-16")}</div>
            <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${document.name}</span>
            <span class="text-[9px] text-slate-400 font-mono">Format: ${document.fileType}</span>
            ${window.Components.button({ variant: "outline", size: "xs", label: "Open Sandbox Preview", onclick: `UI.showToast('Previewing details document: ${document.name}', 'success')` })}
          </div>

          <!-- Right Tab info -->
          <div class="md:col-span-7 flex flex-col gap-4">
            <!-- Navigation Tabs -->
            <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2">
              ${getTabBtn("info", "Document Info")}
              ${getTabBtn("versions", "Version History")}
            </div>
            <div class="py-2 flex-grow overflow-y-auto">
              ${tabContentHtml}
            </div>
          </div>
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">DMS Activity Logs</span>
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
          ${document.status !== "Verified" ? window.Components.button({ variant: "primary", size: "sm", label: "Verify Document", icon: "check", onclick: `UI.triggerDocAction('verify', '${document.appNumber}')` }) : ""}
          ${document.status !== "Rejected" ? window.Components.button({ variant: "outline", size: "sm", label: "Reject", icon: "x", onclick: `UI.triggerDocAction('reject', '${document.appNumber}')` }) : ""}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Replace File", icon: "refresh-cw", onclick: `UI.triggerDocAction('replace', '${document.appNumber}')` })}
        </div>

      </div>
    </div>
  `;
};
