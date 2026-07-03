/*
  =========================================
  LEARNOVA FRANCHISE HUB - UI COMPONENTS
  =========================================
  Reusable atomic UI components for forms, buttons, loaders, empty states,
  and dynamic overlays (toasts, confirmations).
*/

window.Components = window.Components || {};

// 1. Reusable Buttons
window.Components.button = function({ variant = "primary", size = "md", label = "", icon = "", onclick = "", id = "", disabled = false, fullWidth = false }) {
  const base = "inline-flex items-center justify-center font-semibold rounded-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md",
    secondary: "bg-purple-600 hover:bg-purple-700 text-white shadow-sm hover:shadow-md",
    outline: "border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-sm hover:shadow-md",
    icon: "p-2 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base"
  };

  const wClass = fullWidth ? "w-full" : "";
  const iconHtml = icon ? window.Helpers.icon(icon, `mr-1.5 ${size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"}`) : "";
  const idAttr = id ? `id="${id}"` : "";
  const clickAttr = onclick ? `onclick="${onclick}"` : "";
  const disableAttr = disabled ? "disabled" : "";

  return `
    <button ${idAttr} ${clickAttr} ${disableAttr} class="${base} ${variants[variant]} ${sizes[size]} ${wClass}">
      ${iconHtml}
      <span>${label}</span>
    </button>
  `;
};

// 2. Reusable Form Inputs
window.Components.textInput = function({ label = "", id = "", type = "text", placeholder = "", value = "", required = false, disabled = false, icon = "" }) {
  const requiredAttr = required ? "required" : "";
  const disabledAttr = disabled ? "disabled" : "";
  
  const inputClass = `w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none disabled:opacity-50 disabled:bg-slate-50 dark:disabled:bg-slate-800 transition-all ${icon ? "pl-10" : ""}`;
  
  const iconWrapper = icon 
    ? `<div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">${window.Helpers.icon(icon, "w-4 h-4")}</div>`
    : "";

  return `
    <div class="flex flex-col gap-1.5 w-full">
      ${label ? `<label for="${id}" class="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">${label}</label>` : ""}
      <div class="relative w-full flex items-center">
        ${iconWrapper}
        <input id="${id}" type="${type}" placeholder="${placeholder}" value="${value}" ${requiredAttr} ${disabledAttr} class="${inputClass}">
      </div>
    </div>
  `;
};

window.Components.select = function({ label = "", id = "", options = [], selected = "", required = false, disabled = false }) {
  const requiredAttr = required ? "required" : "";
  const disabledAttr = disabled ? "disabled" : "";
  
  const selectOptions = options.map(opt => {
    const isSel = opt.value === selected ? "selected" : "";
    return `<option value="${opt.value}" ${isSel}>${opt.label}</option>`;
  }).join("");

  return `
    <div class="flex flex-col gap-1.5 w-full">
      ${label ? `<label for="${id}" class="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">${label}</label>` : ""}
      <select id="${id}" ${requiredAttr} ${disabledAttr} class="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all cursor-pointer">
        ${selectOptions}
      </select>
    </div>
  `;
};

window.Components.textarea = function({ label = "", id = "", placeholder = "", value = "", rows = 3, required = false, disabled = false }) {
  const requiredAttr = required ? "required" : "";
  const disabledAttr = disabled ? "disabled" : "";

  return `
    <div class="flex flex-col gap-1.5 w-full">
      ${label ? `<label for="${id}" class="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">${label}</label>` : ""}
      <textarea id="${id}" rows="${rows}" placeholder="${placeholder}" ${requiredAttr} ${disabledAttr} class="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none disabled:opacity-50 transition-all">${value}</textarea>
    </div>
  `;
};

window.Components.checkbox = function({ label = "", id = "", checked = false, disabled = false, onclick = "" }) {
  const checkedAttr = checked ? "checked" : "";
  const disabledAttr = disabled ? "disabled" : "";
  const clickAttr = onclick ? `onclick="${onclick}"` : "";

  return `
    <label class="flex items-center gap-2.5 cursor-pointer user-select-none text-sm text-slate-700 dark:text-slate-300">
      <input type="checkbox" id="${id}" ${checkedAttr} ${disabledAttr} ${clickAttr} class="hidden peer">
      <div class="w-4 h-4 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 flex items-center justify-center transition-all peer-checked:bg-blue-600 peer-checked:border-blue-600 peer-hover:border-blue-500">
        <svg class="w-2.5 h-2.5 text-white fill-none stroke-current stroke-[3] hidden peer-checked:block" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <span>${label}</span>
    </label>
  `;
};

