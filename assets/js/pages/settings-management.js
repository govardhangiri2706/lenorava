/*
  =========================================
  LEARNOVA FRANCHISE HUB - SETTINGS MANAGEMENT
  =========================================
  Central configuration control room for the entire Learnova franchise platform (Super Admin).
*/

window.Pages = window.Pages || {};

window.Pages.settingsManagement = function({
  activeTab = "general",
  systemSettings = {},
  healthData = {}
} = {}) {
  // Top Dashboard overview cards
  const renderDashboardCards = () => {
    return `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
        ${window.Components.kpiCard({ title: "Organization Name", value: systemSettings.orgName || "Learnova Group", growth: "Core company", icon: "briefcase", positive: true })}
        ${window.Components.kpiCard({ title: "System Version", value: systemSettings.systemVersion || "v2.4.1", growth: "Stable branch", icon: "activity", positive: true })}
        ${window.Components.kpiCard({ title: "Environment", value: systemSettings.environment || "Production", growth: "Secure SSL", icon: "shield", positive: true })}
        ${window.Components.kpiCard({ title: "Storage Usage", value: systemSettings.storageUsage || "4.2 GB", growth: "Of 100 GB cap", icon: "hard-drive", positive: true })}
        ${window.Components.kpiCard({ title: "API Status", value: systemSettings.apiStatus || "Online", growth: "Gateway active", icon: "cpu", positive: true })}
        ${window.Components.kpiCard({ title: "Last Backup", value: systemSettings.lastBackup || "2 Hours Ago", growth: "Automated cron", icon: "clock", positive: true })}
      </div>
    `;
  };

  // 1. General Settings Form
  const renderGeneral = () => {
    return `
      <div class="flex flex-col gap-4">
        ${window.Components.textInput({ id: "set-gen-name", label: "Platform Display Name", value: systemSettings.platformName || "Learnova Franchise Hub", required: true })}
        ${window.Components.textInput({ id: "set-gen-logo", type: "file", label: "Favicon & Logo Icon Archive", required: false })}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Platform Default Timezone</label>
            ${window.Components.select({
              id: "set-gen-timezone",
              options: [
                { value: "Asia/Kolkata", label: "Asia/Kolkata (IST)" },
                { value: "UTC", label: "UTC / Greenwich Mean Time" }
              ],
              value: systemSettings.timezone || "Asia/Kolkata"
            })}
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Billing Base Currency</label>
            ${window.Components.select({
              id: "set-gen-currency",
              options: [
                { value: "INR", label: "INR (₹) Indian Rupee" },
                { value: "USD", label: "USD ($) US Dollar" }
              ],
              value: systemSettings.currency || "INR"
            })}
          </div>
        </div>
      </div>
    `;
  };

  // 2. Organization Settings Form
  const renderOrganization = () => {
    return `
      <div class="flex flex-col gap-4">
        ${window.Components.textInput({ id: "set-org-name", label: "Corporate Entity Legal Name", value: systemSettings.orgName || "Learnova Group Private Limited", required: true })}
        ${window.Components.textInput({ id: "set-org-address", label: "Registered Office Address", value: systemSettings.orgAddress || "402, Elite Arcade, T-Nagar, Chennai - 600017", required: true })}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${window.Components.textInput({ id: "set-org-gst", label: "GST Identification Number (GSTIN)", value: systemSettings.orgGst || "33AAAAA1111A1Z1", required: true })}
          ${window.Components.textInput({ id: "set-org-pan", label: "Permanent Account Number (PAN)", value: systemSettings.orgPan || "AAAAA1111A", required: true })}
        </div>
      </div>
    `;
  };

  // 3. Branding Form
  const renderBranding = () => {
    return `
      <div class="flex flex-col gap-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${window.Components.textInput({ id: "set-brand-primary", type: "color", label: "Core Primary Color Accent", value: systemSettings.primaryColor || "#2563eb", required: true })}
          ${window.Components.textInput({ id: "set-brand-secondary", type: "color", label: "Secondary Color Accent", value: systemSettings.secondaryColor || "#4f46e5", required: true })}
        </div>
        <div class="flex flex-col gap-1.5">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Default Color Theme Mode</label>
          ${window.Components.select({
            id: "set-brand-theme",
            options: [
              { value: "light", label: "Standard Light Mode" },
              { value: "dark", label: "Modern Dark Mode" }
            ],
            value: systemSettings.themeMode || "light"
          })}
        </div>
      </div>
    `;
  };

  // 4. Integrations Form
  const renderIntegrations = () => {
    return `
      <div class="flex flex-col gap-4">
        <div class="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl mb-2 text-xs font-semibold text-slate-500">
          Note: Credentials are encrypted using AES-256 standard prior to persistence.
        </div>
        ${window.Components.textInput({ id: "set-int-cloudinary", label: "Cloudinary CDN Cloud Name (Placeholder)", value: "learnova-assets-cdn", required: false })}
        ${window.Components.textInput({ id: "set-int-espocrm", label: "EspoCRM Synchronization Endpoint (Placeholder)", value: "https://crm.learnova.com/api/v1", required: false })}
        ${window.Components.textInput({ id: "set-int-wordpress", label: "WordPress Blog Headless URL (Placeholder)", value: "https://blog.learnova.com", required: false })}
        ${window.Components.textInput({ id: "set-int-paygate", label: "Razorpay Checkout API Key Secret (Placeholder)", value: "rzp_live_secret_key", required: false })}
        ${window.Components.textInput({ id: "set-int-whatsapp", label: "WhatsApp Business API Access Token (Placeholder)", value: "wa_token_prod_992", required: false })}
      </div>
    `;
  };

  // 5. Security Form
  const renderSecurity = () => {
    return `
      <div class="flex flex-col gap-4">
        <div class="flex flex-col gap-1.5">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password Complexity Strength Policy</label>
          ${window.Components.select({
            id: "set-sec-pwd-policy",
            options: [
              { value: "strong", label: "Strong (Min 8 Chars, Numbers, Special Symbols)" },
              { value: "medium", label: "Medium (Min 6 Chars, Alphanumeric)" }
            ],
            value: "strong"
          })}
        </div>
        ${window.Components.textInput({ id: "set-sec-timeout", type: "number", label: "Session Inactivity Timeout (Minutes)", value: "30", required: true })}
        <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between">
          <div>
            <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">Force Multi-Factor 2FA Authentication (Placeholder)</h4>
            <p class="text-[9px] text-slate-400 mt-0.5">Enforces Google Authenticator prompts for all administrative logins.</p>
          </div>
          <input type="checkbox" class="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" checked disabled>
        </div>
      </div>
    `;
  };

  // 6. Backup Section
  const renderBackup = () => {
    return `
      <div class="flex flex-col gap-4">
        <div class="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
          <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Platform Backup Backlogs</span>
          ${window.Components.button({ variant: "outline", size: "xs", label: "Trigger Manual Backup", icon: "hard-drive", onclick: "UI.triggerManualBackup()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left font-semibold text-slate-600 dark:text-slate-350">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[8px] font-bold">
                <th class="p-2">Backup Archive Name</th>
                <th class="p-2">Date & Time</th>
                <th class="p-2">File Size</th>
                <th class="p-2">Checksum MD5</th>
                <th class="p-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody id="settings-backup-table-body">
              ${systemSettings.backups.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-[11px]">
                  <td class="p-2 font-mono font-bold">${item.name}</td>
                  <td class="p-2 font-mono text-[10px] text-slate-450">${item.date}</td>
                  <td class="p-2">${item.size}</td>
                  <td class="p-2 font-mono text-[9px] text-slate-400">${item.checksum}</td>
                  <td class="p-2 text-right">
                    ${window.Components.button({ variant: "outline", size: "xs", label: "Restore", onclick: `UI.showToast('Backup restored successfully.', 'success')` })}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 7. Maintenance Section
  const renderMaintenance = () => {
    return `
      <div class="flex flex-col gap-4">
        <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl flex items-center justify-between mb-2">
          <div>
            <h4 class="text-xs font-bold text-red-600 dark:text-red-400 flex items-center gap-1">
              ${window.Helpers.icon("alert-triangle", "w-4 h-4")} System Maintenance mode
            </h4>
            <p class="text-[9px] text-slate-450 mt-0.5 max-w-sm leading-relaxed">Locks platform endpoints for public registrations/referrals, showing a custom warning splash to students and partners.</p>
          </div>
          <input type="checkbox" class="w-4 h-4 rounded text-red-600 border-slate-300 focus:ring-red-500">
        </div>

        <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
          <h4 class="text-xs font-black text-slate-450 uppercase tracking-widest mb-3 flex items-center gap-1">
            ${window.Helpers.icon("cpu", "w-4 h-4 text-blue-500")} Core server diagnostic health parameters
          </h4>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div class="p-2.5 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
              <span class="text-lg font-black text-slate-700 dark:text-slate-200">${healthData.cpuUsage || "12%"}</span>
              <p class="text-[9px] text-slate-400 uppercase font-black tracking-wider mt-0.5">CPU Load</p>
            </div>
            <div class="p-2.5 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
              <span class="text-lg font-black text-slate-700 dark:text-slate-200">${healthData.ramUsage || "44%"}</span>
              <p class="text-[9px] text-slate-400 uppercase font-black tracking-wider mt-0.5">RAM Occupied</p>
            </div>
            <div class="p-2.5 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
              <span class="text-lg font-black text-emerald-600">${healthData.dbLatency || "4ms"}</span>
              <p class="text-[9px] text-slate-400 uppercase font-black tracking-wider mt-0.5">DB Latency</p>
            </div>
            <div class="p-2.5 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
              <span class="text-lg font-black text-slate-700 dark:text-slate-200">100%</span>
              <p class="text-[9px] text-slate-400 uppercase font-black tracking-wider mt-0.5">SSL Safe</p>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // 8. API Keys Section
  const renderApiKeys = () => {
    return `
      <div class="flex flex-col gap-4">
        <div class="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
          <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Zonal Developer Access API Keys</span>
          ${window.Components.button({ variant: "outline", size: "xs", label: "Generate New Key", icon: "plus", onclick: "UI.triggerGenerateApiKey()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left font-semibold text-slate-650 dark:text-slate-350">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[8px] font-bold">
                <th class="p-2">Client name label</th>
                <th class="p-2">Environment Scope</th>
                <th class="p-2">API Token Value</th>
                <th class="p-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody id="settings-apikeys-table-body">
              ${systemSettings.apiKeys.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-[11px]">
                  <td class="p-2 font-bold text-slate-800 dark:text-slate-250">${item.label}</td>
                  <td class="p-2">
                    <span class="px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${item.scope === 'Production' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-100 text-slate-500'}">${item.scope}</span>
                  </td>
                  <td class="p-2 font-mono text-[9px] text-slate-450">${item.keyVal}</td>
                  <td class="p-2 text-right">
                    ${window.Components.button({ variant: "outline", size: "xs", label: "Revoke", onclick: `UI.showToast('API Key revoked.', 'error')` })}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // Compile Active Tab content HTML
  let tabHtml = "";
  switch (activeTab) {
    case "general": tabHtml = renderGeneral(); break;
    case "organization": tabHtml = renderOrganization(); break;
    case "branding": tabHtml = renderBranding(); break;
    case "integrations": tabHtml = renderIntegrations(); break;
    case "security": tabHtml = renderSecurity(); break;
    case "backup": tabHtml = renderBackup(); break;
    case "maintenance": tabHtml = renderMaintenance(); break;
    case "apikeys": tabHtml = renderApiKeys(); break;
    default: tabHtml = renderGeneral(); break;
  }

  // Sidebar Tabs Config
  const tabsList = [
    { id: "general", label: "General Settings", icon: "settings" },
    { id: "organization", label: "Organization Info", icon: "briefcase" },
    { id: "branding", label: "Theme & Branding", icon: "palette" },
    { id: "integrations", label: "Cloud Integrations", icon: "cpu" },
    { id: "security", label: "Security & MFA", icon: "shield" },
    { id: "backup", label: "Backup & Restore", icon: "hard-drive" },
    { id: "maintenance", label: "Maintenance mode", icon: "alert-triangle" },
    { id: "apikeys", label: "Developer API Keys", icon: "key" }
  ];

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title header -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Platform Administration Control Room</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">System Settings Workspace</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Configure corporate branding parameters, timezones, cloud storage pipelines, backup schedules, and security policy rules.</p>
      </div>

      <!-- Overview Stats cards -->
      ${renderDashboardCards()}

      <!-- Settings Split Layout panels -->
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-fadeIn items-start">
        <!-- Split Left Sidebar -->
        <div class="glass-panel p-2 rounded-2xl flex flex-col gap-1 border-slate-200/50 dark:border-slate-800/50 shadow-sm">
          ${tabsList.map(t => `
            <button onclick="UI.setSettingsActiveTab('${t.id}')" class="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide select-none transition-all duration-200 text-left ${activeTab === t.id ? 'bg-blue-600 text-white shadow-md' : 'text-slate-650 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:bg-slate-800/80'}">
              ${window.Helpers.icon(t.icon, "w-4 h-4")}
              <span>${t.label}</span>
            </button>
          `).join("")}
        </div>

        <!-- Split Right Editor Content panel -->
        <div class="lg:col-span-3 glass-panel p-6 rounded-3xl shadow-xl border-slate-200/50 dark:border-slate-800/50 flex flex-col gap-6">
          <div class="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h2 class="text-base font-extrabold text-slate-800 dark:text-slate-100 tracking-tight capitalize">${activeTab} Settings parameters</h2>
          </div>

          <!-- Active form content mount -->
          ${tabHtml}

          <!-- Footer Actions controls -->
          <div class="border-t border-slate-100 dark:border-slate-800 pt-5 mt-2 flex flex-wrap gap-2.5 items-center justify-between">
            <div class="flex gap-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Export Config", icon: "download", onclick: "UI.handleExportConfig()" })}
              ${window.Components.button({ variant: "outline", size: "sm", label: "Import Config", icon: "upload", onclick: "UI.handleImportConfig()" })}
            </div>
            <div class="flex gap-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Reset Defaults", onclick: `UI.showToast('Reverting unsaved edits...', 'info')` })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Save Configuration", icon: "check-circle", onclick: "UI.handleSaveSettings()" })}
            </div>
          </div>
        </div>
      </div>

      <!-- Mount dialogs -->
      <div id="settings-modal-mount"></div>
    </div>
  `;
};
