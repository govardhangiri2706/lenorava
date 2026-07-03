/*
  =========================================
  LEARNOVA FRANCHISE HUB - ADMIN DASHBOARD
  =========================================
  Super Administrator management home console workspace compiling KPI stats, SVG graphs, and logs.
*/

window.Pages = window.Pages || {};

window.Pages.adminDashboard = function() {
  // 1. KPI Stats Grid (Using window.Components.kpiCard)
  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Franchise Enquiries", value: "142 Leads", growth: "+14.2%", icon: "message-square", positive: true })}
      ${window.Components.kpiCard({ title: "Active Franchise Partners", value: "38 Centers", growth: "+8.2%", icon: "briefcase", positive: true })}
      ${window.Components.kpiCard({ title: "Channel Partners", value: "112 Agents", growth: "+18.1%", icon: "users", positive: true })}
      ${window.Components.kpiCard({ title: "Active Branches", value: "42 Units", growth: "+12.4%", icon: "git-branch", positive: true })}
      ${window.Components.kpiCard({ title: "Student Admissions", value: "4,924 Enrolled", growth: "+10.9%", icon: "graduation-cap", positive: true })}
      ${window.Components.kpiCard({ title: "Monthly Collections", value: "₹18.4 Lakhs", growth: "+15.3%", icon: "indian-rupee", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Approvals", value: "6 Requests", growth: "-5.0%", icon: "clock", positive: true })}
      ${window.Components.kpiCard({ title: "Agreements", value: "34 Active", growth: "4 Pending Renewal", icon: "file-text", positive: true })}
    </div>
  `;

  // 2. Quick Actions Panel
  const quickActionsHtml = `
    ${window.Components.card({
      title: "Quick Action Controls",
      body: `
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          ${window.Components.button({ variant: "primary", size: "sm", label: "Approve Applications", icon: "check-square", onclick: "UI.navigateTo('admin-approval-engine')", fullWidth: true })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Create User Account", icon: "user-plus", onclick: "UI.showToast('Redirecting to create user module...', 'success')", fullWidth: true })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Manage Franchisees", icon: "briefcase", onclick: "UI.navigateTo('franchise-partners')", fullWidth: true })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Manage Students", icon: "graduation-cap", onclick: "UI.navigateTo('students')", fullWidth: true })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Manage Investors", icon: "trending-up", onclick: "UI.navigateTo('investor-status')", fullWidth: true })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Manage Partners", icon: "users", onclick: "UI.navigateTo('channel-partner-status')", fullWidth: true })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Generate CRM Reports", icon: "file-text", onclick: "UI.showToast('Compiling analytical reports exports...', 'success')", fullWidth: true })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "View Support Tickets", icon: "help-circle", onclick: "UI.showToast('Support Tickets dashboard placeholder...', 'success')", fullWidth: true })}
        </div>
      `
    })}
  `;

  // 3. Analytics Section (Using window.Components.chartPlaceholder)
  const analyticsHtml = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      ${window.Components.card({
        title: "Student Admissions Growth",
        body: window.Components.chartPlaceholder({ type: "area", title: "Monthly Student Admissions Pipeline (Cumulative)", height: 200 })
      })}
      ${window.Components.card({
        title: "Franchise Expansion Locations",
        body: window.Components.chartPlaceholder({ type: "bar", title: "Franchise Zonal Centers Count by Territory", height: 200 })
      })}
      ${window.Components.card({
        title: "Monthly Revenue Trends",
        body: window.Components.chartPlaceholder({ type: "line", title: "Franchise Royalty Fees vs Course Subscriptions (₹)", height: 200 })
      })}
      ${window.Components.card({
        title: "Applications Distribution",
        body: window.Components.chartPlaceholder({ type: "pie", title: "Admissions & Partnership Review Queue breakdown", height: 200 })
      })}
    </div>
  `;

  // 4. Recent Applications Table
  const recentAppsHtml = `
    ${window.Components.card({
      title: "Latest Registration Records",
      headerActions: window.Components.button({ variant: "outline", size: "xs", label: "View Workspace", onclick: "UI.navigateTo('admin-approval-engine')" }),
      body: `
        <div class="overflow-x-auto text-left">
          <table class="w-full border-collapse text-left text-xs">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/50 dark:border-slate-800/50 text-slate-400 font-bold uppercase tracking-widest text-[9px]">
                <th class="p-3">Ref Code</th>
                <th class="p-3">Applicant Name</th>
                <th class="p-3">Queue Type</th>
                <th class="p-3">Status</th>
                <th class="p-3 text-right font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-slate-100 dark:border-slate-800/60">
                <td class="p-3 font-bold font-mono text-slate-700 dark:text-slate-300">REG-2026-002</td>
                <td class="p-3 font-semibold text-slate-800 dark:text-slate-200">Subramanian K.</td>
                <td class="p-3 text-slate-400">Student Admissions</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider bg-amber-500/10 text-amber-600 border-amber-500/20">Pending</span></td>
                <td class="p-3 text-right text-slate-400">2026-06-26</td>
              </tr>
              <tr class="border-b border-slate-100 dark:border-slate-800/60">
                <td class="p-3 font-bold font-mono text-slate-700 dark:text-slate-300">APP-2026-002</td>
                <td class="p-3 font-semibold text-slate-800 dark:text-slate-200">L. Subramanian</td>
                <td class="p-3 text-slate-400">Franchise Expansion</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider bg-amber-500/10 text-amber-600 border-amber-500/20">Pending</span></td>
                <td class="p-3 text-right text-slate-400">2026-06-26</td>
              </tr>
              <tr class="border-b border-slate-100 dark:border-slate-800/60">
                <td class="p-3 font-bold font-mono text-slate-700 dark:text-slate-300">CP-2026-002</td>
                <td class="p-3 font-semibold text-slate-800 dark:text-slate-200">Latha Murthy</td>
                <td class="p-3 text-slate-400">Channel Partner</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider bg-amber-500/10 text-amber-600 border-amber-500/20">Pending</span></td>
                <td class="p-3 text-right text-slate-400">2026-06-26</td>
              </tr>
              <tr class="border-b border-slate-100 dark:border-slate-800/60">
                <td class="p-3 font-bold font-mono text-slate-700 dark:text-slate-300">INV-2026-002</td>
                <td class="p-3 font-semibold text-slate-800 dark:text-slate-200">Ramesh Kumar</td>
                <td class="p-3 text-slate-400">Capital Investor</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider bg-amber-500/10 text-amber-600 border-amber-500/20">Pending</span></td>
                <td class="p-3 text-right text-slate-400">2026-06-26</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    })}
  `;

  // 5. Notifications Panel
  const notificationsHtml = `
    ${window.Components.card({
      title: "Alert Notifications",
      body: `
        <div class="flex flex-col gap-3 text-left">
          <div class="flex gap-3 items-start border-b border-slate-100 dark:border-slate-800/60 pb-3">
            <div class="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 mt-0.5">${window.Helpers.icon("clock", "w-4 h-4")}</div>
            <div class="flex flex-col">
              <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Pending Approvals</span>
              <p class="text-[10px] text-slate-400 mt-0.5 leading-tight">4 applications are awaiting document vetting checklists checks.</p>
            </div>
          </div>
          <div class="flex gap-3 items-start border-b border-slate-100 dark:border-slate-800/60 pb-3">
            <div class="p-1.5 rounded-lg bg-red-500/10 text-red-600 mt-0.5">${window.Helpers.icon("alert-circle", "w-4 h-4")}</div>
            <div class="flex flex-col">
              <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Payment Alerts</span>
              <p class="text-[10px] text-slate-400 mt-0.5 leading-tight">Zonal Center Coimbatore has ₹18,400 royalty collection overdue.</p>
            </div>
          </div>
          <div class="flex gap-3 items-start">
            <div class="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 mt-0.5">${window.Helpers.icon("help-circle", "w-4 h-4")}</div>
            <div class="flex flex-col">
              <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Support Requests</span>
              <p class="text-[10px] text-slate-400 mt-0.5 leading-tight">A channel partner submitted ticket #TCK-294 regarding lead tracking.</p>
            </div>
          </div>
        </div>
      `
    })}
  `;

  // 6. System Health Card
  const systemHealthHtml = `
    ${window.Components.card({
      title: "System Parameters",
      body: `
        <div class="flex flex-col gap-4 text-xs text-left">
          <div class="flex items-center justify-between">
            <span class="text-slate-400">EspoCRM API Status:</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-600 uppercase tracking-wide">ONLINE / Healthy</span>
          </div>
          <div class="flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span class="text-slate-400">Cloud Storage Usage:</span>
              <span class="font-bold text-slate-800 dark:text-slate-200">24.5 GB / 100 GB</span>
            </div>
            <div class="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
              <div class="bg-blue-600 h-1.5 rounded-full" style="width: 24.5%;"></div>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-400">Pending Tasks Queue:</span>
            <span class="font-bold text-slate-800 dark:text-slate-200">8 Job Threads</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-400">System Hub Version:</span>
            <span class="font-mono text-slate-400">v2.4.0-stable</span>
          </div>
        </div>
      `
    })}
  `;

  // 7. Recent Activity Timeline
  const activityTimelineHtml = `
    ${window.Components.card({
      title: "Recent Audit Activities Logs",
      body: `
        <div class="relative pl-6 border-l border-slate-200 dark:border-slate-800 flex flex-col gap-6 text-left">
          
          <!-- Node 1 -->
          <div class="relative">
            <div class="absolute -left-9.5 top-0.5 w-6 h-6 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center border border-white dark:border-slate-900 shadow-md">
              ${window.Helpers.icon("user-plus", "w-3 h-3")}
            </div>
            <div class="flex flex-col">
              <span class="text-xs font-bold text-slate-800 dark:text-slate-200">New Student Registered</span>
              <span class="text-[10px] text-slate-400">10 mins ago &bull; Subramanian K. submitted admissions sheets</span>
            </div>
          </div>

          <!-- Node 2 -->
          <div class="relative">
            <div class="absolute -left-9.5 top-0.5 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-white dark:border-slate-900 shadow-md">
              ${window.Helpers.icon("check-circle", "w-3 h-3")}
            </div>
            <div class="flex flex-col">
              <span class="text-xs font-bold text-slate-800 dark:text-slate-200">Franchise Approved</span>
              <span class="text-[10px] text-slate-400">2 hours ago &bull; Ramanathan K. center details registered to EspoCRM</span>
            </div>
          </div>

          <!-- Node 3 -->
          <div class="relative">
            <div class="absolute -left-9.5 top-0.5 w-6 h-6 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center border border-white dark:border-slate-900 shadow-md">
              ${window.Helpers.icon("credit-card", "w-3 h-3")}
            </div>
            <div class="flex flex-col">
              <span class="text-xs font-bold text-slate-800 dark:text-slate-200">Royalty Payment Cleared</span>
              <span class="text-[10px] text-slate-400">4 hours ago &bull; ₹1.8 Lakhs payment synced with transaction ID #TXN-2940</span>
            </div>
          </div>

          <!-- Node 4 -->
          <div class="relative">
            <div class="absolute -left-9.5 top-0.5 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center border border-white dark:border-slate-900 shadow-md">
              ${window.Helpers.icon("file-text", "w-3 h-3")}
            </div>
            <div class="flex flex-col">
              <span class="text-xs font-bold text-slate-800 dark:text-slate-200">Investor Deeds Uploaded</span>
              <span class="text-[10px] text-slate-400">Yesterday &bull; Subbu Capital Group net worth certificate uploaded</span>
            </div>
          </div>

        </div>
      `
    })}
  `;

  // Compile final grid panels layout
  const contentHtml = `
    <div class="flex flex-col gap-6 text-left py-6 px-6 max-w-6xl w-full mx-auto">
      
      <!-- Top header layout -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex flex-col gap-1">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Management System Summary</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Learnova Franchise Command Center</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Operational performance, analytics metrics trends, and active onboarding pipelines.</p>
        </div>
      </div>

      <!-- Overview stats cards grid -->
      ${kpisHtml}

      <!-- Quick Action Controls card -->
      ${quickActionsHtml}

      <!-- Analytics Section charts -->
      ${analyticsHtml}

      <!-- Recent applications + Activity tracker split grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <!-- Left 8 columns: Recent Applications list -->
        <div class="lg:col-span-8 flex flex-col gap-6">
          ${recentAppsHtml}
          ${activityTimelineHtml}
        </div>

        <!-- Right 4 columns: Alerts and Health indicators -->
        <div class="lg:col-span-4 flex flex-col gap-6">
          ${notificationsHtml}
          ${systemHealthHtml}
        </div>

      </div>

    </div>
  `;

  return contentHtml;
};
