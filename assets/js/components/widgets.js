/*
  =========================================
  LEARNOVA FRANCHISE HUB - WIDGETS
  =========================================
  Premium reusable interface panels: KPI widgets, data tables, breadcrumbs,
  pagination, tabs, modal dialog drawers, and SVG chart templates.
*/

window.Components = window.Components || {};

// 1. Reusable Card & Stat Card
window.Components.card = function({ title = "", headerActions = "", body = "", footer = "", classes = "" }) {
  const headerHtml = title || headerActions
    ? `<div class="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center"><h3 class="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">${title}</h3><div>${headerActions}</div></div>`
    : "";
  
  const footerHtml = footer 
    ? `<div class="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/10 flex justify-end">${footer}</div>`
    : "";

  return `
    <div class="glass-card flex flex-col overflow-hidden ${classes}">
      ${headerHtml}
      <div class="p-5 flex-grow">${body}</div>
      ${footerHtml}
    </div>
  `;
};

window.Components.kpiCard = function({ title = "", value = "", growth = "", icon = "briefcase", positive = true }) {
  const trendColor = positive ? "text-emerald-500" : "text-red-500";
  const trendIcon = positive ? "trending-up" : "trending-down";
  const trendArrow = positive ? "▲" : "▼";

  return `
    <div class="glass-card p-5 relative overflow-hidden flex flex-col justify-between h-32 group">
      <!-- Top row: Labels & Icon -->
      <div class="flex justify-between items-start">
        <span class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">${title}</span>
        <div class="w-9 h-9 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-inner">
          ${window.Helpers.icon(icon, "w-4.5 h-4.5")}
        </div>
      </div>
      
      <!-- Bottom row: Stats -->
      <div class="flex items-baseline justify-between mt-2">
        <div class="flex flex-col">
          <span class="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">${value}</span>
          <div class="flex items-center gap-1 mt-0.5">
            <span class="text-xs font-semibold ${trendColor}">${trendArrow} ${growth}</span>
            <span class="text-[10px] text-slate-400 dark:text-slate-500">vs last month</span>
          </div>
        </div>
        <div class="opacity-10 group-hover:opacity-20 transition-opacity absolute right-4 bottom-2 text-blue-500 pointer-events-none">
          ${window.Helpers.icon(trendIcon, "w-16 h-16")}
        </div>
      </div>
      
      <!-- Sparkline Gradient Accent Line -->
      <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500/30 to-purple-500/30"></div>
    </div>
  `;
};

// 2. Breadcrumbs
window.Components.breadcrumb = function(paths = []) {
  const itemsHtml = paths.map((p, idx) => {
    const isLast = idx === paths.length - 1;
    const itemClass = isLast 
      ? "text-slate-800 dark:text-slate-200 font-medium" 
      : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300";
    
    const divider = !isLast 
      ? `<li class="text-slate-300 dark:text-slate-700">${window.Helpers.icon("chevron-right", "w-3 h-3")}</li>`
      : "";

    const url = p.view ? `javascript:UI.navigateTo('${p.view}')` : "javascript:void(0)";

    return `
      <li class="inline-flex items-center gap-1.5">
        <a href="${url}" class="text-xs transition-colors flex items-center gap-1 ${itemClass}">
          ${p.icon ? window.Helpers.icon(p.icon, "w-3.5 h-3.5") : ""}
          <span>${p.label}</span>
        </a>
      </li>
      ${divider}
    `;
  }).join("");

  return `
    <nav class="flex" aria-label="Breadcrumb">
      <ol class="inline-flex items-center space-x-1 md:space-x-2">
        ${itemsHtml}
      </ol>
    </nav>
  `;
};

