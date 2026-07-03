/*
  =========================================
  LEARNOVA FRANCHISE HUB - TRAINER PORTAL
  =========================================
  Instructor dashboard containing student course trackers, grades, attendance logs, live classes, and training schedules.
*/

window.Pages = window.Pages || {};

window.Pages.trainerDashboard = function({
  currentTab = "dashboard",
  trainerStudents = [],
  trainerCourses = [],
  trainerAssignments = [],
  trainerLiveSessions = [],
  trainerAttendanceLogs = [],
  currentTrainer = {}
} = {}) {
  // 1. Dashboard Tab Content
  const renderDashboard = () => {
    // KPI metrics calculations
    const totalStudents = trainerStudents.length;
    const activeCourses = trainerCourses.length;
    const todayClasses = "2 Classes";
    const pendingAsg = trainerAssignments.filter(a => a.grade === "Pending").length;
    const attendancePct = "92%";
    const upcomingSessions = trainerLiveSessions.length;

    const kpisHtml = `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
        ${window.Components.kpiCard({ title: "Total Students", value: totalStudents.toString(), growth: "My classes roster", icon: "graduation-cap", positive: true })}
        ${window.Components.kpiCard({ title: "Active Courses", value: activeCourses.toString(), growth: "Assigned modules", icon: "book-open", positive: true })}
        ${window.Components.kpiCard({ title: "Today's Classes", value: todayClasses, growth: "Lectures schedule", icon: "calendar", positive: true })}
        ${window.Components.kpiCard({ title: "Pending Grading", value: pendingAsg.toString(), growth: "Assignments review", icon: "clipboard", positive: true })}
        ${window.Components.kpiCard({ title: "Class Attendance", value: attendancePct, growth: "Average ratio", icon: "activity", positive: true })}
        ${window.Components.kpiCard({ title: "Live Sessions", value: upcomingSessions.toString(), growth: "Scheduled Zoom", icon: "video", positive: true })}
      </div>
    `;

    // Attendance Overview Chart placeholder
    const chartHtml = window.Components.chartPlaceholder({
      type: "line",
      title: "Average student weekly attendance performance ratio trend",
      height: 120
    });

    // Today's Schedule list
    const scheduleHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("clock", "w-4 h-4 text-blue-500")} Today's Lecture slots
        </h3>
        <div class="flex flex-col gap-2">
          <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs font-semibold">
            <span class="font-bold text-slate-800 dark:text-slate-200 block">VR Development Basics</span>
            <span class="text-[9px] text-slate-400 block mt-0.5">Time: 10:00 - 12:00 • Zonal Room 3</span>
          </div>
          <div class="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs font-semibold">
            <span class="font-bold text-slate-800 dark:text-slate-200 block">AR Design and Unity SDKs</span>
            <span class="text-[9px] text-slate-400 block mt-0.5">Time: 14:00 - 16:00 • Virtual Zoom</span>
          </div>
        </div>
      </div>
    `;

    // Pending Assignment reviews
    const asgHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("clipboard", "w-4 h-4 text-purple-500")} Pending Submissions reviews
        </h3>
        <div class="flex flex-col gap-2">
          ${trainerAssignments.filter(a => a.grade === "Pending").map(a => `
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs font-semibold">
              <div>
                <span class="font-bold text-slate-800 dark:text-slate-200">${a.studentName}</span>
                <span class="text-[9px] text-slate-400 block mt-0.5">${a.title}</span>
              </div>
              ${window.Components.button({ variant: "outline", size: "xs", label: "Grade", onclick: `UI.triggerTrainerGradeAssignment('${a.id}')` })}
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Upcoming Live Classes
    const liveHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("video", "w-4 h-4 text-emerald-500")} Scheduled Live Sessions
        </h3>
        <div class="flex flex-col gap-2">
          ${trainerLiveSessions.map(l => `
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs font-semibold">
              <div>
                <span class="font-bold text-slate-850 dark:text-slate-200">${l.title}</span>
                <span class="text-[9px] text-slate-450 block mt-0.5">Date: ${l.date} • Time: ${l.time}</span>
              </div>
              ${window.Components.button({ variant: "primary", size: "xs", label: "Join Meeting", onclick: `UI.handleJoinLiveClass('${l.id}')` })}
            </div>
          `).join("")}
        </div>
      </div>
    `;

    return `
      ${kpisHtml}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
        <div class="lg:col-span-2 flex flex-col gap-6">
          ${chartHtml}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${scheduleHtml}
            ${asgHtml}
          </div>
        </div>
        <div class="flex flex-col gap-6">
          ${liveHtml}
        </div>
      </div>
    `;
  };

  // 2. My Courses Content
  const renderMyCourses = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">My Assigned Course Modules</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Course Code</th>
                <th class="p-3">Course Name</th>
                <th class="p-3">Zonal Center</th>
                <th class="p-3">Batches Slots</th>
                <th class="p-3">Course Progress</th>
              </tr>
            </thead>
            <tbody>
              ${trainerCourses.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.code}</td>
                  <td class="p-3 font-bold text-slate-805 dark:text-slate-100">${item.title}</td>
                  <td class="p-3 text-slate-550">${item.center}</td>
                  <td class="p-3 font-mono text-indigo-500 font-bold">${item.slots}</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 font-bold text-[10px]">${item.progress} Completed</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 3. Students Content
  const renderStudents = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Enrolled Students Directory</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Student ID</th>
                <th class="p-3">Student Name</th>
                <th class="p-3">Enrolled Course</th>
                <th class="p-3">Average Grade</th>
                <th class="p-3">Attendance ratio</th>
              </tr>
            </thead>
            <tbody>
              ${trainerStudents.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.appNumber}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.name}</td>
                  <td class="p-3 text-slate-500">${item.course}</td>
                  <td class="p-3 font-mono font-bold text-indigo-600">${item.avgGrade}</td>
                  <td class="p-3 font-mono text-slate-500">${item.attendance}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 4. Attendance Content
  const renderAttendance = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Mark Attendance (Today's Lecture Slot)</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "Save Attendance Registers", icon: "check", onclick: "UI.submitSaveTrainerAttendance()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Student Name</th>
                <th class="p-3">Course Module</th>
                <th class="p-3 text-center">Present</th>
                <th class="p-3 text-center">Absent</th>
                <th class="p-3 text-center">Late</th>
              </tr>
            </thead>
            <tbody>
              ${trainerStudents.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.name}</td>
                  <td class="p-3 text-slate-500">${item.course}</td>
                  <td class="p-3 text-center align-middle">
                    <input type="radio" name="att-${item.appNumber}" value="Present" class="w-4 h-4 text-blue-600 focus:ring-blue-500" checked>
                  </td>
                  <td class="p-3 text-center align-middle">
                    <input type="radio" name="att-${item.appNumber}" value="Absent" class="w-4 h-4 text-blue-600 focus:ring-blue-500">
                  </td>
                  <td class="p-3 text-center align-middle">
                    <input type="radio" name="att-${item.appNumber}" value="Late" class="w-4 h-4 text-blue-600 focus:ring-blue-500">
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 5. Assignments Content
  const renderAssignments = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Student Assignment Submissions Log</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Submission ID</th>
                <th class="p-3">Student Name</th>
                <th class="p-3">Assignment Module</th>
                <th class="p-3">Grade Mark</th>
                <th class="p-3">Filing Date</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${trainerAssignments.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.id}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.studentName}</td>
                  <td class="p-3 text-slate-500">${item.title}</td>
                  <td class="p-3 font-mono font-bold ${item.grade === 'Pending' ? 'text-amber-500' : 'text-emerald-600'}">${item.grade}</td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.date}</td>
                  <td class="p-3 text-right align-middle">
                    ${item.grade === "Pending" ? window.Components.button({ variant: "outline", size: "xs", label: "Review & Grade", onclick: `UI.triggerTrainerGradeAssignment('${item.id}')` }) : `<span class="text-xs text-slate-400">Graded</span>`}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 6. Study Materials Content
  const renderStudyMaterials = () => {
    // Syllabus guides mock
    const studyMaterialsList = [
      { id: "MAT-2026-001", name: "Unity Shader Design Guidelines.pdf", course: "Full Stack VR/AR Development with Unity", size: "4.5 MB" },
      { id: "MAT-2026-002", name: "ARCore Cloud Anchors SDK Setup.docx", course: "Full Stack VR/AR Development with Unity", size: "2.1 MB" }
    ];

    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Syllabus Study Materials & Resource Files</h3>
          <div class="flex items-center gap-1.5">
            <input type="file" id="trainer-material-upload" class="hidden" onchange="UI.showToast('Study material file scanned and uploaded.', 'success')">
            ${window.Components.button({ variant: "primary", size: "xs", label: "Upload Material", icon: "upload", onclick: "document.getElementById('trainer-material-upload').click()" })}
          </div>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${studyMaterialsList.map(item => `
            <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="text-indigo-500">${window.Helpers.icon("file-text", "w-6 h-6")}</div>
                <div>
                  <h4 class="text-xs font-bold text-slate-805 dark:text-slate-200">${item.name}</h4>
                  <p class="text-[10px] text-slate-400 mt-0.5">${item.course} • Size: ${item.size}</p>
                </div>
              </div>
              ${window.Components.button({ variant: "outline", size: "sm", label: "Download Guide", icon: "download", onclick: `UI.showToast('Downloading syllabus resource guide...', 'success')` })}
            </div>
          `).join("")}
        </div>
      </div>
    `;
  };

  // 7. Schedule Content
  const renderSchedule = () => {
    return `
      <div class="glass-panel p-6 rounded-3xl text-left animate-fadeIn flex flex-col gap-4">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Trainer Calendar slots Planner</h3>
        <div class="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 mb-2">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
        <div class="grid grid-cols-7 gap-2 text-center font-semibold text-slate-700 dark:text-slate-350 text-xs">
          ${Array.from({ length: 28 }, (_, i) => {
            const day = i + 1;
            const hasLecture = day === 28;
            return `
              <div class="p-3 border border-slate-100 dark:border-slate-800 rounded-xl relative ${hasLecture ? 'bg-blue-500/10 border-blue-500/20' : ''}">
                <span class="${hasLecture ? 'text-blue-600 font-bold' : ''}">${day}</span>
                ${hasLecture ? '<span class="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-blue-600 rounded-full"></span>' : ''}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  };

  // 8. Live Classes Content
  const renderLiveClasses = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Trainer Live Virtual Classrooms</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Session ID</th>
                <th class="p-3">Lecture Session Title</th>
                <th class="p-3">Date</th>
                <th class="p-3">Time Slot</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${trainerLiveSessions.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.id}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.title}</td>
                  <td class="p-3">${item.date}</td>
                  <td class="p-3 font-mono text-indigo-500 font-bold">${item.time}</td>
                  <td class="p-3 text-right align-middle">
                    ${window.Components.button({ variant: "primary", size: "xs", label: "Join Meeting", onclick: `UI.handleJoinLiveClass('${item.id}')` })}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 9. Certificates Content
  const renderCertificates = () => {
    // Eligible student list
    const certificatesList = [
      { id: "CERT-2026-801", studentName: "Rohan Shinde", course: "Full Stack VR/AR Development with Unity", status: "Issued" }
    ];

    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Issued Course Certificates</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Certificate ID</th>
                <th class="p-3">Student Name</th>
                <th class="p-3">Course Module</th>
                <th class="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              ${certificatesList.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.id}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.studentName}</td>
                  <td class="p-3 text-slate-550">${item.course}</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 10. Downloads Content
  const renderDownloads = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Instructor Guidelines & Teaching Resources</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="text-indigo-500">${window.Helpers.icon("file-text", "w-6 h-6")}</div>
              <div>
                <h4 class="text-xs font-bold text-slate-800 dark:text-slate-202">Learnova Instructor Evaluation Guidelines 2026.pdf</h4>
                <p class="text-[10px] text-slate-400 mt-0.5">Teaching Guide • Size: 1.2 MB</p>
              </div>
            </div>
            ${window.Components.button({ variant: "outline", size: "sm", label: "Download Guide", icon: "download", onclick: `UI.showToast('Downloading evaluation guidelines PDF...', 'success')` })}
          </div>
        </div>
      </div>
    `;
  };

  // 11. Notifications Content
  const renderNotifications = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Announcements & bulletins</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex flex-col gap-2">
            <div class="flex justify-between items-center">
              <span class="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 font-extrabold text-[8px] uppercase tracking-wider">Corporate Bulletin</span>
              <span class="text-[9px] text-slate-400 font-mono">2026-06-27</span>
            </div>
            <h4 class="text-xs font-extrabold text-slate-850 dark:text-slate-100">Portal database maintenance announcement</h4>
            <p class="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-semibold italic">"Learnova CRM portal will undergo routine cloud database maintenance on Sunday 2026-06-29 from 02:00 to 04:00 IST."</p>
          </div>
        </div>
      </div>
    `;
  };

  // 12. Support Content
  const renderSupport = () => {
    // Local tickets mock
    const supportTickets = [
      { ticketId: "TKT-2026-004", subject: "LMS Syllabus Upload Failure", priority: "Low", status: "Resolved", date: "2026-06-25" }
    ];

    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">My Help Desk Support Tickets</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "File Ticket", icon: "plus", onclick: "UI.triggerTrainerCreateTicket()" })}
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

  // 13. Profile Content
  const renderProfile = () => {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left animate-fadeIn">
        <!-- Personal credentials -->
        <div class="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Instructor Qualifications & Profile</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            <div><span class="text-slate-400">Instructor Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentTrainer.name}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentTrainer.email}</span></div>
            <div><span class="text-slate-400">Qualifications:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentTrainer.qualifications || "M.Tech in VR/AR Gaming"}</span></div>
            <div><span class="text-slate-400">Experience Years:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentTrainer.experience || "6 Years"}</span></div>
          </div>
          <div class="border-t border-slate-100 dark:border-slate-800 pt-4 flex gap-2">
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Profile Info", onclick: "UI.showToast('Trainer profile qualifications updated.', 'success')" })}
          </div>
        </div>

        <!-- Change Password form -->
        <div class="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Change Password</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "trainer-pwd-old", type: "password", label: "Current Password", placeholder: "••••••••", required: true })}
            ${window.Components.textInput({ id: "trainer-pwd-new", type: "password", label: "New Password", placeholder: "••••••••", required: true })}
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
    case "courses": tabHtml = renderMyCourses(); break;
    case "students": tabHtml = renderStudents(); break;
    case "attendance": tabHtml = renderAttendance(); break;
    case "assignments": tabHtml = renderAssignments(); break;
    case "materials": tabHtml = renderStudyMaterials(); break;
    case "schedule": tabHtml = renderSchedule(); break;
    case "live": tabHtml = renderLiveClasses(); break;
    case "certificates": tabHtml = renderCertificates(); break;
    case "downloads": tabHtml = renderDownloads(); break;
    case "notifications": tabHtml = renderNotifications(); break;
    case "support": tabHtml = renderSupport(); break;
    case "profile": tabHtml = renderProfile(); break;
    default: tabHtml = renderDashboard(); break;
  }

  // Header Title mapping
  const titles = {
    dashboard: "Instructor Dashboard Overview",
    courses: "My Assigned Course Modules",
    students: "My Enrolled Students",
    attendance: "Class Attendance Registry",
    assignments: "Assignment Review & Grading Desk",
    materials: "Syllabus Guides Repository",
    schedule: "Daily slots Calendar",
    live: "Live Zoom Classrooms",
    certificates: "Issued Course Certificates",
    downloads: "Guidelines & Resource files",
    notifications: "Zonal Bulletins",
    support: "Help Desk Support desk",
    profile: "Instructor profile & Credentials"
  };

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Trainer Instructor Workspace</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">${titles[currentTab] || "Trainer Dashboard"}</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Assigned mentor: <span class="font-extrabold text-slate-700 dark:text-slate-300">${currentTrainer.name || "Anil Mehta"}</span></p>
      </div>

      <!-- Tab Content HTML -->
      ${tabHtml}

      <!-- Mount modals -->
      <div id="trainer-modal-mount"></div>
    </div>
  `;
};