window.Components.radio = function({ label = "", name = "", id = "", checked = false, disabled = false, value = "" }) {
  const checkedAttr = checked ? "checked" : "";
  const disabledAttr = disabled ? "disabled" : "";

  return `
    <label class="flex items-center gap-2.5 cursor-pointer user-select-none text-sm text-slate-700 dark:text-slate-300">
      <input type="radio" id="${id}" name="${name}" value="${value}" ${checkedAttr} ${disabledAttr} class="hidden peer">
      <div class="w-4 h-4 border border-slate-300 dark:border-slate-700 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center transition-all peer-checked:border-blue-600 peer-hover:border-blue-500">
        <div class="w-1.5 h-1.5 bg-blue-600 rounded-full hidden peer-checked:block"></div>
      </div>
      <span>${label}</span>
    </label>
  `;
};

window.Components.toggle = function({ label = "", id = "", checked = false, disabled = false, onclick = "" }) {
  const checkedAttr = checked ? "checked" : "";
  const disabledAttr = disabled ? "disabled" : "";
  const clickAttr = onclick ? `onclick="${onclick}"` : "";

  return `
    <label class="flex items-center gap-3 cursor-pointer user-select-none text-sm text-slate-700 dark:text-slate-300">
      <input type="checkbox" id="${id}" ${checkedAttr} ${disabledAttr} ${clickAttr} class="hidden peer">
      <div class="w-9 h-5 bg-slate-300 dark:bg-slate-700 rounded-full relative transition-all peer-checked:bg-blue-600 flex items-center">
        <div class="w-4 h-4 bg-white rounded-full absolute left-0.5 transition-all peer-checked:translate-x-4 shadow"></div>
      </div>
      <span>${label}</span>
    </label>
  `;
};

// 3. File Upload Component (DND Zone)
window.Components.fileUpload = function({ id = "", label = "Upload Document Attachment", desc = "Drag & drop files or click to browse", icon = "upload-cloud" }) {
  return `
    <div class="flex flex-col gap-1.5 w-full">
      <label class="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">${label}</label>
      <div class="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500/50 rounded-lg p-6 bg-slate-50 dark:bg-slate-900/50 flex flex-col items-center justify-center text-center cursor-pointer transition-all gap-2" onclick="document.getElementById('${id}').click()">
        <input type="file" id="${id}" class="hidden" onchange="UI.handleFileSelect(event)">
        <div class="text-blue-500 dark:text-blue-400">${window.Helpers.icon(icon, "w-8 h-8")}</div>
        <div class="text-sm font-semibold text-slate-700 dark:text-slate-200">${desc}</div>
        <div class="text-xs text-slate-400 dark:text-slate-500">Supports PDF, DOCX, ZIP, JPG (max 10MB)</div>
      </div>
    </div>
  `;
};

// 4. Loading States & Spinners
window.Components.loader = function(classes = "w-6 h-6") {
  return `
    <div class="animate-spin rounded-full border-2 border-slate-300 dark:border-slate-700 border-t-blue-600 ${classes}"></div>
  `;
};

window.Components.skeleton = function(type = "text") {
  if (type === "card") {
    return `
      <div class="glass-card p-5 skeleton-shimmer flex flex-col gap-4">
        <div class="h-4 bg-slate-300 dark:bg-slate-700 rounded w-1/3"></div>
        <div class="h-8 bg-slate-300 dark:bg-slate-700 rounded w-1/2"></div>
        <div class="h-3 bg-slate-300 dark:bg-slate-700 rounded w-2/3"></div>
      </div>
    `;
  }
  if (type === "table") {
    return `
      <div class="skeleton-shimmer flex flex-col gap-3.5 p-4">
        <div class="h-6 bg-slate-300 dark:bg-slate-700 rounded w-full"></div>
        <div class="h-5 bg-slate-300 dark:bg-slate-700 rounded w-full"></div>
        <div class="h-5 bg-slate-300 dark:bg-slate-700 rounded w-full"></div>
        <div class="h-5 bg-slate-300 dark:bg-slate-700 rounded w-full"></div>
      </div>
    `;
  }
  return `
    <div class="skeleton-shimmer h-4 bg-slate-300 dark:bg-slate-700 rounded w-full"></div>
  `;
};

// 5. Empty States
window.Components.emptyState = function(title = "No Data Found", desc = "There are no matching items in this directory.", icon = "folder-open") {
  return `
    <div class="flex flex-col items-center justify-center p-12 text-center max-w-sm mx-auto">
      <div class="text-slate-300 dark:text-slate-600 mb-4">${window.Helpers.icon(icon, "w-12 h-12")}</div>
      <h3 class="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">${title}</h3>
      <p class="text-xs text-slate-500 dark:text-slate-400">${desc}</p>
    </div>
  `;
};

