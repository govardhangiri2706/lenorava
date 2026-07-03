/*
  =========================================
  LEARNOVA FRANCHISE HUB - TRAINING MANAGEMENT
  =========================================
  DMS course catalog workspace for training materials, module structures, learner grids, grading, and analytics.
*/

window.Pages = window.Pages || {};

window.Pages.trainingManagement = function({
  searchQuery = "",
  catFilter = "",
  audienceFilter = "",
  trainerFilter = "",
  statusFilter = "",
  selectedIds = [],
  sortKey = "completionRate",
  sortOrder = "desc",
  activeTab = "catalog",
  dataList = []
} = {}) {
  // Get database list from state or backend-provided data
  const rawList = dataList.length ? dataList : window.UI.state.courseList || [];

  // Filter list
  let filteredList = rawList.filter(item => {
    const matchesSearch = searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.appNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.trainer.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat = catFilter === "" || item.category.toLowerCase() === catFilter.toLowerCase();
    const matchesAudience = audienceFilter === "" || item.targetAudience.toLowerCase() === audienceFilter.toLowerCase();
    const matchesTrainer = trainerFilter === "" || item.trainer.toLowerCase() === trainerFilter.toLowerCase();
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesCat && matchesAudience && matchesTrainer && matchesStatus;
  });

  // Sort list
  filteredList.sort((a, b) => {
    let valA = a[sortKey] || 0;
    let valB = b[sortKey] || 0;

    if (typeof valA === "string") valA = valA.toLowerCase();
    if (typeof valB === "string") valB = valB.toLowerCase();

    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // Calculate totals
  const totalCourses = rawList.length;
  const activeCourses = rawList.filter(f => f.status === "Active").length;
  const totalLearners = rawList.reduce((acc, f) => acc + f.enrollments, 0);
  const averageCompletion = Math.round(rawList.reduce((acc, f) => acc + f.completionRate, 0) / (totalCourses || 1));
  const pendingAssignments = 14; // Mock assignments pending grading
  const certificatesIssued = rawList.reduce((acc, f) => acc + Math.round(f.enrollments * (f.completionRate / 100)), 0);

  const kpisHtml = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fadeIn">
      ${window.Components.kpiCard({ title: "Total LMS Courses", value: totalCourses.toString(), growth: `${activeCourses} Active`, icon: "book-open", positive: true })}
      ${window.Components.kpiCard({ title: "Total Enrolled Learners", value: totalLearners.toString(), growth: "Students + Franchisees", icon: "users", positive: true })}
      ${window.Components.kpiCard({ title: "Average Completion %", value: `${averageCompletion}%`, growth: "On track", icon: "check-square", positive: averageCompletion > 70 })}
      ${window.Components.kpiCard({ title: "Certificates Issued", value: certificatesIssued.toString(), growth: "Credentials issued", icon: "award", positive: true })}
      ${window.Components.kpiCard({ title: "Pending Assignments", value: pendingAssignments.toString(), growth: "Requires grading", icon: "clock", positive: pendingAssignments === 0 })}
    </div>
  `;

  // Bulk actions bar
  const bulkBarHtml = selectedIds.length > 0 ? `
    <div class="flex items-center justify-between p-3 bg-indigo-50/40 dark:bg-indigo-950/15 border border-indigo-100/80 dark:border-indigo-900/30 rounded-xl mb-4 animate-fadeIn">
      <div class="flex items-center gap-2">
        <div class="text-indigo-500">${window.Helpers.icon("check-square", "w-4 h-4")}</div>
        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${selectedIds.length} Course(s) Selected</span>
      </div>
      <div class="flex gap-2">
        ${window.Components.button({ variant: "primary", size: "xs", label: "Bulk Assign Trainer", icon: "user-check", onclick: "UI.handleCourseBulkAction('assign')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Archive Courses", icon: "archive", onclick: "UI.handleCourseBulkAction('archive')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Certificates Generation", icon: "award", onclick: "UI.handleCourseBulkAction('certificates')" })}
        ${window.Components.button({ variant: "outline", size: "xs", label: "Bulk Export Course list", icon: "download", onclick: "UI.handleCourseBulkAction('export')" })}
      </div>
    </div>
  ` : "";

  // View tabs
  const getTabBtn = (tabId, label, icon) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "bg-blue-600 text-white shadow-lg"
      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700";
    return `
      <button onclick="UI.setCourseActiveTab('${tabId}')" class="px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${activeStyle}">
        ${window.Helpers.icon(icon, "w-4 h-4")} ${label}
      </button>
    `;
  };

  const tabsHtml = `
    <div class="flex gap-2 mb-4">
      ${getTabBtn("catalog", "Course Catalog", "book-open")}
      ${getTabBtn("analytics", "LMS Analytics", "bar-chart-2")}
    </div>
  `;

  // Status mapping styles
  const statusStyles = {
    Active: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    Draft: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    Archived: "bg-slate-400/10 text-slate-500 border-slate-400/20"
  };

  // Switch Workspace content HTML
  let workspaceContentHtml = "";

  if (activeTab === "catalog") {
    const tableBody = filteredList.length > 0 ? filteredList.map(item => {
      const isChecked = selectedIds.includes(item.appNumber) ? "checked" : "";
      return `
        <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
          <td class="p-3 align-middle">
            <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleCourseSelect('${item.appNumber}')" ${isChecked}>
          </td>
          <td class="p-3 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">${item.appNumber}</td>
          <td class="p-3 text-xs font-semibold text-slate-800 dark:text-slate-100">${item.name}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400 font-semibold">${item.category}</td>
          <td class="p-3 text-xs text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider">${item.targetAudience}</td>
          <td class="p-3 text-xs text-slate-800 dark:text-slate-200">${item.trainer}</td>
          <td class="p-3 text-xs text-slate-500 dark:text-slate-400 font-mono">${item.duration}</td>
          <td class="p-3 align-middle">
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${statusStyles[item.status] || ""}">${item.status}</span>
          </td>
          <td class="p-3 text-xs text-slate-800 dark:text-slate-200 font-semibold">${item.enrollments} Learners</td>
          <td class="p-3 align-middle">
            <div class="flex items-center gap-2">
              <div class="w-16 bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div class="bg-blue-500 h-full rounded-full" style="width: ${item.completionRate}%"></div>
              </div>
              <span class="text-[10px] font-bold text-slate-700 dark:text-slate-300">${item.completionRate}%</span>
            </div>
          </td>
          <td class="p-3 align-middle text-right">
            <div class="relative inline-block text-left group">
              <button class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                ${window.Helpers.icon("more-vertical", "w-4.5 h-4.5")}
              </button>
              <div class="hidden group-hover:block absolute right-0 bottom-0 mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-left">
                <button onclick="UI.viewCourseProfile('${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("eye", "w-3.5 h-3.5")} View Curriculum
                </button>
                <button onclick="UI.triggerCourseAction('assign-trainer', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("user-check", "w-3.5 h-3.5")} Assign Trainer
                </button>
                <button onclick="UI.triggerCourseAction('enroll', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("user-plus", "w-3.5 h-3.5")} Enroll Users
                </button>
                <button onclick="UI.triggerCourseAction('edit', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("edit", "w-3.5 h-3.5")} Edit Course
                </button>
                <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                ${item.status === "Active" ? `
                  <button onclick="UI.triggerCourseAction('archive', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-amber-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 font-semibold">
                    ${window.Helpers.icon("archive", "w-3.5 h-3.5")} Archive Course
                  </button>
                ` : ""}
                <button onclick="UI.triggerCourseAction('delete', '${item.appNumber}')" class="w-full px-4 py-1.5 text-xs text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                  ${window.Helpers.icon("trash-2", "w-3.5 h-3.5")} Delete Course
                </button>
              </div>
            </div>
          </td>
        </tr>
      `;
    }).join("") : `
      <tr>
        <td colspan="12" class="p-8 text-center text-xs text-slate-400">
          <div class="flex flex-col items-center justify-center gap-2">
            ${window.Helpers.icon("search", "w-6 h-6 text-slate-300")}
            <span>No courses matching selected filters found.</span>
          </div>
        </td>
      </tr>
    `;

    const isAllChecked = filteredList.length > 0 && filteredList.every(i => selectedIds.includes(i.appNumber)) ? "checked" : "";

    workspaceContentHtml = `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 animate-fadeIn">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3 w-10">
                  <input type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" onclick="UI.toggleCourseSelectAll()" ${isAllChecked}>
                </th>
                <th class="p-3">Course ID</th>
                <th class="p-3">Course Name</th>
                <th class="p-3">Category</th>
                <th class="p-3">Target Audience</th>
                <th class="p-3">Trainer</th>
                <th class="p-3">Duration</th>
                <th class="p-3">Status</th>
                <th class="p-3">Enrollments</th>
                <th class="p-3">Completion Rate</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${tableBody}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeTab === "analytics") {
    // Analytics View: SVG storage spaces and categories breakdowns charts
    const chartCategories = window.Components.chartPlaceholder({
      type: "bar",
      title: "Course Completion Rates by Target Audience",
      height: 120
    });

    const chartFormats = window.Components.chartPlaceholder({
      type: "line",
      title: "Monthly LMS Enrollments growth trend",
      height: 120
    });

    workspaceContentHtml = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
        ${chartCategories}
        ${chartFormats}
      </div>
    `;
  }

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 animate-fadeIn">
        <div class="flex flex-col gap-1">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Platform LMS Workspace</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">Training Management</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400"> platform LMS where student courses, franchisees manuals, and affiliate onboarding certificates are coordinated.</p>
        </div>
        <div>
          ${window.Components.button({ variant: "primary", size: "sm", label: "Create Training Course", icon: "plus", onclick: "UI.triggerCreateCourse()" })}
        </div>
      </div>

      <!-- KPI stats summaries -->
      ${kpisHtml}

      <!-- Search & Filters Toolbar -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/10 p-4 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
        <!-- Search bar -->
        <div class="md:col-span-4">
          ${window.Components.textInput({
            id: "course-search-input",
            placeholder: "Search by course name, ID or trainer...",
            value: searchQuery,
            icon: "search",
            oninput: "UI.handleCourseSearch(this.value)"
          })}
        </div>
        <!-- Target Audience Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "course-audience-select",
            options: [
              { value: "", label: "All Audiences" },
              { value: "Students", label: "Students only" },
              { value: "Franchisees", label: "Franchisees center partners" },
              { value: "Channel Partners", label: "Channel Partner affiliates" },
              { value: "All Users", label: "General public" }
            ],
            value: audienceFilter,
            onchange: "UI.handleCourseAudienceFilter(this.value)"
          })}
        </div>
        <!-- Trainer Filter -->
        <div class="md:col-span-3">
          ${window.Components.select({
            id: "course-trainer-select",
            options: [
              { value: "", label: "All Trainers" },
              { value: "Anil Mehta", label: "Anil Mehta" },
              { value: "Vikram Sen", label: "Vikram Sen" },
              { value: "Ramesh Sharma", label: "Ramesh Sharma" }
            ],
            value: trainerFilter,
            onchange: "UI.handleCourseTrainerFilter(this.value)"
          })}
        </div>
        <!-- Status Filter -->
        <div class="md:col-span-2">
          ${window.Components.select({
            id: "course-status-select",
            options: [
              { value: "", label: "All Statuses" },
              { value: "Active", label: "Active" },
              { value: "Draft", label: "Draft" },
              { value: "Archived", label: "Archived" }
            ],
            value: statusFilter,
            onchange: "UI.handleCourseStatusFilter(this.value)"
          })}
        </div>
      </div>

      <!-- View selection tabs -->
      ${tabsHtml}

      <!-- Bulk actions bar -->
      ${bulkBarHtml}

      <!-- Main workspace contents -->
      ${workspaceContentHtml}

      <!-- Mount overlays -->
      <div id="course-profile-mount"></div>
      <div id="course-modal-mount"></div>
    </div>
  `;
};

// 2. Profile Side Drawer Overlay Compiler
window.Pages.renderCourseProfileDrawer = function({ course, logs, activeTab = "info" }) {
  // Tab Button Builder
  const getTabBtn = (tabId, label) => {
    const isCurrent = activeTab === tabId;
    const activeStyle = isCurrent
      ? "border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
      : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300";
    return `
      <button onclick="UI.setCourseProfileTab('${course.appNumber}', '${tabId}')" class="px-4 py-2 border-b-2 text-xs transition-all ${activeStyle}">
        ${label}
      </button>
    `;
  };

  // Compile Tab Content HTML
  let tabContentHtml = "";

  if (activeTab === "info") {
    // Info Tab: trainer details, duration, difficulty, prerequisites, description
    tabContentHtml = `
      <div class="flex flex-col gap-4 text-xs text-left animate-fadeIn">
        <div class="flex flex-col gap-2">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Course Description</span>
          <p class="text-slate-600 dark:text-slate-300 italic font-semibold">"${course.description || "No description provided."}"</p>
        </div>
        <div class="grid grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-800 pt-3">
          <div><span class="text-slate-400">Trainer Specialization:</span> <span class="font-bold text-slate-800 dark:text-slate-200">Management & CRM Operations</span></div>
          <div><span class="text-slate-400">Availability:</span> <span class="font-bold text-emerald-600">Available (Mon-Fri)</span></div>
          <div><span class="text-slate-400">Prerequisites:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${course.prerequisites || "Basic Computer Literacy"}</span></div>
          <div><span class="text-slate-400">Difficulty Level:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${course.difficulty || "Beginner"}</span></div>
        </div>
      </div>
    `;
  } else if (activeTab === "progress") {
    // Progress Tab: list of enrolled learners progress
    const learners = course.enrolledLearners || [
      { name: "Rohan Shinde", role: "Student", progress: 95, attendance: "100%", status: "Active" },
      { name: "Mumbai Center (Anil Mehta)", role: "Franchisee", progress: 80, attendance: "92%", status: "Active" },
      { name: "Suresh Pillai", role: "Channel Partner", progress: 100, attendance: "100%", status: "Completed" }
    ];

    const rowsHtml = learners.map(l => `
      <tr class="border-b border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400">
        <td class="p-2 font-bold text-slate-700 dark:text-slate-300">${l.name}</td>
        <td class="p-2 font-bold text-indigo-500 uppercase">${l.role}</td>
        <td class="p-2">${l.attendance}</td>
        <td class="p-2 font-bold">${l.progress}%</td>
        <td class="p-2">
          <span class="px-1.5 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${l.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-blue-500/10 text-blue-600 border-blue-500/20'}">${l.status}</span>
        </td>
      </tr>
    `).join("");

    tabContentHtml = `
      <div class="flex flex-col gap-3 text-left animate-fadeIn">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-display">Enrolled Learners progress</span>
        <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden max-h-48 overflow-y-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/50 text-[8px] font-bold text-slate-400 uppercase">
                <th class="p-2">Name</th>
                <th class="p-2">Role</th>
                <th class="p-2">Attendance</th>
                <th class="p-2">Progress</th>
                <th class="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeTab === "assignments") {
    // Assignments Tab: lists titles, due dates, scores, feedback
    const assignments = course.assignmentsList || [
      { title: "Module 1 Assessment: CRM Overview", dueDate: "2026-06-20", status: "Graded", marks: "9/10", feedback: "Excellent grasp of CRM fundamentals." },
      { title: "Module 2 Submission: Franchise Business Model", dueDate: "2026-06-25", status: "Submitted", marks: "Pending", feedback: "Awaiting trainer review." }
    ];

    const assignHtml = assignments.map(a => `
      <div class="flex flex-col gap-1 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-xs mb-2">
        <div class="flex justify-between items-center text-[10px] text-slate-400">
          <span class="font-bold text-slate-700 dark:text-slate-200">${a.title}</span>
          <span class="px-1.5 py-0.5 rounded-full text-[8px] font-bold uppercase ${a.status === 'Graded' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${a.status}</span>
        </div>
        <div class="flex justify-between text-[10px] text-slate-500 mt-1">
          <div><span class="text-slate-400">Due:</span> ${a.dueDate}</div>
          <div><span class="text-slate-400">Marks:</span> <span class="font-bold text-slate-800 dark:text-slate-100">${a.marks}</span></div>
        </div>
        <p class="text-slate-600 dark:text-slate-400 italic mt-1">Feedback: "${a.feedback}"</p>
      </div>
    `).join("");

    tabContentHtml = `
      <div class="flex flex-col gap-3 text-left animate-fadeIn">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Assignments & grading desk</span>
        <div class="max-h-48 overflow-y-auto pr-1">
          ${assignHtml}
        </div>
      </div>
    `;
  } else if (activeTab === "certificates") {
    // Certificates Tab: issued certs
    const certs = course.issuedCertificates || [
      { id: "CERT-LMS-88390", name: "Suresh Pillai", date: "2026-06-25" }
    ];

    const certsHtml = certs.length > 0 ? certs.map(c => `
      <div class="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl text-xs mb-2">
        <div class="flex flex-col">
          <span class="font-bold text-slate-800 dark:text-slate-200">${c.name}</span>
          <span class="text-[9px] text-slate-400 font-mono">Serial: ${c.id} &bull; Issued: ${c.date}</span>
        </div>
        <div>
          ${window.Components.button({ variant: "outline", size: "xs", label: "Download", icon: "download", onclick: `UI.showToast('Downloading credentials receipt statement: ${c.id}', 'success')` })}
        </div>
      </div>
    `).join("") : `<div class="p-6 text-center text-xs text-slate-400">No credentials issued for this course yet.</div>`;

    tabContentHtml = `
      <div class="flex flex-col gap-3 text-left animate-fadeIn">
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Issued Credentials</span>
        <div class="max-h-48 overflow-y-auto pr-1">
          ${certsHtml}
        </div>
      </div>
    `;
  }

  return `
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[1000] flex justify-end select-none animate-fadeIn" onclick="UI.dismissCourseProfileDrawer()">
      <div class="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-3xl h-full flex flex-col justify-between overflow-y-auto p-6 animate-slideIn" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-400">Course ID: ${course.appNumber}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${course.status}</span>
          </div>
          <button onclick="UI.dismissCourseProfileDrawer()" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600">
            ${window.Helpers.icon("x", "w-5 h-5")}
          </button>
        </div>

        <!-- Split Grid (Curriculum checklists + Info tabs) -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 my-4 flex-grow overflow-y-auto">
          <!-- Left Visual Modules Curriculum tree -->
          <div class="md:col-span-6 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex flex-col justify-between p-4 text-xs font-sans shadow-inner">
            <div class="flex flex-col gap-3">
              <div class="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
                <span class="font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest text-[9px]">Course Curriculum</span>
                <span class="text-[9px] text-slate-400 font-mono">Format: LMS Modules</span>
              </div>
              
              <!-- Curriculum Modules checklist vertical tree -->
              <div class="flex flex-col gap-3 relative">
                <div class="absolute top-2 bottom-2 left-2.5 w-[2px] bg-slate-200 dark:bg-slate-800 z-0"></div>
                
                <div class="flex items-start gap-3 z-10">
                  <div class="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] font-bold mt-0.5">1</div>
                  <div class="flex flex-col gap-1">
                    <span class="font-bold text-slate-800 dark:text-slate-200">Module 1: Platform Overview</span>
                    <a href="javascript:UI.showToast('Downloading Course overview video file...', 'success')" class="text-[10px] text-blue-600 hover:underline flex items-center gap-1">
                      ${window.Helpers.icon("video", "w-3 h-3")} Introduction Guide (Video)
                    </a>
                  </div>
                </div>

                <div class="flex items-start gap-3 z-10">
                  <div class="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] font-bold mt-0.5">2</div>
                  <div class="flex flex-col gap-1">
                    <span class="font-bold text-slate-800 dark:text-slate-200">Module 2: Operations Manual</span>
                    <a href="javascript:UI.showToast('Downloading Business operations manual PDF...', 'success')" class="text-[10px] text-blue-600 hover:underline flex items-center gap-1">
                      ${window.Helpers.icon("file-text", "w-3 h-3")} Operations Guide (PDF)
                    </a>
                  </div>
                </div>

                <div class="flex items-start gap-3 z-10">
                  <div class="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] font-bold mt-0.5">3</div>
                  <div class="flex flex-col gap-1">
                    <span class="font-bold text-slate-800 dark:text-slate-200">Module 3: Practice Exercises</span>
                    <a href="javascript:UI.showToast('Downloading practice exercises ZIP file...', 'success')" class="text-[10px] text-blue-600 hover:underline flex items-center gap-1">
                      ${window.Helpers.icon("download", "w-3 h-3")} Reconciliation template (ZIP)
                    </a>
                  </div>
                </div>
              </div>

            </div>
            <div class="flex justify-center border-t border-slate-200/50 dark:border-slate-800/50 pt-3">
              ${window.Components.button({ variant: "outline", size: "xs", label: "Upload New Material", icon: "upload", onclick: `UI.showToast('Upload modules files trigger generated.', 'success')` })}
            </div>
          </div>

          <!-- Right Tab info -->
          <div class="md:col-span-6 flex flex-col gap-4">
            <!-- Navigation Tabs -->
            <div class="border-b border-slate-100 dark:border-slate-800 flex gap-2">
              ${getTabBtn("info", "Details")}
              ${getTabBtn("progress", "Learners Progress")}
              ${getTabBtn("assignments", "Assignments")}
              ${getTabBtn("certificates", "Certificates")}
            </div>
            <div class="py-2 flex-grow overflow-y-auto">
              ${tabContentHtml}
            </div>
          </div>
        </div>

        <!-- History Audits (Always visible at bottom) -->
        <div class="flex flex-col gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-4 mt-2 text-left">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">LMS Activity Logs</span>
          <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden max-h-24 overflow-y-auto">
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

        <!-- Footer Actions -->
        <div class="flex justify-end gap-2 border-t border-slate-100 dark:border-slate-800 pt-4 mt-4">
          ${window.Components.button({ variant: "primary", size: "sm", label: "Enroll Users", icon: "user-plus", onclick: `UI.triggerCourseAction('enroll', '${course.appNumber}')` })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Assign Trainer", icon: "user-check", onclick: `UI.triggerCourseAction('assign-trainer', '${course.appNumber}')` })}
          ${window.Components.button({ variant: "outline", size: "sm", label: "Issue Certificate", icon: "award", onclick: `UI.showToast('Credentials successfully compiled and issued to learners.', 'success')` })}
        </div>

      </div>
    </div>
  `;
};
