/*
  =========================================
  LEARNOVA FRANCHISE HUB - INVESTOR DASHBOARD
  =========================================
  Personalized investor workspace compiling capital investments, monthly dividends sharing, withdrawals desk, and support.
*/

window.Pages = window.Pages || {};

window.Pages.investorDashboard = function({
  currentTab = "dashboard",
  investorInvestments = [],
  investorWithdrawals = [],
  investorReports = [],
  investorDocuments = [],
  investorTickets = [],
  investorNotifications = [],
  currentInvestor = {}
} = {}) {
  // 1. Dashboard Tab Content
  const renderDashboard = () => {
    // KPI metrics calculations
    const totalInvestment = "₹1.50 Cr";
    const activeInvestments = investorInvestments.length;
    const monthlyShare = "₹75,000";
    const totalEarned = "₹3.75 L";
    const pendingWithdrawal = "₹50,000";
    const notificationsCount = investorNotifications.length;

    const kpisHtml = `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
        ${window.Components.kpiCard({ title: "Total Capital", value: totalInvestment, growth: "Strategic bonds", icon: "trending-up", positive: true })}
        ${window.Components.kpiCard({ title: "Active Bonds", value: activeInvestments.toString(), growth: "Zonal safe", icon: "award", positive: true })}
        ${window.Components.kpiCard({ title: "Monthly Share", value: monthlyShare, growth: "Royalty split", icon: "indian-rupee", positive: true })}
        ${window.Components.kpiCard({ title: "Total Earned", value: totalEarned, growth: "Dividends paid", icon: "check-circle", positive: true })}
        ${window.Components.kpiCard({ title: "Pending Cashout", value: pendingWithdrawal, growth: "Withdrawals", icon: "clock", positive: true })}
        ${window.Components.kpiCard({ title: "Alerts bulletins", value: notificationsCount.toString(), growth: "Recent updates", icon: "bell", positive: true })}
      </div>
    `;

    // Investment Overview Widget
    const investOverviewHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("trending-up", "w-4 h-4 text-blue-500")} Active Capital Bonds Overview
        </h3>
        <div class="flex flex-col gap-2.5">
          <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between">
            <div>
              <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">Adyar Regional Center Expansion Bond</h4>
              <p class="text-[10px] text-slate-400 mt-0.5">Model: Franchise Protection FOFO • ROI: 12% Per Annum</p>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[8px] font-black border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">Active</span>
          </div>
        </div>
      </div>
    `;

    // Recent Transactions Widget
    const recentTxHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("activity", "w-4 h-4 text-indigo-500")} Recent Transactions Ledger
        </h3>
        <div class="flex flex-col gap-2">
          ${investorWithdrawals.slice(0, 3).map(w => `
            <div class="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs font-semibold">
              <div>
                <span class="font-bold text-slate-800 dark:text-slate-200">Capital Cashout: ${w.reqId}</span>
                <span class="text-[9px] text-slate-400 block mt-0.5">Dispatched date: ${w.date}</span>
              </div>
              <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${w.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${w.status}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Upcoming Payouts
    const payoutHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("calendar", "w-4 h-4 text-emerald-500")} Upcoming Dividends Payout
        </h3>
        <div class="flex flex-col gap-2 bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3">
          <div class="flex justify-between items-center text-[10px] text-slate-400">
            <span>Dividend Due Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200 font-mono">2026-07-05</span>
          </div>
          <div class="flex justify-between items-center text-[10px] text-slate-400">
            <span>Expected Share:</span> <span class="font-bold text-emerald-600">₹75,000</span>
          </div>
        </div>
        <div class="text-[10px] text-slate-450 text-center font-bold">Payout settled directly to ICICI Bank.</div>
      </div>
    `;

    // SVG Revenue chart
    const revChartHtml = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly revenue generated sharing dividends ratio trends",
      height: 110
    });

    // Recent Notifications
    const noticesHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("bell", "w-4 h-4 text-amber-500")} Recent Alerts
        </h3>
        <div class="flex flex-col gap-2.5">
          ${investorNotifications.slice(0, 2).map(n => `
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

    // Quick Actions
    const quickActionsHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("zap", "w-4 h-4 text-purple-500")} Investor Shortcuts
        </h3>
        <div class="grid grid-cols-2 gap-2">
          ${window.Components.button({ variant: "outline", size: "sm", label: "Request Cashout", icon: "credit-card", onclick: "UI.setInvestorDashboardTab('withdrawals')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Financial Reports", icon: "file-text", onclick: "UI.setInvestorDashboardTab('reports')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Bonds Documents", icon: "folder", onclick: "UI.setInvestorDashboardTab('documents')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Raise Ticket", icon: "life-buoy", onclick: "UI.setInvestorDashboardTab('support')" })}
        </div>
      </div>
    `;

    return `
      ${kpisHtml}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
        <div class="lg:col-span-2 flex flex-col gap-6">
          ${investOverviewHtml}
          ${recentTxHtml}
          ${revChartHtml}
        </div>
        <div class="flex flex-col gap-6">
          ${payoutHtml}
          ${noticesHtml}
          ${quickActionsHtml}
        </div>
      </div>
    `;
  };

  // 2. My Investments Tab
  const renderInvestments = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Active Capital Investment Bonds</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Bond ID</th>
                <th class="p-3">Investment Amount</th>
                <th class="p-3">Investment Type</th>
                <th class="p-3">Zonal Location</th>
                <th class="p-3">Expected ROI</th>
                <th class="p-3">Bonds Status</th>
                <th class="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              ${investorInvestments.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">₹${item.amount.toLocaleString()}</td>
                  <td class="p-3">${item.investorType}</td>
                  <td class="p-3 text-slate-500">${item.city || "Chennai"}</td>
                  <td class="p-3 font-mono text-emerald-600 font-extrabold">12% Per Annum</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>
                  </td>
                  <td class="p-3 text-right">
                    ${window.Components.button({ variant: "outline", size: "xs", label: "Bond PDF", icon: "download", onclick: `UI.showToast('Downloading bond certificate scan copy...', 'success')` })}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 3. Revenue Sharing Tab
  const renderRevenue = () => {
    // Trend chart SVG placeholder
    const trendChart = window.Components.chartPlaceholder({
      type: "line",
      title: "Consolidated monthly revenue dividends splits distribution chart",
      height: 110
    });

    return `
      <div class="flex flex-col gap-6 text-left animate-fadeIn">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Monthly Dividends</span>
            <span class="text-2xl font-black text-slate-850 dark:text-slate-100 block mt-1">₹75,000</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Total Revenue Earned</span>
            <span class="text-2xl font-black text-slate-850 dark:text-slate-100 block mt-1">₹3,75,000</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Target ROI Ratio</span>
            <span class="text-2xl font-black text-emerald-600 block mt-1">12%</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Zonal Share splits</span>
            <span class="text-2xl font-black text-indigo-500 block mt-1">1.5%</span>
          </div>
        </div>

        ${trendChart}

        <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50">
          <div class="p-4 border-b border-slate-100 dark:border-slate-800">
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Revenue Sharing settlements history</h3>
          </div>
          <div class="p-3 text-[11px] text-slate-500 font-semibold flex flex-col gap-2.5">
            <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between">
              <span>Monthly Dividends Share splits (June 2026)</span> <span class="font-bold">₹75,000</span> <span class="text-emerald-600 font-extrabold">Paid (ICICI Bank *556677)</span>
            </div>
            <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between">
              <span>Monthly Dividends Share splits (May 2026)</span> <span class="font-bold">₹75,000</span> <span class="text-emerald-600 font-extrabold">Paid (ICICI Bank *556677)</span>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // 4. Withdrawals Tab Content
  const renderWithdrawals = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Capital Withdrawal Requests</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "Request Cashout", icon: "plus", onclick: "UI.triggerInvestorCreateWithdrawal()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Req ID</th>
                <th class="p-3">Date</th>
                <th class="p-3">Withdrawal Amount</th>
                <th class="p-3">Payment status</th>
              </tr>
            </thead>
            <tbody>
              ${investorWithdrawals.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.reqId}</td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.date}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">₹${item.amount.toLocaleString()}</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${item.status}</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 5. Reports Tab Content
  const renderReports = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Financial Audits and Dividend Reports</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${investorReports.map(item => `
            <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="text-indigo-500">${window.Helpers.icon("file-text", "w-6 h-6")}</div>
                <div>
                  <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">${item.name}</h4>
                  <p class="text-[10px] text-slate-400 mt-0.5">Financial audits • Format: ${item.fileType}</p>
                </div>
              </div>
              ${window.Components.button({ variant: "outline", size: "sm", label: "Download Excel", icon: "download", onclick: `UI.showToast('Downloading financial audit Excel spreadsheet...', 'success')` })}
            </div>
          `).join("")}
        </div>
      </div>
    `;
  };

  // 6. Documents Tab Content
  const renderDocuments = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Bond Certificates & Agreements Repository</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${investorDocuments.map(item => `
            <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="text-indigo-500">${window.Helpers.icon("folder", "w-6 h-6")}</div>
                <div>
                  <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">${item.name}</h4>
                  <p class="text-[10px] text-slate-400 mt-0.5">Bonds agreements • Format: ${item.fileType}</p>
                </div>
              </div>
              <div class="flex gap-2">
                ${window.Components.button({ variant: "outline", size: "xs", label: "Preview", icon: "eye", onclick: `UI.showToast('Agreement preview loaded.', 'info')` })}
                ${window.Components.button({ variant: "outline", size: "xs", label: "Download PDF", icon: "download", onclick: `UI.showToast('Downloading document PDF...', 'success')` })}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  };

  // 7. Support Tab Content
  const renderSupport = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">My Support Tickets</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "File Ticket", icon: "plus", onclick: "UI.triggerInvestorCreateTicket()" })}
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
              ${investorTickets.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.subject}</td>
                  <td class="p-3">${item.category}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.priority === 'High' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 'bg-slate-100 text-slate-500 border-slate-200'}">${item.priority}</span>
                  </td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>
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

  // 8. Notifications Tab Content
  const renderNotifications = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Notifications & Bulletins</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${investorNotifications.map(item => `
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

  // 9. Profile Tab Content
  const renderProfile = () => {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left animate-fadeIn">
        <!-- Personal credentials -->
        <div class="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Investor Personal & Bank Details</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            <div><span class="text-slate-400">Investor Full Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentInvestor.ownerName}</span></div>
            <div><span class="text-slate-400">Capital Organization:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentInvestor.name}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentInvestor.email}</span></div>
            <div><span class="text-slate-400">Mobile Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentInvestor.mobile}</span></div>
            <div><span class="text-slate-400">Investor Category:</span> <span class="font-bold text-indigo-500 block mt-0.5 uppercase tracking-wider">${currentInvestor.investorType}</span></div>
            <div><span class="text-slate-400">PAN Document:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5 font-mono">AAAPS1234K (KYC Verified)</span></div>
          </div>
          <div class="border-t border-slate-100 dark:border-slate-800 pt-4 flex gap-2">
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Profile Info", onclick: "UI.showToast('Investor details updated.', 'success')" })}
          </div>
        </div>

        <!-- Change Password form -->
        <div class="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Change Password</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "investor-pwd-old", type: "password", label: "Current Password", placeholder: "••••••••", required: true })}
            ${window.Components.textInput({ id: "investor-pwd-new", type: "password", label: "New Password", placeholder: "••••••••", required: true })}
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
    case "investments": tabHtml = renderInvestments(); break;
    case "revenue": tabHtml = renderRevenue(); break;
    case "withdrawals": tabHtml = renderWithdrawals(); break;
    case "reports": tabHtml = renderReports(); break;
    case "documents": tabHtml = renderDocuments(); break;
    case "notifications": tabHtml = renderNotifications(); break;
    case "support": tabHtml = renderSupport(); break;
    case "profile": tabHtml = renderProfile(); break;
    default: tabHtml = renderDashboard(); break;
  }

  // Header Title mapping
  const titles = {
    dashboard: "Investor Portfolio Dashboard Overview",
    investments: "My Strategic Capital Bonds",
    revenue: "Consolidated Revenue Sharing Dividends",
    withdrawals: "Withdrawal Requests Desk",
    reports: "Audit & Dividend Reports Directory",
    documents: "My Investment Agreements & Bond Scans",
    notifications: "Zonal Announcements",
    support: "Help Desk Support Desk",
    profile: "My Investor Profile"
  };

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Investor Portal Dashboard</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">${titles[currentTab] || "Investor Dashboard"}</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Logged in approved investor: <span class="font-extrabold text-slate-700 dark:text-slate-305">${currentInvestor.name || "Investor"}</span></p>
      </div>

      <!-- Tab Content HTML -->
      ${tabHtml}

      <!-- Mount modals -->
      <div id="investor-modal-mount"></div>
    </div>
  `;
};
