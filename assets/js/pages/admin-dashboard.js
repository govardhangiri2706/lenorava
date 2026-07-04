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
      ${window.Components.kpiCard({ title: "Franchise Enquiries", value: "0", growth: "No data yet", icon: "message-square", positive: true })}
      ${window.Components.kpiCard({ title: "Active Franchise Partners", value: "0", growth: "No data yet", icon: "briefcase", positive: true })}
      ${window.Components.kpiCard({ title: "Channel Partners", value: "0", growth: "No data yet", icon: "users", positive: true })}
      ${window.Components.kpiCard({ title: "Active Branches", value: "0", growth: "No data yet", icon: "git-branch", positive: true })}
      ${window.Components.kpiCard({ title: "Student Admissions", value: "0", growth: "No data yet", icon: "graduation-cap", positive: true })}
      ${window.Components.kpiCard({ title: "Monthly Collections", value: "₹0", growth: "No data yet", icon: "indian-rupee", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Approvals", value: "0", growth: "No data yet", icon: "clock", positive: true })}
      ${window.Components.kpiCard({ title: "Agreements", value: "0", growth: "No data yet", icon: "file-text", positive: true })}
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
        body: `<div class="flex h-48 items-center justify-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 text-center text-xs text-slate-400">No analytics data available yet.</div>`
      })}
      ${window.Components.card({
        title: "Franchise Expansion Locations",
        body: `<div class="flex h-48 items-center justify-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 text-center text-xs text-slate-400">No analytics data available yet.</div>`
      })}
      ${window.Components.card({
        title: "Monthly Revenue Trends",
        body: `<div class="flex h-48 items-center justify-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 text-center text-xs text-slate-400">No analytics data available yet.</div>`
      })}
      ${window.Components.card({
        title: "Applications Distribution",
        body: `<div class="flex h-48 items-center justify-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 text-center text-xs text-slate-400">No analytics data available yet.</div>`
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
              <tr>
                <td colspan="5" class="p-6 text-center text-xs text-slate-400">No registration records available yet.</td>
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
          <div class="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 p-4 text-center text-xs text-slate-400">
            No notifications available yet.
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
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-500/10 text-slate-600 uppercase tracking-wide">Pending</span>
          </div>
          <div class="flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span class="text-slate-400">Cloud Storage Usage:</span>
              <span class="font-bold text-slate-800 dark:text-slate-200">0 GB / 0 GB</span>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-400">Pending Tasks Queue:</span>
            <span class="font-bold text-slate-800 dark:text-slate-200">0 Job Threads</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-400">System Hub Version:</span>
            <span class="font-mono text-slate-400">Not available</span>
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
        <div class="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 p-4 text-center text-xs text-slate-400">
          No recent activity to display yet.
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
