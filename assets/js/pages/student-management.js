/*
  =========================================
  LEARNOVA FRANCHISE HUB - STUDENT MANAGEMENT
  =========================================
  Centralized roster workspace for approved student profiles, course/batch details, and logs.
*/

window.Pages = window.Pages || {};

window.Pages.studentManagement = function({
  searchQuery = "",
  courseFilter = "",
  batchFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "name",
  sortOrder = "asc",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.studentList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCourse = courseFilter === "" || item.course.toLowerCase() === courseFilter.toLowerCase();
    const matchesBatch = batchFilter === "" || item.batch.toLowerCase() === batchFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesCourse && matchesBatch && matchesStatus;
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

  // KPI calculations
  const total = rawList.length;
  const active = rawList.filter(s => s.status === "Active").length;
  const inactive = rawList.filter(s => s.status === "Inactive").length;
  const newThisMonth = rawList.filter(s => s.date.startsWith("2026-06")).length;
  const coursesAssigned = rawList.filter(s => s.course).length;
  const certificatesCount = rawList.filter(s => s.certificatesIssued).length;

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
      ${window.Components.kpiCard({ title: "Total Students", value: total.toString(), growth: "+8.4%", icon: "graduation-cap", positive: true })}
      ${window.Components.kpiCard({ title: "Active Students", value: active.toString(), growth: "+9.2%", icon: "user-check", positive: true })}
      ${window.Components.kpiCard({ title: "Inactive Students", value: inactive.toString(), growth: "-4.0%", icon: "user-x", positive: true })}
      ${window.Components.kpiCard({ title: "New This Month", value: newThisMonth.toString(), growth: "+12.1%", icon: "calendar", positive: true })}
      ${window.Components.kpiCard({ title: "Courses Assigned", value: coursesAssigned.toString(), growth: "+6.5%", icon: "book-open", positive: true })}
      ${window.Components.kpiCard({ title: "Certificates Issued", value: certificatesCount.toString(), growth: "+25%", icon: "award", positive: true })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Student(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Activate", icon: "user-check", onclick: "UI.handleStudentBulkAction('activate')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Deactivate", icon: "user-x", onclick: "UI.handleStudentBulkAction('deactivate')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Assign Course", icon: "book", onclick: "UI.handleStudentBulkAction('course')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Assign Batch", icon: "clock", onclick: "UI.handleStudentBulkAction('batch')" })}
      </div>
    </div>
  ` : "";

  // Compile data table
  const statusStyles = {
    Active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    Inactive: "bg-slate-400/10 text-slate-500 border-slate-400/20",
    Suspended: "bg-amber-600/10 text-amber-700 dark:text-amber-500 border-amber-600/20"
  };

  const tableBody = filteredList.length > 0 ? filteredList.map(item => {
    const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
    const style = statusStyles[item.status] || "bg-slate-100 text-slate-500";
    return `
      <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
        <td class="p-3 align-middle">
          <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleStudentSelect('${item.appNumber}')" ${isChecked}>
        </td>
        <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
        <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.mobile}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400">${item.email}</td>
        <td class="p-3 text-xs text-slate-800 dark:text-slate-200">${item.course}</td>
        <td class="p-3 text-xs text-slate-500 dark:text-slate-400 font-mono">${item.batch}</td>
        <td class="p-3 text-xs text-slate-400 dark:text-slate-500">${item.date}</td>
        <td class="p-3 align-middle">
          <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${style}">${item.status}</span>
        </td>
        <td class="p-3 align-middle text-right">
          <div class="relative inline-block text-left group">
            <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
              ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
            </button>
            <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
              <button onclick="UI.viewStudentProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("user", "w-3.5 h-3.5")} View Profile
              </button>
              <button onclick="UI.editStudentProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("edit", "w-3.5 h-3.5")} Edit Student
              </button>
              <button onclick="UI.triggerStudentAction('course', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("book-open", "w-3.5 h-3.5")} Assign Course
              </button>
              <button onclick="UI.triggerStudentAction('batch', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-indigo-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("clock", "w-3.5 h-3.5")} Assign Batch
              </button>
              ${item.status !== "Active" ? `
                <button onclick="UI.triggerStudentAction('activate', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("check-circle", "w-3.5 h-3.5")} Activate Account
                </button>
              ` : `
                <button onclick="UI.triggerStudentAction('deactivate', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("slash", "w-3.5 h-3.5")} Deactivate Account
                </button>
              `}
              <button onclick="UI.triggerStudentAction('suspend', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-amber-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                ${window.Helpers.icon("alert-triangle", "w-3.5 h-3.5")} Suspend Account
              </button>
              <button onclick="UI.triggerStudentAction('delete', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 mt-1">
                ${window.Helpers.icon("trash-2", "w-3.5 h-3.5")} Delete Account
              </button>
            </div>
          </div>
        </td>
      </tr>
    `;
  }).join("") : `
    <tr>
      <td colspan="10" class="p-8 text-center text-xs text-slate-400">
        <div class="flex flex-col items-center justify-center gap-2">
          ${window.Helpers.icon("search", "w-6 h-6 text-slate-300")}
          <span>No student records matching filters found.</span>
        </div>
      </td>
    </tr>
  `;

  const isAllChecked = filteredList.length > 0 && filteredList.every(i => selectedIds.includes(i.appNumber)) ? "checked" : "";

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Breadcrumbs -->
      <div class="flex flex-col gap-1">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Active Enrollment Dashboard</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Student Roster Workspace</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Manage enrolled student rosters, assign trainers, batch hours scheduling, and track certificate distribution.</p>
      </div>

      <!-- KPI Summaries Grid -->
      ${kpisHtml}

      <!-- Search & Filters Panel -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-4">
          ${window.Components.textInput({
            id: "student-search-input",
            placeholder: "Search by student ID, name or email...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleStudentSearch(this.value)"
          })}
        </div>
        <!-- Course filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "student-course-select",
            options: [
              { value: "", label: "All Course Tracks" },
              { value: "VR STEM Science Lab", label: "VR STEM Science Lab" },
              { value: "AI & Neural Networks", label: "AI & Neural Networks" },
              { value: "Robotics & Hardware", label: "Robotics & Hardware" }
            ],
            value: courseFilter,
            onchange: "UI.handleStudentCourseFilter(this.value)"
          })}
        </div>
        <!-- Batch filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "student-batch-select",
            options: [
              { value: "", label: "All Batches" },
              { value: "weekday-evening", label: "Weekday Evening" },
              { value: "weekday-morning", label: "Weekday Morning" },
              { value: "weekend-afternoon", label: "Weekend Afternoon" }
            ],
            value: batchFilter,
            onchange: "UI.handleStudentBatchFilter(this.value)"
          })}
        </div>
        <!-- Status filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "student-status-select",
            options: [
              { value: "", label: "All Statuses" },
              { value: "Active", label: "Active" },
              { value: "Inactive", label: "Inactive" },
              { value: "Suspended", label: "Suspended" }
            ],
            value: statusFilter,
            onchange: "UI.handleStudentStatusFilter(this.value)"
          })}
        </div>
        <!-- Exports options dropdown -->
        <div class="md:col-span-1 flex justify-end">
          <div class="relative group inline-block text-left w-full">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Export", icon: "download", fullWidth: true })}
            <div class="hidden group-hover:block absolute right-0 top-full mt-1 w-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-xs">
              <button onclick="UI.handleStudentExport('csv')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
                ${window.Helpers.icon("file-text", "w-3.5 h-3.5")} CSV Format
              </button>
              <button onclick="UI.handleStudentExport('xlsx')" class="w-full px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-left flex items-center gap-2">
                ${window.Helpers.icon("file", "w-3.5 h-3.5")} Excel Sheet
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bulk bar overlay -->
      ${bulkBarHtml}

      <!-- Main Data Table Panel -->
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3 w-10">
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleStudentSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Student ID</th>
                <th class="p-3">Name</th>
                <th class="p-3">Mobile</th>
                <th class="p-3">Email</th>
                <th class="p-3">Assigned Course</th>
                <th class="p-3">Batch ID</th>
                <th class="p-3">Enroll Date</th>
                <th class="p-3">Status</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${tableBody}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Mount Containers for Profile drawer overlay & Confirm models -->
      <div id="student-profile-mount"></div>
      <div id="student-modal-mount"></div>
    </div>
  `;
};

// 2. Student Profile Drawer Overlay Compiler
window.Pages.renderStudentProfileDrawer = function({ student, logs }) {
  // Mock documents
  const docHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div class="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
        <span class="font-semibold text-slate-700 dark:text-slate-300">Passport Photo</span>
        <button onclick="UI.showToast('Passport Photo downloaded.', 'success')" class="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 text-blue-500 rounded-lg">
          ${window.Helpers.icon("download", "w-3.5 h-3.5")}
        </button>
      </div>
      <div class="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
        <span class="font-semibold text-slate-700 dark:text-slate-300">Government ID Copy</span>
        <button onclick="UI.showToast('Government ID downloaded.', 'success')" class="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 text-blue-500 rounded-lg">
          ${window.Helpers.icon("download", "w-3.5 h-3.5")}
        </button>
      </div>
    </div>
  `;

  // Mock attendance metrics
  const attendanceHtml = `
    <div class="grid grid-cols-3 gap-4 text-center bg-blue-50/20 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/30 p-3 rounded-2xl">
      <div class="flex flex-col">
        <span class="text-[10px] text-slate-400 uppercase font-black">Present %</span>
        <span class="text-lg font-black text-emerald-600 dark:text-emerald-400">92.4%</span>
      </div>
      <div class="flex flex-col">
        <span class="text-[10px] text-slate-400 uppercase font-black">Absent %</span>
        <span class="text-lg font-black text-red-600 dark:text-red-400">7.6%</span>
      </div>
      <div class="flex flex-col">
        <span class="text-[10px] text-slate-400 uppercase font-black">Last Checked</span>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Yesterday</span>
      </div>
    </div>
  `;

  // Mock certificates
  const certHtml = student.certificatesIssued > 0 ? `
    <div class="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs">
      <div class="flex items-center gap-2">
        <div class="text-emerald-500">${window.Helpers.icon("award", "w-4.5 h-4.5")}</div>
        <div class="flex flex-col">
          <span class="font-bold text-slate-700 dark:text-slate-300">STEM Foundation Certificate</span>
          <span class="text-[9px] text-slate-400">Issued Date: 2026-06-15</span>
        </div>
      </div>
      <button onclick="UI.showToast('Certificate PDF compilation triggered.', 'success')" class="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 text-blue-500 rounded-lg">
        ${window.Helpers.icon("download", "w-3.5 h-3.5")}
      </button>
    </div>
  ` : `<div class="text-xs text-slate-400 italic">No certificates issued yet. Course currently in progress.</div>`;

  // Status timeline steps
  const getTimelineStep = (label, active, status) => {
    let icon = "circle";
    let style = "text-slate-300 dark:text-slate-700 border-slate-200 dark:border-slate-800";
    if (active) {
      icon = status === "suspended" ? "alert-circle" : "check-circle";
      style = status === "suspended" ? "text-amber-500 border-amber-500/20 bg-amber-50 dark:bg-amber-950/10" : "text-emerald-500 border-emerald-500/20 bg-emerald-50 dark:bg-emerald-950/10";
    }
    return `
      <div class="flex flex-col items-center gap-1 flex-1 relative">
        <div class="w-7 h-7 rounded-full border flex items-center justify-center text-xs z-10 ${style}">
          ${window.Helpers.icon(icon, "w-3.5 h-3.5")}
        </div>
        <span class="text-[9px] font-bold ${active ? "text-slate-700 dark:text-slate-300" : "text-slate-400"}">${label}</span>
      </div>
    `;
  };

  const isSuspended = student.status === "Suspended";

  const timelineHtml = `
    <div class="flex justify-between items-center relative w-full py-2 border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/5 p-3 rounded-2xl">
      <!-- connector line -->
      <div class="absolute top-[26px] left-[15%] right-[15%] h-[2px] bg-slate-200 dark:bg-slate-800 z-0"></div>
      
      ${getTimelineStep("Enrolled", true, "active")}
      ${getTimelineStep("Active", student.status === "Active", "active")}
      ${isSuspended ? getTimelineStep("Suspended", true, "suspended") : getTimelineStep("Completed", student.status === "Inactive", "active")}
    </div>
  `;

  // Logs table body
  const logsHtml = logs && logs.length > 0 ? logs.map(log => `
    <tr class="border-b border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400">
      <td class="p-2 text-slate-400">${log.date}</td>
      <td class="p-2 font-bold text-slate-700 dark:text-slate-300 uppercase">${log.action}</td>
      <td class="p-2">${log.admin}</td>
      <td class="p-2 italic">${log.remarks}</td>
    </tr>
  `).join("") : `
    <tr><td colspan="4" class="p-3 text-center text-[10px] text-slate-400">No telemetry log traces found.</td></tr>
  `;

  return `
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissStudentProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-lg h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Student Ref: ${student.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${student.status === "Active" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-slate-400/10 text-slate-500 border-slate-400/20"}">${student.status}</span>
          </div>
          <button onclick="UI.dismissStudentProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Body -->
        <div class="flex-grow flex flex-col gap-5 py-4 overflow-y-auto pr-1">
          <!-- Profile block -->
          <div class="flex flex-col leading-tight text-left">
            <h2 class="text-lg font-extrabold text-slate-800 dark:text-slate-100 font-display">${student.name}</h2>
            <span class="text-xs text-slate-400 mt-1">${student.email} &bull; ${student.mobile}</span>
          </div>

          <!-- Timeline -->
          <div class="flex flex-col gap-1.5">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Enrollment Progress</span>
            ${timelineHtml}
          </div>

          <!-- Details Info -->
          <div class="flex flex-col gap-1.5">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Personal & Class Data</span>
            <div class="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/20 dark:bg-slate-900/10 text-xs text-left grid grid-cols-2 gap-3">
              <div><span class="text-slate-400">Date of Birth:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${student.dob || "N/A"}</span></div>
              <div><span class="text-slate-400">Gender:</span> <span class="font-bold text-slate-800 dark:text-slate-200 uppercase">${student.gender || "N/A"}</span></div>
              <div><span class="text-slate-400">Enrolled Course:</span> <span class="font-bold text-blue-600 dark:text-blue-400">${student.course}</span></div>
              <div><span class="text-slate-400">Trainer Assigned:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${student.trainer || "Placeholder Trainer"}</span></div>
              <div><span class="text-slate-400">Class Mode:</span> <span class="font-bold text-slate-800 dark:text-slate-200 uppercase">${student.mode || "Online"}</span></div>
              <div><span class="text-slate-400">Batch Timing:</span> <span class="font-bold font-mono text-slate-800 dark:text-slate-200">${student.batch}</span></div>
              <div class="col-span-2"><span class="text-slate-400">Registered Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${student.address || "N/A"}, ${student.city || ""}, ${student.state || ""} - ${student.pincode || ""}</span></div>
            </div>
          </div>

          <!-- Attendance -->
          <div class="flex flex-col gap-1.5">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Attendance Ratios</span>
            ${attendanceHtml}
          </div>

          <!-- Documents -->
          <div class="flex flex-col gap-1.5">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Enrollment Attachments</span>
            ${docHtml}
          </div>

          <!-- Certificates -->
          <div class="flex flex-col gap-1.5">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Issued Credentials</span>
            ${certHtml}
          </div>

          <!-- History Logs -->
          <div class="flex flex-col gap-1.5">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Activity Audits</span>
            <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden max-h-32 overflow-y-auto">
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
        </div>

        <!-- Footer Actions -->
        <div class="flex justify-end gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
          ${student.status !== "Active" ? window.Components.button({ variant: "primary", size: "sm", label: "Activate Student", icon: "check", onclick: `UI.triggerStudentAction('activate', '${student.appNumber}')` }) : ""}
          ${student.status !== "Inactive" ? window.Components.button({ variant: "outline", size: "sm", label: "Deactivate", icon: "slash", onclick: `UI.triggerStudentAction('deactivate', '${student.appNumber}')` }) : ""}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Assign Course", icon: "book-open", onclick: `UI.triggerStudentAction('course', '${student.appNumber}')` })}
        </div>

      </div>
    </div>
  `;
};
