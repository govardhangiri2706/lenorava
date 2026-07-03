/*
  =========================================
  LEARNOVA FRANCHISE HUB - STUDENT DASHBOARD
  =========================================
  Personalized student workspace compiling courses progress, assignment submissions, payments history, certificates, and tickets.
*/

window.Pages = window.Pages || {};

window.Pages.studentDashboard = function({
  currentTab = "dashboard",
  studentCourses = [],
  studentAssignments = [],
  studentCertificates = [],
  studentPayments = [],
  studentTickets = [],
  studentDownloads = [],
  studentNotifications = [],
  currentStudent = {}
} = {}) {
  // 1. Dashboard Tab Content
  const renderDashboard = () => {
    // KPI metrics
    const activeCourses = studentCourses.filter(c => c.status === "Active").length;
    const completedCourses = studentCourses.filter(c => c.status === "Completed").length;
    const pendingAssignments = studentAssignments.filter(a => a.status === "Pending").length;
    const attendance = "92%";
    const certsEarned = studentCertificates.length;
    const notificationsCount = studentNotifications.length;

    const kpisHtml = `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
        ${window.Components.kpiCard({ title: "Active Courses", value: activeCourses.toString(), growth: "In Progress", icon: "book-open", positive: true })}
        ${window.Components.kpiCard({ title: "Completed Courses", value: completedCourses.toString(), growth: "Archived", icon: "check-circle", positive: true })}
        ${window.Components.kpiCard({ title: "Pending Tasks", value: pendingAssignments.toString(), growth: "Action required", icon: "clipboard", positive: pendingAssignments === 0 })}
        ${window.Components.kpiCard({ title: "Attendance Rate", value: attendance, growth: "SLA target > 85%", icon: "calendar", positive: true })}
        ${window.Components.kpiCard({ title: "Certs Earned", value: certsEarned.toString(), growth: "PDF format", icon: "award", positive: true })}
        ${window.Components.kpiCard({ title: "Notifications", value: notificationsCount.toString(), growth: "Recent updates", icon: "bell", positive: true })}
      </div>
    `;

    // Upcoming Classes Widget
    const upcomingHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("calendar", "w-4 h-4 text-blue-500")} Upcoming Live Classes
        </h3>
        <div class="flex flex-col gap-2.5">
          <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center justify-between">
            <div>
              <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">VR STEM Science Lab - Session 8</h4>
              <p class="text-[10px] text-slate-400 mt-0.5">Tomorrow at 10:00 AM • Trainer: Dr. Raghavan</p>
            </div>
            ${window.Components.button({ variant: "primary", size: "xs", label: "Join Class", onclick: "UI.showToast('Class session is not live yet.', 'info')" })}
          </div>
          <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
            <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">AI & Neural Networks - Guest Lecture</h4>
            <p class="text-[10px] text-slate-400 mt-0.5">July 02, 02:00 PM • Trainer: Prof. S. Joshi</p>
          </div>
        </div>
      </div>
    `;

    // Recent Notifications Widget
    const noticesHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("bell", "w-4 h-4 text-indigo-500")} Recent Bulletins
        </h3>
        <div class="flex flex-col gap-2.5">
          ${studentNotifications.slice(0, 3).map(n => `
            <div class="flex items-start gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-2">
              <span class="text-blue-500 mt-0.5">${window.Helpers.icon("arrow-right-circle", "w-4 h-4")}</span>
              <div>
                <h4 class="text-xs font-bold text-slate-700 dark:text-slate-350">${n.title}</h4>
                <p class="text-[10px] text-slate-400 mt-0.5">${n.sentTime || "Recent"}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Recent Payments Widget
    const payWidgetHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("credit-card", "w-4 h-4 text-emerald-500")} Fee Payments Overview
        </h3>
        <div class="flex flex-col gap-2 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-3">
          <div class="flex justify-between items-center text-[10px] text-slate-400">
            <span>Course Fee:</span> <span class="font-bold text-slate-800 dark:text-slate-200">₹45,000</span>
          </div>
          <div class="flex justify-between items-center text-[10px] text-slate-400">
            <span>Status:</span> <span class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 font-extrabold text-[8px] uppercase">Fully Paid</span>
          </div>
        </div>
        <div class="text-[10px] text-slate-400 text-center font-bold">No outstanding payments due.</div>
      </div>
    `;

    // Radial Progress Widget
    const progressWidgetHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 shadow-sm text-center">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest self-start flex items-center gap-1.5">
          ${window.Helpers.icon("activity", "w-4 h-4 text-purple-500")} Training Progress Ratio
        </h3>
        <div class="relative w-28 h-28 flex items-center justify-center">
          <svg class="w-full h-full transform -rotate-95" viewBox="0 0 36 36">
            <path class="text-slate-100 dark:text-slate-800" stroke-width="2.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path class="text-blue-600" stroke-width="2.5" stroke-dasharray="72, 100" stroke-linecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <div class="absolute flex flex-col items-center">
            <span class="text-xl font-black text-slate-800 dark:text-slate-100">72%</span>
            <span class="text-[8px] text-slate-400 uppercase tracking-widest font-black">Completed</span>
          </div>
        </div>
        <span class="text-[10px] text-slate-400 font-bold">Learning Hours Logged: 38.5 Hours</span>
      </div>
    `;

    // Quick Actions
    const quickActionsHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("zap", "w-4 h-4 text-amber-500")} Student Shortcuts
        </h3>
        <div class="grid grid-cols-2 gap-2">
          ${window.Components.button({ variant: "outline", size: "sm", label: "Upload Task", icon: "upload", onclick: "UI.setStudentDashboardTab('assignments')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "File Ticket", icon: "life-buoy", onclick: "UI.setStudentDashboardTab('support')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Downloads Manual", icon: "download", onclick: "UI.setStudentDashboardTab('downloads')" })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Fee Receipts", icon: "credit-card", onclick: "UI.setStudentDashboardTab('payments')" })}
        </div>
      </div>
    `;

    return `
      ${kpisHtml}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
        <div class="lg:col-span-2 flex flex-col gap-6">
          ${upcomingHtml}
          ${noticesHtml}
        </div>
        <div class="flex flex-col gap-6">
          ${progressWidgetHtml}
          ${payWidgetHtml}
          ${quickActionsHtml}
        </div>
      </div>
    `;
  };

  // 2. Courses Tab Content
  const renderCourses = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Enrolled Courses Catalog</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Course Code</th>
                <th class="p-3">Course Name</th>
                <th class="p-3">Trainer</th>
                <th class="p-3">Duration</th>
                <th class="p-3">Progress</th>
                <th class="p-3">Status</th>
                <th class="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              ${studentCourses.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.name}</td>
                  <td class="p-3">${item.trainer}</td>
                  <td class="p-3">${item.duration || "N/A"}</td>
                  <td class="p-3">
                    <div class="flex items-center gap-2">
                      <div class="w-20 bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div class="bg-blue-600 h-full rounded-full" style="width: ${item.progress || 0}%"></div>
                      </div>
                      <span class="font-bold font-mono text-[10px]">${item.progress || 0}%</span>
                    </div>
                  </td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-slate-100 text-slate-450 border-slate-200'}">${item.status}</span>
                  </td>
                  <td class="p-3 text-right">
                    ${window.Components.button({ variant: "outline", size: "xs", label: "View Syllabus", onclick: `UI.showToast('Syllabus resource cached in downloads.', 'info')` })}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 3. Assignments Tab Content
  const renderAssignments = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Outstandings Assignments Tasks</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Task ID</th>
                <th class="p-3">Assignment Title</th>
                <th class="p-3">Course Link</th>
                <th class="p-3">Due Date</th>
                <th class="p-3">Submission Status</th>
                <th class="p-3">Marks Awarded</th>
                <th class="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              ${studentAssignments.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.title}</td>
                  <td class="p-3 text-indigo-600 dark:text-indigo-400">${item.course}</td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.dueDate}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Submitted' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${item.status}</span>
                  </td>
                  <td class="p-3 font-mono font-bold">${item.marks || "--"}</td>
                  <td class="p-3 text-right">
                    ${item.status === "Pending" ? `
                      ${window.Components.button({ variant: "primary", size: "xs", label: "Upload Assignment", icon: "upload", onclick: `UI.triggerStudentAssignUpload('${item.appNumber}')` })}
                    ` : `
                      <span class="text-slate-400 text-[10px] italic">Submitted</span>
                    `}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 4. Training Progress Tab Content
  const renderTrainingProgress = () => {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left animate-fadeIn">
        <!-- Radial stats -->
        <div class="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest self-start">Monthly Learning Hours Ratio</h3>
          <div class="relative w-36 h-36 flex items-center justify-center">
            <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <circle class="text-slate-150 dark:text-slate-800" stroke-width="3" stroke="currentColor" fill="none" cx="18" cy="18" r="15.915" />
              <circle class="text-blue-600" stroke-width="3" stroke-dasharray="92, 100" stroke-linecap="round" stroke="currentColor" fill="none" cx="18" cy="18" r="15.915" />
            </svg>
            <div class="absolute flex flex-col items-center">
              <span class="text-2xl font-black text-slate-800 dark:text-slate-100">92%</span>
              <span class="text-[8px] text-slate-400 uppercase tracking-widest font-black">Attendance</span>
            </div>
          </div>
          <span class="text-xs text-slate-500 font-bold">Zonal standard threshold: 85% attendance required.</span>
        </div>

        <!-- Learning Logs -->
        <div class="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Attendance Logs Logged</h3>
          <div class="flex flex-col gap-2 max-h-48 overflow-y-auto">
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs">
              <span class="font-bold">2026-06-27</span>
              <span class="text-slate-400 font-mono">VR STEM Lab (Session 7)</span>
              <span class="text-emerald-600 font-extrabold">Present</span>
            </div>
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs">
              <span class="font-bold">2026-06-26</span>
              <span class="text-slate-400 font-mono">VR STEM Lab (Session 6)</span>
              <span class="text-emerald-600 font-extrabold">Present</span>
            </div>
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs">
              <span class="font-bold">2026-06-25</span>
              <span class="text-slate-400 font-mono">AR/VR Basics Intro</span>
              <span class="text-emerald-600 font-extrabold">Present</span>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // 5. Certificates Tab Content
  const renderCertificates = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Issued digital completions certificates</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${studentCertificates.length > 0 ? studentCertificates.map(item => `
            <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="text-blue-500">${window.Helpers.icon("award", "w-8 h-8")}</div>
                <div>
                  <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">${item.title}</h4>
                  <p class="text-[10px] text-slate-400 mt-0.5">Issued: ${item.issueDate} • Serial: ${item.appNumber}</p>
                </div>
              </div>
              ${window.Components.button({ variant: "outline", size: "sm", label: "Download PDF", icon: "download", onclick: `UI.showToast('Downloading certificate PDF...', 'success')` })}
            </div>
          `).join("") : `
            <div class="text-center text-xs text-slate-400 py-6">No certificates issued yet. Complete courses to earn credentials.</div>
          `}
        </div>
      </div>
    `;
  };

  // 6. Downloads Tab Content
  const renderDownloads = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">LMS Manuals & Downloads Repository</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${studentDownloads.map(item => `
            <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="text-indigo-500">${window.Helpers.icon("file-text", "w-6 h-6")}</div>
                <div>
                  <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">${item.name}</h4>
                  <p class="text-[10px] text-slate-400 mt-0.5">Uploaded By Center Trainer • Format: ${item.fileType}</p>
                </div>
              </div>
              <div class="flex gap-2">
                ${window.Components.button({ variant: "outline", size: "xs", label: "Preview", icon: "eye", onclick: `UI.showToast('Preview loaded.', 'info')` })}
                ${window.Components.button({ variant: "outline", size: "xs", label: "Download", icon: "download", onclick: `UI.showToast('Downloading file...', 'success')` })}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  };

  // 7. Payments Tab Content
  const renderPayments = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Tuition Billing Payments History</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Bill ID</th>
                <th class="p-3">Reference No</th>
                <th class="p-3">Amount</th>
                <th class="p-3">Method</th>
                <th class="p-3">Status</th>
                <th class="p-3">Paid Date</th>
              </tr>
            </thead>
            <tbody>
              ${studentPayments.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-mono text-slate-450">${item.refNo}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-105">₹${item.amount.toLocaleString()}</td>
                  <td class="p-3">${item.method}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>
                  </td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.paymentDate}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 8. Documents Tab Content
  const renderDocuments = () => {
    return renderDownloads(); // Reuse downloads repository layout
  };

  // 9. Support Tab Content
  const renderSupport = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">My Support Tickets</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "File Ticket", icon: "plus", onclick: "UI.triggerStudentCreateTicket()" })}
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
              ${studentTickets.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.subject}</td>
                  <td class="p-3">${item.category}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.priority === 'Critical' ? 'bg-red-500/10 text-red-600 border-red-500/20' : 'bg-slate-100 text-slate-500 border-slate-200'}">${item.priority}</span>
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

  // 10. Notifications Tab Content
  const renderNotifications = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Notifications & Alerts bulletins</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${studentNotifications.map(item => `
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
        <!-- Personal info sheet -->
        <div class="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Student Personal Details</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            <div><span class="text-slate-400">Full Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentStudent.name}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentStudent.email}</span></div>
            <div><span class="text-slate-400">Mobile Number:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentStudent.mobile}</span></div>
            <div><span class="text-slate-400">Batch Code:</span> <span class="font-bold text-indigo-500 block mt-0.5 uppercase tracking-wider">${currentStudent.batch}</span></div>
            <div><span class="text-slate-400">Enrollment Date:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5 font-mono">${currentStudent.date}</span></div>
            <div><span class="text-slate-400">Active Course:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentStudent.course}</span></div>
          </div>
          <div class="border-t border-slate-100 dark:border-slate-800 pt-4 flex gap-2">
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Profile Info", onclick: "UI.showToast('Profile details updated.', 'success')" })}
          </div>
        </div>

        <!-- Change Password form -->
        <div class="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Change Password</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "student-pwd-old", type: "password", label: "Current Password", placeholder: "••••••••", required: true })}
            ${window.Components.textInput({ id: "student-pwd-new", type: "password", label: "New Password", placeholder: "••••••••", required: true })}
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
    case "courses":
    case "programs": tabHtml = renderCourses(); break;
    case "assignments": tabHtml = renderAssignments(); break;
    case "progress":
    case "attendance": tabHtml = renderTrainingProgress(); break;
    case "certificates": tabHtml = renderCertificates(); break;
    case "downloads": tabHtml = renderDownloads(); break;
    case "payments": tabHtml = renderPayments(); break;
    case "documents": tabHtml = renderDocuments(); break;
    case "support": tabHtml = renderSupport(); break;
    case "notifications": tabHtml = renderNotifications(); break;
    case "profile":
    case "settings": tabHtml = renderProfile(); break;
    default: tabHtml = renderDashboard(); break;
  }

  // Header Title mapping
  const titles = {
    dashboard: "Student Dashboard Overview",
    courses: "My Enrolled Courses",
    programs: "My STEM Programs",
    assignments: "Assignments & Submissions Desk",
    progress: "My Training Progress",
    attendance: "My Attendance Ledger",
    certificates: "Completions Credentials",
    downloads: "Manuals & Course Resources",
    payments: "Fee Invoices & Payments",
    documents: "My Uploaded KYC Proofs",
    support: "Help Desk Support Desk",
    notifications: "Zonal Announcements",
    profile: "My Student Profile",
    settings: "Portal Settings"
  };

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Student Portal Workspace</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">${titles[currentTab] || "Student Dashboard"}</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Logged in as approved student: <span class="font-extrabold text-slate-700 dark:text-slate-305">${currentStudent.name || "Student"}</span></p>
      </div>

      <!-- Tab Content HTML -->
      ${tabHtml}

      <!-- Mount modals -->
      <div id="student-modal-mount"></div>
    </div>
  `;
};