// 3. Tab Navigator
window.Components.tabs = function({ tabs = [], activeTab = "", onchange = "" }) {
  const listHtml = tabs.map(tab => {
    const isActive = tab.id === activeTab;
    const activeClass = isActive 
      ? "border-blue-600 text-blue-600 dark:text-blue-400 font-semibold" 
      : "border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700";

    const clickAttr = onchange ? `onclick="${onchange}('${tab.id}')"` : "";

    return `
      <button ${clickAttr} class="whitespace-nowrap pb-3 px-1 border-b-2 text-sm transition-all focus:outline-none ${activeClass}">
        ${tab.icon ? window.Helpers.icon(tab.icon, "w-4 h-4 inline mr-1.5") : ""}
        <span>${tab.label}</span>
      </button>
    `;
  }).join("");

  return `
    <div class="border-b border-slate-200 dark:border-slate-800">
      <nav class="flex gap-6 overflow-x-auto scrollbar-none" aria-label="Tabs">
        ${listHtml}
      </nav>
    </div>
  `;
};

// 4. Accordion Panel
window.Components.accordion = function({ items = [], idPrefix = "acc" }) {
  const itemsHtml = items.map((item, idx) => {
    return `
      <div class="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden glass-card">
        <button class="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold text-slate-700 dark:text-slate-200 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors focus:outline-none" onclick="UI.toggleAccordion(event, '${idPrefix}-${idx}')">
          <span>${item.title}</span>
          ${window.Helpers.icon("chevron-down", "w-4 h-4 text-slate-400 transition-transform duration-300 rotate-180")}
        </button>
        <div id="content-${idPrefix}-${idx}" class="hidden border-t border-slate-100 dark:border-slate-800 px-5 py-4 text-xs text-slate-500 dark:text-slate-400 bg-white/20 dark:bg-slate-900/10 leading-relaxed">
          ${item.content}
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="flex flex-col gap-3">
      ${itemsHtml}
    </div>
  `;
};

// 5. Reusable Data Table Component
window.Components.table = function({ columns = [], rows = [], actions = [], currentPage = 1, totalPages = 1, totalItems = 0, onPageChange = "", filterOptions = [], activeFilter = "" }) {
  // Table Headers with Sorting Placeholders
  const headersHtml = columns.map(col => {
    return `
      <th class="px-5 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-left bg-slate-50/70 dark:bg-slate-900/50">
        <div class="flex items-center gap-1.5">
          <span>${col.label}</span>
          ${col.sortable ? `<button class="text-slate-300 dark:text-slate-600 hover:text-slate-500">${window.Helpers.icon("arrow-up-down", "w-3 h-3")}</button>` : ""}
        </div>
      </th>
    `;
  }).join("");

  // Table Data Rows
  let tbodyHtml = "";
  if (rows.length === 0) {
    tbodyHtml = `
      <tr>
        <td colspan="${columns.length + (actions.length > 0 ? 1 : 0)}" class="px-5 py-12 text-center text-slate-400 dark:text-slate-500">
          <div class="flex flex-col items-center gap-2 justify-center">
            ${window.Helpers.icon("alert-circle", "w-8 h-8 text-slate-300 dark:text-slate-600")}
            <div class="text-xs font-bold">No records matched filter guidelines.</div>
          </div>
        </td>
      </tr>
    `;
  } else {
    tbodyHtml = rows.map(row => {
      const cellsHtml = columns.map(col => {
        let val = row[col.key] || "";
        
        // Apply badge formats if key is status
        if (col.key === "status") {
          const badgeStyles = {
            paid: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
            pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
            overdue: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
            active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
            suspended: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
          };
          const style = badgeStyles[val.toLowerCase()] || "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200/50";
          val = `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${style} uppercase tracking-wide">${val}</span>`;
        }

        return `<td class="px-5 py-3.5 text-xs text-slate-700 dark:text-slate-300 align-middle">${val}</td>`;
      }).join("");

      // Row Actions Buttons
      let actionsHtml = "";
      if (actions.length > 0) {
        const btnsHtml = actions.map(act => {
          return `
            <button onclick="${act.onclick}('${row.id}')" class="text-slate-400 hover:text-blue-500 transition-colors" title="${act.label}">
              ${window.Helpers.icon(act.icon, "w-4 h-4")}
            </button>
          `;
        }).join("");
        actionsHtml = `<td class="px-5 py-3.5 text-xs align-middle text-right"><div class="flex items-center justify-end gap-2.5">${btnsHtml}</div></td>`;
      }

      return `
        <tr class="border-b border-slate-100 dark:border-slate-800/40 hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
          ${cellsHtml}
          ${actionsHtml}
        </tr>
      `;
    }).join("");
  }

  // Build Pagination bar
  const paginatorHtml = window.Components.pagination({
    currentPage,
    totalPages,
    totalItems,
    onPageChange
  });

  return `
    <div class="flex flex-col gap-4">
      <!-- Table content board -->
      <div class="w-full overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
        <table class="w-full border-collapse text-left">
          <thead>
            <tr class="border-b border-slate-200 dark:border-slate-800">
              ${headersHtml}
              ${actions.length > 0 ? `<th class="px-5 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right bg-slate-50/70 dark:bg-slate-900/50">Actions</th>` : ""}
            </tr>
          </thead>
          <tbody>
            ${tbodyHtml}
          </tbody>
        </table>
      </div>
      
      <!-- Paginator Footer -->
      ${paginatorHtml}
    </div>
  `;
};

window.Components.pagination = function({ currentPage = 1, totalPages = 1, totalItems = 0, onPageChange = "" }) {
  if (totalItems === 0) return "";
  
  const startEntry = (currentPage - 1) * 5 + 1;
  const endEntry = Math.min(currentPage * 5, totalItems);

  const prevDisabled = currentPage === 1 ? "disabled" : "";
  const nextDisabled = currentPage === totalPages ? "disabled" : "";
  const prevClick = currentPage > 1 && onPageChange ? `onclick="${onPageChange}(${currentPage - 1})"` : "";
  const nextClick = currentPage < totalPages && onPageChange ? `onclick="${onPageChange}(${currentPage + 1})"` : "";

  // Page Numbers List
  let pagesHtml = "";
  for (let i = 1; i <= totalPages; i++) {
    const isActive = i === currentPage;
    const activeClass = isActive 
      ? "bg-blue-600 text-white font-bold" 
      : "border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800";
    const clickAttr = onPageChange ? `onclick="${onPageChange}(${i})"` : "";
    pagesHtml += `<button ${clickAttr} class="w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-colors ${activeClass}">${i}</button>`;
  }

  return `
    <div class="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
      <div class="text-xs text-slate-500 dark:text-slate-400">
        Showing <span class="font-bold text-slate-800 dark:text-slate-200">${startEntry}</span> to <span class="font-bold text-slate-800 dark:text-slate-200">${endEntry}</span> of <span class="font-bold text-slate-800 dark:text-slate-200">${totalItems}</span> entries
      </div>
      <div class="flex items-center gap-2">
        <button ${prevDisabled} ${prevClick} class="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center transition-colors disabled:opacity-40 disabled:pointer-events-none active:scale-95">
          ${window.Helpers.icon("chevron-left", "w-4 h-4")}
        </button>
        <div class="flex gap-1.5">${pagesHtml}</div>
        <button ${nextDisabled} ${nextClick} class="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center transition-colors disabled:opacity-40 disabled:pointer-events-none active:scale-95">
          ${window.Helpers.icon("chevron-right", "w-4 h-4")}
        </button>
      </div>
    </div>
  `;
};

// 6. Sliding Modal & Drawers
window.Components.modal = function({ id = "", title = "", body = "", footer = "", size = "md" }) {
  const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    xxl: "max-w-2xl"
  };

  return `
    <div id="${id}" class="fixed inset-0 z-[1000] bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm hidden items-center justify-center p-4 transition-all duration-300 opacity-0">
      <div class="glass-panel w-full ${sizes[size]} rounded-2xl p-6 shadow-2xl flex flex-col gap-5 transition-transform duration-300 scale-95">
        <!-- Header -->
        <div class="flex items-center justify-between">
          <h3 class="text-base font-bold text-slate-800 dark:text-slate-200">${title}</h3>
          <button class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all focus:outline-none" onclick="UI.closeModal('${id}')">
            ${window.Helpers.icon("x", "w-4.5 h-4.5")}
          </button>
        </div>
        <!-- Body -->
        <div class="overflow-y-auto max-h-[60vh] text-xs text-slate-600 dark:text-slate-400 leading-relaxed pr-1 flex flex-col gap-4">
          ${body}
        </div>
        <!-- Footer -->
        ${footer ? `<div class="flex justify-end gap-3 pt-2">${footer}</div>` : ""}
      </div>
    </div>
  `;
};

window.Components.drawer = function({ id = "", title = "", body = "", footer = "", position = "right" }) {
  const posClasses = position === "right" 
    ? "right-0 top-0 h-full w-full max-w-md border-l translate-x-full" 
    : "left-0 top-0 h-full w-full max-w-md border-r -translate-x-full";

  return `
    <div id="${id}" class="fixed inset-0 z-[1000] bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm hidden transition-all duration-300 opacity-0">
      <div class="glass-panel absolute ${posClasses} bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-2xl transition-transform duration-300">
        <!-- Header -->
        <div class="h-16 px-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/10">
          <h3 class="text-base font-bold text-slate-800 dark:text-slate-200">${title}</h3>
          <button class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all focus:outline-none" onclick="UI.closeDrawer('${id}')">
            ${window.Helpers.icon("x", "w-4.5 h-4.5")}
          </button>
        </div>
        <!-- Body -->
        <div class="flex-grow overflow-y-auto p-6 text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex flex-col gap-5">
          ${body}
        </div>
        <!-- Footer -->
        ${footer ? `<div class="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/10 flex justify-end gap-3">${footer}</div>` : ""}
      </div>
    </div>
  `;
};

// 7. Interactive SVG Charts Placeholders
window.Components.chartPlaceholder = function({ type = "line", title = "Telemetry Chart", height = 240 }) {
  let innerGraphics = "";
  
  if (type === "line") {
    innerGraphics = `
      <!-- Line Path with Gradient Area -->
      <path d="M 0 ${height * 0.8} L 0 ${height * 0.7} Q ${height * 0.3} ${height * 0.4} ${height * 0.6} ${height * 0.2} T ${height * 1.2} ${height * 0.4} T ${height * 1.8} ${height * 0.15} L ${height * 1.8} ${height * 0.9} Z" fill="url(#line-gradient)" opacity="0.15" />
      <path d="M 0 ${height * 0.7} Q ${height * 0.3} ${height * 0.4} ${height * 0.6} ${height * 0.2} T ${height * 1.2} ${height * 0.4} T ${height * 1.8} ${height * 0.15}" fill="none" stroke="url(#stroke-gradient)" stroke-width="3" stroke-linecap="round" />
      
      <!-- Grid lines -->
      <line x1="0" y1="${height * 0.3}" x2="${height * 2.0}" y2="${height * 0.3}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4" />
      <line x1="0" y1="${height * 0.6}" x2="${height * 2.0}" y2="${height * 0.6}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4" />
      
      <!-- Hover node circles -->
      <circle cx="${height * 0.6}" cy="${height * 0.2}" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
      <circle cx="${height * 1.2}" cy="${height * 0.4}" r="5" fill="#8b5cf6" stroke="#ffffff" stroke-width="2" />
    `;
  } else if (type === "bar") {
    innerGraphics = `
      <!-- Grid Lines -->
      <line x1="0" y1="${height * 0.2}" x2="${height * 2.0}" y2="${height * 0.2}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4" />
      <line x1="0" y1="${height * 0.5}" x2="${height * 2.0}" y2="${height * 0.5}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4" />
      <line x1="0" y1="${height * 0.8}" x2="${height * 2.0}" y2="${height * 0.8}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4" />

      <!-- Columns -->
      <rect x="25" y="${height * 0.4}" width="20" height="${height * 0.5}" rx="4" fill="url(#stroke-gradient)" />
      <rect x="75" y="${height * 0.25}" width="20" height="${height * 0.65}" rx="4" fill="url(#stroke-gradient)" />
      <rect x="125" y="${height * 0.5}" width="20" height="${height * 0.4}" rx="4" fill="url(#line-gradient)" />
      <rect x="175" y="${height * 0.15}" width="20" height="${height * 0.75}" rx="4" fill="url(#stroke-gradient)" />
      <rect x="225" y="${height * 0.35}" width="20" height="${height * 0.55}" rx="4" fill="url(#line-gradient)" />
      <rect x="275" y="${height * 0.55}" width="20" height="${height * 0.35}" rx="4" fill="url(#stroke-gradient)" />
    `;
  } else if (type === "area") {
    innerGraphics = `
      <!-- Wave Layer 1 (Purple) -->
      <path d="M 0 ${height * 0.8} L 0 ${height * 0.6} Q 60 ${height * 0.7} 120 ${height * 0.3} T 240 ${height * 0.5} T 360 ${height * 0.2} L 360 ${height * 0.9} Z" fill="url(#line-gradient)" opacity="0.2" />
      <path d="M 0 ${height * 0.6} Q 60 ${height * 0.7} 120 ${height * 0.3} T 240 ${height * 0.5} T 360 ${height * 0.2}" fill="none" stroke="#8b5cf6" stroke-width="2" />
      
      <!-- Wave Layer 2 (Blue) -->
      <path d="M 0 ${height * 0.8} L 0 ${height * 0.7} Q 60 ${height * 0.4} 120 ${height * 0.5} T 240 ${height * 0.25} T 360 ${height * 0.35} L 360 ${height * 0.9} Z" fill="url(#stroke-gradient)" opacity="0.15" />
      <path d="M 0 ${height * 0.7} Q 60 ${height * 0.4} 120 ${height * 0.5} T 240 ${height * 0.25} T 360 ${height * 0.35}" fill="none" stroke="#2563eb" stroke-width="2.5" />
    `;
  } else if (type === "pie") {
    innerGraphics = `
      <!-- Doughnut Ring representation -->
      <circle cx="150" cy="${height / 2}" r="60" fill="none" stroke="#2563eb" stroke-width="26" stroke-dasharray="377" stroke-dashoffset="100" />
      <circle cx="150" cy="${height / 2}" r="60" fill="none" stroke="#8b5cf6" stroke-width="26" stroke-dasharray="377" stroke-dashoffset="240" />
      <circle cx="150" cy="${height / 2}" r="60" fill="none" stroke="#10b981" stroke-width="26" stroke-dasharray="377" stroke-dashoffset="320" />
      
      <!-- Inner text -->
      <text x="150" y="${height / 2 + 5}" font-size="12" font-weight="bold" fill="currentColor" text-anchor="middle" class="text-slate-800 dark:text-slate-200">Admissions</text>
    `;
  }

  return `
    <div class="flex flex-col gap-2 w-full">
      <div class="text-xs font-bold text-slate-700 dark:text-slate-300">${title}</div>
      <div class="relative w-full border border-slate-200/50 dark:border-slate-800/50 rounded-xl bg-slate-50/20 dark:bg-slate-900/10 flex items-center justify-center overflow-hidden" style="height: ${height}px;">
        <svg class="w-full h-full p-4 overflow-visible" viewBox="0 0 320 ${height}" preserveAspectRatio="none">
          <defs>
            <linearGradient id="line-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.6"/>
              <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.0"/>
            </linearGradient>
            <linearGradient id="stroke-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2563eb" stop-opacity="0.8"/>
              <stop offset="100%" stop-color="#2563eb" stop-opacity="0.1"/>
            </linearGradient>
          </defs>
          ${innerGraphics}
        </svg>
      </div>
    </div>
  `;
};