// 6. Error States
window.Components.errorState = function(title = "Connection Failed", desc = "Could not sync with EspoCRM REST API servers.") {
  return `
    <div class="glass-card p-6 border-red-200 dark:border-red-950/30 bg-red-50/50 dark:bg-red-950/5 flex flex-col items-center justify-center text-center max-w-md mx-auto my-6 gap-3">
      <div class="text-red-500">${window.Helpers.icon("alert-octagon", "w-10 h-10")}</div>
      <div class="flex flex-col gap-1">
        <h3 class="text-base font-bold text-red-700 dark:text-red-400">${title}</h3>
        <p class="text-xs text-red-600/80 dark:text-red-400/70">${desc}</p>
      </div>
      ${window.Components.button({ variant: "outline", size: "sm", label: "Retry Sync Connection", onclick: "UI.refreshViewData()" })}
    </div>
  `;
};

// 7. Dynamic Toasts System
window.Components.toast = function(message, type = "success") {
  const containerId = "toast-container";
  let container = document.getElementById(containerId);
  if (!container) {
    container = document.createElement("div");
    container.id = containerId;
    container.className = "fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 pointer-events-none";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "pointer-events-auto min-w-[280px] max-w-sm glass-panel rounded-xl shadow-lg border-l-4 p-4 flex items-start gap-3 transition-all duration-300 translate-y-10 opacity-0";
  
  const borderColors = {
    success: "border-emerald-500",
    error: "border-red-500",
    warning: "border-amber-500",
    info: "border-blue-500"
  };
  
  const iconColors = {
    success: "text-emerald-500",
    error: "text-red-500",
    warning: "text-amber-500",
    info: "text-blue-500"
  };

  const icons = {
    success: "check-circle",
    error: "x-circle",
    warning: "alert-triangle",
    info: "info"
  };

  toast.classList.add(borderColors[type]);
  
  toast.innerHTML = `
    <div class="${iconColors[type]} flex-shrink-0 mt-0.5">${window.Helpers.icon(icons[type], "w-4.5 h-4.5")}</div>
    <div class="flex-grow">
      <p class="text-sm font-medium text-slate-800 dark:text-slate-100">${message}</p>
    </div>
    <button class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" onclick="this.parentElement.remove()">
      ${window.Helpers.icon("x", "w-4 h-4")}
    </button>
  `;

  container.appendChild(toast);
  window.Helpers.refreshIcons();

  // Trigger entering animation
  setTimeout(() => {
    toast.classList.remove("translate-y-10", "opacity-0");
    toast.classList.add("translate-y-0", "opacity-1");
  }, 10);

  // Auto remove toast after 4s
  setTimeout(() => {
    toast.classList.add("translate-y-10", "opacity-0");
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
};

// 8. Reusable Dialog Confirmation Box
window.Components.confirmDialog = function({ title = "Confirm Action", desc = "Are you sure you want to proceed?", onConfirm, onCancel }) {
  const overlayId = "confirm-modal-overlay";
  let overlay = document.getElementById(overlayId);
  if (overlay) overlay.remove();

  overlay = document.createElement("div");
  overlay.id = overlayId;
  overlay.className = "fixed inset-0 z-[10000] bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300 opacity-0";
  
  overlay.innerHTML = `
    <div class="glass-panel max-w-sm w-full rounded-2xl p-6 shadow-2xl transition-transform duration-300 scale-95 flex flex-col gap-4">
      <div class="flex flex-col gap-2">
        <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100">${title}</h3>
        <p class="text-sm text-slate-500 dark:text-slate-400">${desc}</p>
      </div>
      <div class="flex justify-end gap-3">
        ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", id: "confirm-btn-cancel" })}
        ${window.Components.button({ variant: "danger", size: "sm", label: "Confirm", id: "confirm-btn-yes" })}
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  
  const close = () => {
    overlay.classList.add("opacity-0");
    overlay.querySelector("div").classList.add("scale-95");
    setTimeout(() => overlay.remove(), 300);
  };

  overlay.querySelector("#confirm-btn-cancel").addEventListener("click", () => {
    close();
    if (typeof onCancel === 'function') onCancel();
  });

  overlay.querySelector("#confirm-btn-yes").addEventListener("click", () => {
    close();
    if (typeof onConfirm === 'function') onConfirm();
  });

  // Entering animations
  setTimeout(() => {
    overlay.classList.remove("opacity-0");
    overlay.querySelector("div").classList.remove("scale-95");
  }, 10);
};
