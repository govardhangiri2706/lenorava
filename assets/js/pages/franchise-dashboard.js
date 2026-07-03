/*
  =========================================
  LEARNOVA FRANCHISE HUB - FRANCHISE PORTAL
  =========================================
  Personalized franchise center partner workspace compiling student collections, trainer allocations, billing invoices, and support.
*/

window.Pages = window.Pages || {};

window.Pages.franchiseDashboard = function({
  currentTab = "dashboard",
  franchiseStudents = [],
  franchiseTrainers = [],
  franchiseInvoices = [],
  franchisePayouts = [],
  franchiseAnnouncements = [],
  currentFranchise = {}
} = {}) {
  // 1. Dashboard Tab Content
  const renderDashboard = () => {
    // KPI metrics calculations
    const totalStudents = franchiseStudents.length;
    const activeTrainers = franchiseTrainers.length;
    const activeBatches = "4 Batches";
    const monthlyRevenue = "₹2,50,000";
    const pendingInvoices = franchiseInvoices.filter(i => i.status === "Unpaid").length;
    const alertsCount = franchiseAnnouncements.length;

    const kpisHtml = `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
        ${window.Components.kpiCard({ title: "Enrolled Students", value: totalStudents.toString(), growth: "Local center", icon: "graduation-cap", positive: true })}
        ${window.Components.kpiCard({ title: "Active Trainers", value: activeTrainers.toString(), growth: "Class mentors", icon: "users", positive: true })}
        ${window.Components.kpiCard({ title: "Center Batches", value: activeBatches, growth: "Slot slots", icon: "activity", positive: true })}
        ${window.Components.kpiCard({ title: "Monthly Collection", value: monthlyRevenue, growth: "Student fees", icon: "indian-rupee", positive: true })}
        ${window.Components.kpiCard({ title: "Unpaid Invoices", value: pendingInvoices.toString(), growth: "Awaiting payment", icon: "clock", positive: true })}
        ${window.Components.kpiCard({ title: "Zonal Bulletins", value: alertsCount.toString(), growth: "Corporate alerts", icon: "bell", positive: true })}
      </div>
    `;

    // Revenue splits chart placeholder
    const chartHtml = window.Components.chartPlaceholder({
      type: "bar",
      title: "Consolidated monthly center fee collections split trend",
      height: 120
    });

    // Recent Students List
    const studentsHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("graduation-cap", "w-4 h-4 text-blue-500")} Newly Enrolled Candidates
        </h3>
        <div class="flex flex-col gap-2">
          ${franchiseStudents.slice(0, 3).map(s => `
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs font-semibold">
              <div>
                <span class="font-bold text-slate-800 dark:text-slate-200">${s.name}</span>
                <span class="text-[9px] text-slate-400 block mt-0.5">${s.course} • Batch: ${s.slot}</span>
              </div>
              <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${s.feeStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${s.feeStatus}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Active Batches Schedule
    const scheduleHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("calendar", "w-4 h-4 text-indigo-500")} Active Batch Slots Schedule
        </h3>
        <div class="flex flex-col gap-2 text-xs font-semibold text-slate-650 dark:text-slate-350">
          <div class="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex justify-between">
            <span>VR/AR Game Tech Slot (09:00 - 11:00)</span> <span class="font-bold text-blue-600 font-mono">Slot A</span>
          </div>
          <div class="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex justify-between">
            <span>Machine Learning Models (14:00 - 16:00)</span> <span class="font-bold text-blue-600 font-mono">Slot C</span>
          </div>
        </div>
      </div>
    `;

    // Recent Notifications
    const noticesHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("bell", "w-4 h-4 text-amber-500")} Zonal Announcements
        </h3>
        <div class="flex flex-col gap-2">
          ${franchiseAnnouncements.slice(0, 2).map(n => `
            <div class="flex items-start gap-2 border-b border-slate-100 dark:border-slate-800 pb-2 text-xs">
              <span class="text-blue-500 mt-0.5">${window.Helpers.icon("arrow-right-circle", "w-4 h-4")}</span>
              <div>
                <h4 class="font-bold text-slate-700 dark:text-slate-350">${n.title}</h4>
                <p class="text-[9px] text-slate-450 mt-0.5 font-mono">${n.sentTime || "Recent"}</p>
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
          ${window.Helpers.icon("zap", "w-4 h-4 text-purple-500")} Franchise Shortcuts
        </h3>
        <div class="grid grid-cols-2 gap-2">
          ${window.Components.button({ variant: "outline", size: "sm", label: "Create Invoice", icon: "plus-circle", onclick: "UI.setFranchiseDashboardTab('payments')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Fee Statements", icon: "file-text", onclick: "UI.setFranchiseDashboardTab('revenue')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Center Trainers", icon: "users", onclick: "UI.setFranchiseDashboardTab('trainers')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Raise Ticket", icon: "life-buoy", onclick: "UI.setFranchiseDashboardTab('support')" })}
        </div>
      </div>
    `;

    return `
      ${kpisHtml}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
        <div class="lg:col-span-2 flex flex-col gap-6">
          ${chartHtml}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${studentsHtml}
            ${scheduleHtml}
          </div>
        </div>
        <div class="flex flex-col gap-6">
          ${noticesHtml}
          ${quickActionsHtml}
        </div>
      </div>
    `;
  };

  // 2. Students Tab Content
  const renderStudents = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Enrolled Students Roster</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">User ID</th>
                <th class="p-3">Student Name</th>
                <th class="p-3">Email Address</th>
                <th class="p-3">Course Allocation</th>
                <th class="p-3">Batch Slot</th>
                <th class="p-3">Fee Status</th>
              </tr>
            </thead>
            <tbody>
              ${franchiseStudents.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.name}</td>
                  <td class="p-3">${item.email}</td>
                  <td class="p-3 text-slate-500">${item.course}</td>
                  <td class="p-3 font-mono text-indigo-500 font-bold">${item.slot}</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.feeStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${item.feeStatus}</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 3. Trainers Tab Content
  const renderTrainers = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Assigned Class Mentors & Trainers</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Trainer ID</th>
                <th class="p-3">Trainer Name</th>
                <th class="p-3">Email Address</th>
                <th class="p-3">Specialization Scope</th>
                <th class="p-3">Active Batches</th>
              </tr>
            </thead>
            <tbody>
              ${franchiseTrainers.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.name}</td>
                  <td class="p-3">${item.email}</td>
                  <td class="p-3 text-slate-500">${item.spec}</td>
                  <td class="p-3 font-mono font-bold">${item.batchesCount} Batches</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 4. Courses Tab Content
  const renderCourses = () => {
    // Standard course catalog mock
    const coursesList = [
      { code: "CRS-2026-A1", title: "Full Stack VR/AR Development with Unity", duration: "6 Months", level: "Intermediate", capacity: "20 Seats" },
      { code: "CRS-2026-A2", title: "Machine Learning Models and Deep Networks", duration: "6 Months", level: "Advanced", capacity: "25 Seats" }
    ];

    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Active Zonal Course Catalog</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Course Code</th>
                <th class="p-3">Course Title</th>
                <th class="p-3">Duration</th>
                <th class="p-3">Academic Level</th>
                <th class="p-3">Center Capacity</th>
              </tr>
            </thead>
            <tbody>
              ${coursesList.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.code}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.title}</td>
                  <td class="p-3">${item.duration}</td>
                  <td class="p-3 text-slate-500">${item.level}</td>
                  <td class="p-3 font-mono font-bold">${item.capacity}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 5. Payments Tab Content
  const renderPayments = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Student Collections Invoices</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "Create Student Invoice", icon: "plus", onclick: "UI.triggerFranchiseCreateInvoice()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Invoice ID</th>
                <th class="p-3">Candidate name</th>
                <th class="p-3">Invoice Amount</th>
                <th class="p-3">Due Date</th>
                <th class="p-3">Payment status</th>
              </tr>
            </thead>
            <tbody>
              ${franchiseInvoices.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.invoiceId}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.studentName}</td>
                  <td class="p-3 font-bold">₹${item.amount.toLocaleString()}</td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.dueDate}</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${item.status}</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 6. Revenue Tab Content
  const renderRevenue = () => {
    return `
      <div class="flex flex-col gap-6 text-left animate-fadeIn">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Center Total Billing</span>
            <span class="text-2xl font-black text-slate-850 dark:text-slate-100 block mt-1">₹5,00,000</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Franchise Share (50%)</span>
            <span class="text-2xl font-black text-blue-600 block mt-1">₹2,50,000</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Settled Payouts</span>
            <span class="text-2xl font-black text-emerald-600 block mt-1">₹2,00,000</span>
          </div>
        </div>

        <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50">
          <div class="p-4 border-b border-slate-100 dark:border-slate-800">
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Franchise Settlements Ledger</h3>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left">
              <thead>
                <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                  <th class="p-3">Reference ID</th>
                  <th class="p-3">Date</th>
                  <th class="p-3">Settlement amount</th>
                  <th class="p-3">Payout Status</th>
                </tr>
              </thead>
              <tbody>
                ${franchisePayouts.map(item => `
                  <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                    <td class="p-3 font-mono font-bold">${item.refId}</td>
                    <td class="p-3 font-mono text-[10px] text-slate-450">${item.date}</td>
                    <td class="p-3 font-bold text-slate-800 dark:text-slate-100">₹${item.amount.toLocaleString()}</td>
                    <td class="p-3 align-middle">
                      <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  };

  // 7. Documents Tab Content
  const renderDocuments = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Franchise Center Agreements & Certification Scans</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="text-indigo-500">${window.Helpers.icon("folder", "w-6 h-6")}</div>
              <div>
                <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">Learnova Franchise Center Agreement Contract.pdf</h4>
                <p class="text-[10px] text-slate-400 mt-0.5">Agreement Scan • Size: 2.1 MB</p>
              </div>
            </div>
            ${window.Components.button({ variant: "outline", size: "sm", label: "Download Agreement", icon: "download", onclick: `UI.showToast('Downloading franchise agreement scan PDF...', 'success')` })}
          </div>
        </div>
      </div>
    `;
  };

  // 8. Reports Tab Content
  const renderReports = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Audits & Performance Reports</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="text-indigo-500">${window.Helpers.icon("file-text", "w-6 h-6")}</div>
              <div>
                <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">Adyar Center Batch Occupancy Ratios June 2026.xlsx</h4>
                <p class="text-[10px] text-slate-400 mt-0.5">Franchise Audit • Size: 110 KB</p>
              </div>
            </div>
            ${window.Components.button({ variant: "outline", size: "sm", label: "Download Excel", icon: "download", onclick: `UI.showToast('Downloading batch occupancy ratios spreadsheet...', 'success')` })}
          </div>
        </div>
      </div>
    `;
  };

  // 9. Support Tab Content
  const renderSupport = () => {
    // Mock local tickets log
    const supportTickets = [
      { ticketId: "TKT-2026-009", subject: "Commission Settlement Discrepancy June", priority: "Medium", status: "Open", date: "2026-06-27" }
    ];

    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">My Help Desk Support Tickets</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "File Ticket", icon: "plus", onclick: "UI.triggerFranchiseCreateTicket()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Ticket ID</th>
                <th class="p-3">Subject</th>
                <th class="p-3">Priority</th>
                <th class="p-3">Status</th>
                <th class="p-3">Filing Date</th>
              </tr>
            </thead>
            <tbody>
              ${supportTickets.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.ticketId}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.subject}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-slate-100 text-slate-500 border-slate-200">${item.priority}</span>
                  </td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>
                  </td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.date}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 10. Notifications Tab Content
  const renderNotifications = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Announcements & bulletins</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${franchiseAnnouncements.map(item => `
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

  // 11. Profile Tab Content
  const renderProfile = () => {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left animate-fadeIn">
        <!-- Personal credentials -->
        <div class="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Franchise Center owner Details</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            <div><span class="text-slate-400">Franchise Owner:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentFranchise.ownerName}</span></div>
            <div><span class="text-slate-400">Zonal Center Code:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5 font-mono">${currentFranchise.code}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentFranchise.email}</span></div>
            <div><span class="text-slate-400">Mobile Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentFranchise.mobile}</span></div>
            <div><span class="text-slate-400">Center Location:</span> <span class="font-bold text-indigo-500 block mt-0.5 uppercase tracking-wider">${currentFranchise.city}</span></div>
          </div>
          <div class="border-t border-slate-100 dark:border-slate-800 pt-4 flex gap-2">
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Profile Info", onclick: "UI.showToast('Franchise details saved.', 'success')" })}
          </div>
        </div>

        <!-- Change Password form -->
        <div class="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Change Password</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "franchise-pwd-old", type: "password", label: "Current Password", placeholder: "••••••••", required: true })}
            ${window.Components.textInput({ id: "franchise-pwd-new", type: "password", label: "New Password", placeholder: "••••••••", required: true })}
          </div>
          ${window.Components.button({ variant: "outline", size: "sm", label: "Update Password", onclick: "UI.showToast('Password updated successfully.', 'success')" })}
        </div>
      </div>
    `;
  };

  // 12. Settings Tab Content
  const renderSettings = () => {
    return `
      <div class="glass-panel p-6 rounded-3xl text-left animate-fadeIn flex flex-col gap-4">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Center Preferences</h3>
        <div class="flex flex-col gap-3">
          <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between">
            <div>
              <h4 class="text-xs font-bold text-slate-800 dark:text-slate-205">Batch Slot Preference: Weekend mornings (09:00 - 13:00)</h4>
              <p class="text-[9px] text-slate-400 mt-0.5 font-bold">Lock slot slots slots</p>
            </div>
            <input type="checkbox" class="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" checked>
          </div>
        </div>
        <div class="flex justify-end pt-2">
          ${window.Components.button({ variant: "primary", size: "sm", label: "Save Center Preferences", onclick: "UI.showToast('Franchise center preferences saved.', 'success')" })}
        </div>
      </div>
    `;
  };

  // Compile Tab Content HTML based on selection
  let tabHtml = "";
  switch (currentTab) {
    case "dashboard": tabHtml = renderDashboard(); break;
    case "students": tabHtml = renderStudents(); break;
    case "trainers": tabHtml = renderTrainers(); break;
    case "courses": tabHtml = renderCourses(); break;
    case "payments": tabHtml = renderPayments(); break;
    case "revenue": tabHtml = renderRevenue(); break;
    case "documents": tabHtml = renderDocuments(); break;
    case "reports": tabHtml = renderReports(); break;
    case "support": tabHtml = renderSupport(); break;
    case "notifications": tabHtml = renderNotifications(); break;
    case "profile": tabHtml = renderProfile(); break;
    case "settings": tabHtml = renderSettings(); break;
    default: tabHtml = renderDashboard(); break;
  }

  // Header Title mapping
  const titles = {
    dashboard: "Franchise Center Dashboard Overview",
    students: "Center Enrolled Candidates",
    trainers: "Center Mentors & Trainers",
    courses: "Platform Course Catalog",
    payments: "Student Collections Invoices",
    revenue: "Consolidated Revenue Settlements",
    documents: "Agreements Repository",
    reports: "Audit & Occupancy Reports",
    support: "Help Desk Support Desk",
    notifications: "Zonal Announcements",
    profile: "Center Owner Profile",
    settings: "Franchise Center Settings"
  };

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Franchise Center Workspace</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">${titles[currentTab] || "Franchise Dashboard"}</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Logged in center partner: <span class="font-extrabold text-slate-700 dark:text-slate-300">${currentFranchise.name || "Adyar Franchise"}</span></p>
      </div>

      <!-- Tab Content HTML -->
      ${tabHtml}

      <!-- Mount modals -->
      <div id="franchise-modal-mount"></div>
    </div>
  `;
};
