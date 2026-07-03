/*
  =========================================
  LEARNOVA FRANCHISE HUB - CHANNEL PARTNER DASHBOARD
  =========================================
  Personalized channel partner workspace compiling referred leads, commission settlements, marketing materials, and tickets.
*/

window.Pages = window.Pages || {};

window.Pages.channelPartnerDashboard = function({
  currentTab = "dashboard",
  partnerLeads = [],
  partnerCommission = {},
  partnerPerformance = {},
  partnerDocuments = [],
  partnerDownloads = [],
  partnerTickets = [],
  partnerNotifications = [],
  currentPartner = {}
} = {}) {
  // 1. Dashboard Tab Content
  const renderDashboard = () => {
    // KPI metrics calculations
    const totalLeads = partnerLeads.length;
    const qualifiedLeads = partnerLeads.filter(l => l.status === "Qualified").length;
    const convertedLeads = partnerLeads.filter(l => l.status === "Converted").length;
    const monthlyCommission = "₹45,000";
    const pendingCommission = "₹15,000";
    const notificationsCount = partnerNotifications.length;

    const kpisHtml = `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
        ${window.Components.kpiCard({ title: "Total Referrals", value: totalLeads.toString(), growth: "Lead cards", icon: "user-plus", positive: true })}
        ${window.Components.kpiCard({ title: "Qualified Leads", value: qualifiedLeads.toString(), growth: "SLA audited", icon: "check-square", positive: true })}
        ${window.Components.kpiCard({ title: "Converted Leads", value: convertedLeads.toString(), growth: "Commission active", icon: "award", positive: true })}
        ${window.Components.kpiCard({ title: "Monthly Payout", value: monthlyCommission, growth: "Paid settlements", icon: "credit-card", positive: true })}
        ${window.Components.kpiCard({ title: "Pending Payout", value: pendingCommission, growth: "Unsettled", icon: "clock", positive: true })}
        ${window.Components.kpiCard({ title: "Alerts Bulletins", value: notificationsCount.toString(), growth: "Zonal notifications", icon: "bell", positive: true })}
      </div>
    `;

    // Lead Pipeline widget
    const pipelineHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("activity", "w-4 h-4 text-blue-500")} Referral Pipeline Funnel
        </h3>
        <div class="grid grid-cols-4 gap-2 text-center">
          <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
            <span class="text-lg font-black text-slate-700 dark:text-slate-200">4</span>
            <p class="text-[9px] text-slate-450 uppercase font-black tracking-wider mt-0.5">New</p>
          </div>
          <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
            <span class="text-lg font-black text-slate-700 dark:text-slate-200">6</span>
            <p class="text-[9px] text-slate-450 uppercase font-black tracking-wider mt-0.5">Contacted</p>
          </div>
          <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
            <span class="text-lg font-black text-indigo-500">2</span>
            <p class="text-[9px] text-slate-450 uppercase font-black tracking-wider mt-0.5">Qualified</p>
          </div>
          <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
            <span class="text-lg font-black text-emerald-600">8</span>
            <p class="text-[9px] text-slate-450 uppercase font-black tracking-wider mt-0.5">Converted</p>
          </div>
        </div>
      </div>
    `;

    // Recent Leads widget
    const recentLeadsHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("users", "w-4 h-4 text-indigo-500")} Recent referred leads
        </h3>
        <div class="flex flex-col gap-2">
          ${partnerLeads.slice(0, 3).map(l => `
            <div class="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs font-semibold">
              <div>
                <span class="font-bold text-slate-800 dark:text-slate-200">${l.name}</span>
                <span class="text-[9px] text-slate-400 block mt-0.5">Source: ${l.source} • Ref: ${l.appNumber}</span>
              </div>
              <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${l.status === 'Converted' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-slate-100 text-slate-450 border-slate-200'}">${l.status}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Commission summary widget
    const commissionSummaryHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("credit-card", "w-4 h-4 text-emerald-500")} Commission payout overview
        </h3>
        <div class="flex flex-col gap-2 bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3">
          <div class="flex justify-between items-center text-[10px] text-slate-400">
            <span>Settled Bank Account:</span> <span class="font-bold text-slate-800 dark:text-slate-200 font-mono">Axis Bank *29384</span>
          </div>
          <div class="flex justify-between items-center text-[10px] text-slate-400">
            <span>Last Dispatched:</span> <span class="font-bold text-slate-800 dark:text-slate-200 font-mono">2026-06-25</span>
          </div>
        </div>
        <div class="text-[10px] text-slate-450 text-center font-bold">Unsettled Referral Commission: ₹15,000 (Processing)</div>
      </div>
    `;

    // SVG Performance Chart placeholder
    const perfChartHtml = window.Components.chartPlaceholder({
      type: "bar",
      title: "Conversion rates vs Zonal baseline performance ratio",
      height: 110
    });

    // Recent Notifications
    const noticesHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("bell", "w-4 h-4 text-amber-500")} Recent Alerts
        </h3>
        <div class="flex flex-col gap-2.5">
          ${partnerNotifications.slice(0, 2).map(n => `
            <div class="flex items-start gap-2 border-b border-slate-100 dark:border-slate-800 pb-2 text-xs">
              <span class="text-blue-500 mt-0.5">${window.Helpers.icon("arrow-right-circle", "w-4 h-4")}</span>
              <div>
                <h4 class="font-bold text-slate-700 dark:text-slate-350">${n.title}</h4>
                <p class="text-[9px] text-slate-400 mt-0.5 font-mono">${n.sentTime || "Recent"}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Shortcuts
    const quickActionsHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("zap", "w-4 h-4 text-purple-500")} Partner Shortcuts
        </h3>
        <div class="grid grid-cols-2 gap-2">
          ${window.Components.button({ variant: "outline", size: "sm", label: "Register Lead", icon: "user-plus", onclick: "UI.setPartnerDashboardTab('add-lead')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Commission audits", icon: "credit-card", onclick: "UI.setPartnerDashboardTab('commission')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Marketing Kit", icon: "download", onclick: "UI.setPartnerDashboardTab('downloads')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Raise Ticket", icon: "life-buoy", onclick: "UI.setPartnerDashboardTab('support')" })}
        </div>
      </div>
    `;

    return `
      ${kpisHtml}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
        <div class="lg:col-span-2 flex flex-col gap-6">
          ${pipelineHtml}
          ${recentLeadsHtml}
          ${perfChartHtml}
        </div>
        <div class="flex flex-col gap-6">
          ${commissionSummaryHtml}
          ${noticesHtml}
          ${quickActionsHtml}
        </div>
      </div>
    `;
  };

  // 2. My Leads Tab Content
  const renderLeads = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Referred Leads Pipeline</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "Register Lead", icon: "plus", onclick: "UI.setPartnerDashboardTab('add-lead')" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Ref ID</th>
                <th class="p-3">Customer Name</th>
                <th class="p-3">Source Channel</th>
                <th class="p-3">Assigned Date</th>
                <th class="p-3">Priority</th>
                <th class="p-3">Status</th>
                <th class="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              ${partnerLeads.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.name}</td>
                  <td class="p-3 text-slate-500">${item.source}</td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.createdDate}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.priority === 'High' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 'bg-slate-100 text-slate-500 border-slate-200'}">${item.priority}</span>
                  </td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Converted' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-blue-500/10 text-blue-600 border-blue-500/20'}">${item.status}</span>
                  </td>
                  <td class="p-3 text-right">
                    ${window.Components.button({ variant: "outline", size: "xs", label: "View Notes", onclick: `UI.showToast('Referred lead details cached in pipelines.', 'info')` })}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 3. Add Lead Tab Content
  const renderAddLead = () => {
    return `
      <div class="glass-panel p-6 rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn max-w-xl mx-auto">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">Register Referral Lead</h3>
        <div class="flex flex-col gap-4">
          ${window.Components.textInput({ id: "partner-lead-name", label: "Customer Full Name", placeholder: "e.g. Anand Murthy", required: true })}
          ${window.Components.textInput({ id: "partner-lead-email", label: "Email Address", placeholder: "e.g. anand@outlook.com", required: true })}
          ${window.Components.textInput({ id: "partner-lead-mobile", label: "Mobile Number", placeholder: "e.g. 9876543209", required: true })}
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead Referral Channel Source</label>
            ${window.Components.select({
              id: "partner-lead-source",
              options: [
                { value: "Channel Partner Referral", label: "Direct Referral" },
                { value: "School Campaign", label: "Zonal School Camp" },
                { value: "Website Affiliate", label: "Affiliate Link" }
              ],
              value: "Channel Partner Referral"
            })}
          </div>
          ${window.Components.textInput({ id: "partner-lead-notes", label: "Referral Comments", placeholder: "Provide business details...", required: false })}
          <div class="flex gap-2 justify-end border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Reset form", onclick: "document.getElementById('partner-lead-name').value=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Confirm Referral Lead", onclick: "UI.submitPartnerCreateLead()" })}
          </div>
        </div>
      </div>
    `;
  };

  // 4. Commission Report Tab Content
  const renderCommission = () => {
    // Trend chart SVG placeholder
    const trendChart = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly referral commission payout settlement trends",
      height: 110
    });

    return `
      <div class="flex flex-col gap-6 text-left animate-fadeIn">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Monthly Commissions</span>
            <span class="text-2xl font-black text-slate-850 dark:text-slate-100 block mt-1">₹45,000</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Yearly Commissions</span>
            <span class="text-2xl font-black text-slate-850 dark:text-slate-100 block mt-1">₹1,80,000</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Pending Commission</span>
            <span class="text-2xl font-black text-amber-600 block mt-1">₹15,000</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Total Paid Settlements</span>
            <span class="text-2xl font-black text-emerald-600 block mt-1">₹90,000</span>
          </div>
        </div>

        ${trendChart}

        <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50">
          <div class="p-4 border-b border-slate-100 dark:border-slate-800">
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Payout History Logs</h3>
          </div>
          <div class="p-3 text-[11px] text-slate-500 font-semibold flex flex-col gap-2.5">
            <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between">
              <span>Royalty Commissions Payout (June 2026)</span> <span class="font-bold">₹45,000</span> <span class="text-emerald-600 font-extrabold">Paid (Axis Bank *29384)</span>
            </div>
            <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between">
              <span>Royalty Commissions Payout (May 2026)</span> <span class="font-bold">₹45,000</span> <span class="text-emerald-600 font-extrabold">Paid (Axis Bank *29384)</span>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // 5. Performance Tab Content
  const renderPerformance = () => {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left animate-fadeIn">
        <div class="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Referrals Conversion Stats</h3>
          <div class="relative w-36 h-36 flex items-center justify-center self-center">
            <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <circle class="text-slate-150 dark:text-slate-800" stroke-width="3" stroke="currentColor" fill="none" cx="18" cy="18" r="15.915" />
              <circle class="text-blue-600" stroke-width="3" stroke-dasharray="40, 100" stroke-linecap="round" stroke="currentColor" fill="none" cx="18" cy="18" r="15.915" />
            </svg>
            <div class="absolute flex flex-col items-center">
              <span class="text-2xl font-black text-slate-800 dark:text-slate-100">40%</span>
              <span class="text-[8px] text-slate-400 uppercase tracking-widest font-black">Conversion</span>
            </div>
          </div>
          <div class="flex justify-between items-center text-xs font-semibold border-t border-slate-100 dark:border-slate-800 pt-3">
            <span>Referred Leads: 20</span>
            <span>Qualified: 12</span>
            <span>Converted: 8</span>
          </div>
        </div>

        <div class="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Top Course Categories Referrals</h3>
          <div class="flex flex-col gap-2">
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs">
              <span class="font-bold">AR/VR Tech Stack Courses</span>
              <span class="font-mono text-slate-500 font-bold">12 leads referred</span>
            </div>
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs">
              <span class="font-bold">Franchise Operations Basics</span>
              <span class="font-mono text-slate-500 font-bold">6 leads referred</span>
            </div>
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs">
              <span class="font-bold">Sales & CRM Onboarding</span>
              <span class="font-mono text-slate-500 font-bold">2 leads referred</span>
            </div>
          </div>
          <div class="text-[10px] text-slate-450 border-t border-slate-100 dark:border-slate-800 pt-3 mt-1 text-center font-bold">Leaderboard Position: #3 in South Zone Region</div>
        </div>
      </div>
    `;
  };

  // 6. Documents & Downloads Tab Content
  const renderDocuments = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Corporate Marketing guidebooks & templates</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${partnerDownloads.map(item => `
            <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="text-indigo-500">${window.Helpers.icon("file-text", "w-6 h-6")}</div>
                <div>
                  <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">${item.name}</h4>
                  <p class="text-[10px] text-slate-400 mt-0.5">Corporate templates • Format: ${item.fileType}</p>
                </div>
              </div>
              <div class="flex gap-2">
                ${window.Components.button({ variant: "outline", size: "xs", label: "Preview", icon: "eye", onclick: `UI.showToast('Preview loaded.', 'info')` })}
                ${window.Components.button({ variant: "outline", size: "xs", label: "Download", icon: "download", onclick: `UI.showToast('Downloading document...', 'success')` })}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  };

  // 7. Downloads Tab Content
  const renderDownloads = () => {
    return renderDocuments();
  };

  // 8. Support Tab Content
  const renderSupport = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">My Support Tickets</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "File Ticket", icon: "plus", onclick: "UI.triggerPartnerCreateTicket()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Ticket ID</th>
                <th class="p-3">Subject</th>
                <th class="p-3">Category</th>
                <th class="p-3">Priority</th>
                <th class="p-3">Status</th>
                <th class="p-3">Created Date</th>
                <th class="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              ${partnerTickets.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.subject}</td>
                  <td class="p-3">${item.category}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.priority === 'High' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 'bg-slate-100 text-slate-500 border-slate-200'}">${item.priority}</span>
                  </td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${item.status}</span>
                  </td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.createdDate}</td>
                  <td class="p-3 text-right">
                    ${window.Components.button({ variant: "outline", size: "xs", label: "View Thread", onclick: `UI.showToast('Support thread logs synced in browser caches.', 'info')` })}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 9. Notifications Tab Content
  const renderNotifications = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Notifications & bulletins</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${partnerNotifications.map(item => `
            <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex flex-col gap-2">
              <div class="flex justify-between items-center">
                <span class="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 font-extrabold text-[8px] uppercase tracking-wider">${item.type}</span>
                <span class="text-[9px] text-slate-400 font-mono">${item.sentTime || "Recent"}</span>
              </div>
              <h4 class="text-xs font-extrabold text-slate-800 dark:text-slate-100">${item.title}</h4>
              <p class="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-semibold italic">"${item.message}"</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  };

  // 10. Profile Tab Content
  const renderProfile = () => {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left animate-fadeIn">
        <!-- Business details -->
        <div class="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Business & Partner Details</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            <div><span class="text-slate-400">Broker Full Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentPartner.ownerName}</span></div>
            <div><span class="text-slate-400">Brokerage Company:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentPartner.name}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentPartner.email}</span></div>
            <div><span class="text-slate-400">Mobile Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentPartner.mobile}</span></div>
            <div><span class="text-slate-400">Referrals Region Tier:</span> <span class="font-bold text-indigo-500 block mt-0.5 uppercase tracking-wider">${currentPartner.region}</span></div>
            <div><span class="text-slate-400">Partnership Code:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5 font-mono">${currentPartner.code}</span></div>
          </div>
          <div class="border-t border-slate-100 dark:border-slate-800 pt-4 flex gap-2">
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Partner Details", onclick: "UI.showToast('Partner business settings saved.', 'success')" })}
          </div>
        </div>

        <!-- Change Password form -->
        <div class="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Change Password</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "partner-pwd-old", type: "password", label: "Current Password", placeholder: "••••••••", required: true })}
            ${window.Components.textInput({ id: "partner-pwd-new", type: "password", label: "New Password", placeholder: "••••••••", required: true })}
          </div>
          ${window.Components.button({ variant: "outline", size: "sm", label: "Update Password", onclick: "UI.showToast('Password updated successfully.', 'success')" })}
        </div>
      </div>
    `;
  };

  // Compile Tab Content HTML based on selection
  let tabHtml = "";
  switch (currentTab) {
    case "dashboard": tabHtml = renderDashboard(); break;
    case "leads": tabHtml = renderLeads(); break;
    case "add-lead": tabHtml = renderAddLead(); break;
    case "commission": tabHtml = renderCommission(); break;
    case "performance": tabHtml = renderPerformance(); break;
    case "documents": tabHtml = renderDocuments(); break;
    case "downloads": tabHtml = renderDownloads(); break;
    case "support": tabHtml = renderSupport(); break;
    case "notifications": tabHtml = renderNotifications(); break;
    case "profile": tabHtml = renderProfile(); break;
    default: tabHtml = renderDashboard(); break;
  }

  // Header Title mapping
  const titles = {
    dashboard: "Channel Partner Workspace Overview",
    leads: "Referred Leads Catalog",
    "add-lead": "Add Referral Lead Opportunity",
    commission: "Commission Settlements Report",
    performance: "Referrals Performance Metrics",
    documents: "Corporate manuals & guides",
    downloads: "Referral templates & brochures",
    support: "Help Desk Support Desk",
    notifications: "Zonal Announcements",
    profile: "My Partner Profile"
  };

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Channel Partner Portal</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">${titles[currentTab] || "Channel Partner Dashboard"}</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Logged in partner: <span class="font-extrabold text-slate-700 dark:text-slate-305">${currentPartner.name || "Broker"}</span></p>
      </div>

      <!-- Tab Content HTML -->
      ${tabHtml}

      <!-- Mount modals -->
      <div id="partner-modal-mount"></div>
    </div>
  `;
};
