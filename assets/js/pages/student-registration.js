/*
  =========================================
  LEARNOVA FRANCHISE HUB - STUDENT REGISTRATION
  =========================================
  Student admissions forms, success panels, and registration status lookups.
*/

window.Pages = window.Pages || {};

// 1. Student Registration Form & Success Compiler
window.Pages.studentRegistration = function({ step = "form", regDetails = null } = {}) {
  // Navigation Navbar (identical to Landing/Portal)
  const navbarHtml = `
    <nav class="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between select-none">
      <!-- Logo -->
      <a href="javascript:UI.navigateTo('landing')" class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
        </div>
        <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova</span>
      </a>

      <!-- Status banner -->
      <div class="hidden sm:flex items-center gap-2">
        <div class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Student Onboarding</span>
      </div>

      <!-- Right Action -->
      <div class="flex items-center gap-3">
        <button onclick="UI.toggleThemeDirect()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none">
          <span class="dark:hidden">${window.Helpers.icon("moon", "w-4.5 h-4.5")}</span>
          <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-4.5 h-4.5")}</span>
        </button>
        ${window.Components.button({ variant: "outline", size: "sm", label: "Back to Home", onclick: "UI.navigateTo('landing')" })}
      </div>
    </nav>
  `;

  let contentHtml = "";

  if (step === "form") {
    // 1. RENDER ADMISSIONS FORM
    contentHtml = `
      <section class="py-12 px-6 max-w-3xl w-full mx-auto flex flex-col gap-6">
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Enrollment Application</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-display">Student Registration Form</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Apply to join Learnova STEM classes. Registrations are vetted for approval by counselors.</p>
        </div>

        <!-- Form Layout Wrapper -->
        ${window.Components.card({
          body: `
            <form id="student-admissions-form" onsubmit="UI.handleStudentRegisterSubmit(event)" class="flex flex-col gap-8 text-left">
              
              <!-- Segment A: Personal Info -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">1. Personal Information</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "Full Name", id: "std-reg-name", placeholder: "e.g. Ananya Iyer", required: true, icon: "user" })}
                  ${window.Components.textInput({ label: "Mobile Number", id: "std-reg-phone", placeholder: "e.g. 9876543210", required: true, icon: "phone" })}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div class="sm:col-span-2">
                    ${window.Components.textInput({ label: "Email Address", id: "std-reg-email", type: "email", placeholder: "e.g. student@gmail.com", required: true, icon: "mail" })}
                  </div>
                  <div>
                    ${window.Components.textInput({ label: "Date of Birth", id: "std-reg-dob", type: "date", required: true })}
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  ${window.Components.select({ 
                    label: "Gender", 
                    id: "std-reg-gender", 
                    options: [
                      { value: "", label: "-- Select Gender --" },
                      { value: "male", label: "Male" },
                      { value: "female", label: "Female" },
                      { value: "other", label: "Other" }
                    ], 
                    required: true 
                  })}
                </div>
              </div>

              <!-- Segment B: Course Info -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">2. Course Information</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.select({ 
                    label: "Course Selection", 
                    id: "std-reg-course", 
                    options: [
                      { value: "", label: "-- Select Course --" },
                      { value: "vr-science", label: "VR STEM Science Lab" },
                      { value: "ai-coding", label: "AI & Neural Networks" },
                      { value: "iot-robotics", label: "Robotics & Hardware" }
                    ], 
                    required: true 
                  })}
                  ${window.Components.select({ 
                    label: "Preferred Batch Schedule", 
                    id: "std-reg-batch", 
                    options: [
                      { value: "", label: "-- Select Batch --" },
                      { value: "weekday-morning", label: "Weekday Morning (09:00 AM - 11:00 AM)" },
                      { value: "weekday-evening", label: "Weekday Evening (04:00 PM - 06:00 PM)" },
                      { value: "weekend-afternoon", label: "Weekend Afternoon (02:00 PM - 04:00 PM)" }
                    ], 
                    required: true 
                  })}
                </div>
                
                <div class="flex flex-col gap-2">
                  <span class="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Learning Mode</span>
                  <div class="flex gap-6 mt-1">
                    ${window.Components.radio({ label: "Online (Virtual Room)", name: "std-reg-mode", id: "mode-online", value: "online", checked: true })}
                    ${window.Components.radio({ label: "Offline (Local Zonal Center)", name: "std-reg-mode", id: "mode-offline", value: "offline" })}
                    ${window.Components.radio({ label: "Hybrid Mode", name: "std-reg-mode", id: "mode-hybrid", value: "hybrid" })}
                  </div>
                </div>
              </div>

              <!-- Segment C: Address -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">3. Physical Address</h3>
                ${window.Components.textInput({ label: "Street Address", id: "std-reg-address", placeholder: "House No, Street Name, Area Local...", required: true, icon: "map-pin" })}
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  ${window.Components.textInput({ label: "City", id: "std-reg-city", placeholder: "e.g. Chennai", required: true })}
                  ${window.Components.textInput({ label: "State", id: "std-reg-state", placeholder: "e.g. Tamil Nadu", required: true })}
                  ${window.Components.textInput({ label: "Pincode", id: "std-reg-pincode", placeholder: "e.g. 600001", required: true })}
                </div>
              </div>

              <!-- Segment D: Document Uploads -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">4. Verification Attachments</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <!-- Passport photo uploader wrapper -->
                  <div class="flex flex-col gap-2">
                    ${window.Components.fileUpload({ id: "std-upload-photo", label: "Passport Sized Photo", desc: "Select applicant photo" })}
                    <div id="photo-upload-status" class="text-[10px] text-slate-400">Maximum size 5MB. PNG/JPG format only.</div>
                  </div>
                  <!-- Government ID uploader wrapper -->
                  <div class="flex flex-col gap-2">
                    ${window.Components.fileUpload({ id: "std-upload-govid", label: "Government Photo ID Card", desc: "Aadhaar Card, Passport, or Birth Cert." })}
                    <div id="govid-upload-status" class="text-[10px] text-slate-400">Maximum size 5MB. PDF/JPG/PNG format only.</div>
                  </div>
                </div>
              </div>

              <!-- Submit Buttons block -->
              <div class="flex justify-end gap-3 items-center border-t border-slate-100 dark:border-slate-800 pt-5">
                <span id="reg-form-loader-spinner" class="hidden">${window.Components.loader("w-5 h-5")}</span>
                ${window.Components.button({ variant: "outline", size: "md", label: "Cancel", onclick: "UI.navigateTo('landing')" })}
                ${window.Components.button({ variant: "primary", size: "md", label: "Submit Application", icon: "clipboard-signature", id: "std-reg-submit-btn" })}
              </div>

            </form>
          `
        })}
      </section>
    `;
  } else {
    // 2. RENDER SUCCESS SCREEN
    const badgeStyles = {
      Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
    };

    contentHtml = `
      <section class="py-20 px-6 max-w-md w-full mx-auto flex flex-col justify-center min-h-[75vh]">
        ${window.Components.card({
          title: `
            <div class="flex items-center gap-2 w-full justify-center text-center">
              <div class="text-emerald-500 flex-shrink-0">${window.Helpers.icon("check-circle", "w-5 h-5")}</div>
              <span class="text-sm font-extrabold text-slate-800 dark:text-slate-100 font-display">Registration Successful</span>
            </div>
          `,
          body: `
            <div class="flex flex-col items-center text-center gap-4 py-2">
              <div class="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-xl shadow-inner">
                ${window.Helpers.icon("clipboard-check", "w-6 h-6")}
              </div>
              
              <div class="flex flex-col gap-1.5">
                <h2 class="text-lg font-black text-slate-800 dark:text-slate-100 leading-none">${regDetails.data.name}</h2>
                <div class="text-[10px] text-slate-400 font-semibold tracking-wider mt-0.5">Registration Number: <code class="text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-bold">${regDetails.regNumber}</code></div>
              </div>

              <!-- Status badge row -->
              <div class="flex flex-col items-center gap-1.5 border border-slate-200/50 dark:border-slate-800/50 bg-slate-100/30 dark:bg-slate-900/10 rounded-xl p-3 w-full max-w-xs mt-2">
                <span class="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Review Status</span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${badgeStyles[regDetails.status]}">${regDetails.status} Admin Approval</span>
              </div>

              <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-2 max-w-xs">
                Your application has been received and queued in our EspoCRM database. Admissions counselors will verify uploaded documents shortly. You will receive an SMS and email notification upon approval.
              </p>
            </div>
          `,
          footer: `
            <div class="flex gap-2.5 justify-end w-full">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Check Status", onclick: "UI.navigateTo('student-status')" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Return Home", onclick: "UI.navigateTo('landing')" })}
            </div>
          `
        })}
      </section>
    `;
  }

  // 3. Compile Public Footer (identical to Portal)
  const footerHtml = `
    <footer class="py-6 px-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 select-none text-center text-xs text-slate-400">
      <div class="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>&copy; 2026 Learnova Franchise Hub. Admission Portal.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="javascript:UI.navigateTo('student-status')" class="hover:text-blue-500 transition-colors">Application Tracker</a>
        </div>
      </div>
    </footer>
  `;

  return {
    navbarHtml,
    contentHtml,
    footerHtml
  };
};

// 2. Student Application Status Search Compiler
window.Pages.studentStatus = function({ statusDetails = null } = {}) {
  // Navigation Navbar
  const navbarHtml = `
    <nav class="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between select-none">
      <!-- Logo -->
      <a href="javascript:UI.navigateTo('landing')" class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
          <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
        </div>
        <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova</span>
      </a>
      <div class="hidden sm:flex items-center gap-2">
        <div class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Application Tracker</span>
      </div>
      <div class="flex items-center gap-3">
        <button onclick="UI.toggleThemeDirect()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100">
          <span class="dark:hidden">${window.Helpers.icon("moon", "w-4.5 h-4.5")}</span>
          <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-4.5 h-4.5")}</span>
        </button>
        ${window.Components.button({ variant: "outline", size: "sm", label: "Apply Online", onclick: "UI.navigateTo('student-registration')" })}
      </div>
    </nav>
  `;

  // Render Status Results Card if available
  let resultCardHtml = "";
  if (statusDetails) {
    const statusBadges = {
      Approved: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      Rejected: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
    };

    const statusDescriptions = {
      Approved: "Your application has been verified by the territorial counselor! Your welcome pack and portal login coordinates have been dispatched to your email address.",
      Pending: "Your application files are currently undergoing document audits and zoning protections reviews. Please check back in 24 hours.",
      Rejected: "Your application did not satisfy our territory limits or verification criteria. Please contact the administrative head office for details."
    };

    const statusIcons = {
      Approved: "check-circle",
      Pending: "clock",
      Rejected: "x-circle"
    };

    const statusIconColors = {
      Approved: "text-emerald-500",
      Pending: "text-amber-500",
      Rejected: "text-red-500"
    };

    const style = statusBadges[statusDetails.status] || "bg-slate-100 dark:bg-slate-800 text-slate-500";
    const desc = statusDescriptions[statusDetails.status] || "No update reported.";
    const icon = statusIcons[statusDetails.status] || "alert-circle";
    const iconColor = statusIconColors[statusDetails.status] || "text-slate-500";

    resultCardHtml = `
      <div class="mt-6 flex flex-col gap-1 border-t border-slate-100 dark:border-slate-800 pt-5">
        <div class="flex items-center justify-between">
          <div class="flex flex-col leading-tight">
            <span class="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-bold">Applicant</span>
            <span class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${statusDetails.name}</span>
          </div>
          
          <span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${style}">
            ${statusDetails.status}
          </span>
        </div>

        <div class="flex gap-3 bg-slate-50/50 dark:bg-slate-900/10 rounded-xl p-3.5 mt-3 border border-slate-200/30 dark:border-slate-800/30 align-top">
          <div class="${iconColor} mt-0.5 flex-shrink-0">${window.Helpers.icon(icon, "w-4.5 h-4.5")}</div>
          <div class="flex flex-col text-left gap-1">
            <span class="text-[10px] font-bold text-slate-700 dark:text-slate-300">Milestone Status Details</span>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">${desc}</p>
          </div>
        </div>
      </div>
    `;
  }

  const contentHtml = `
    <section class="py-20 px-6 max-w-md w-full mx-auto flex flex-col justify-center min-h-[70vh]">
      <!-- Search lookup card -->
      ${window.Components.card({
        title: "Track Admission Application",
        body: `
          <form id="student-status-lookup-form" onsubmit="UI.handleStudentStatusCheck(event)" class="flex flex-col gap-4 text-left">
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Enter your registered corporate email address or registration code (e.g. <code>REG-2026-001</code>) to track your review queue.
            </p>
            ${window.Components.textInput({ label: "Lookup Reference", id: "status-query-ref", placeholder: "e.g. reg-2026-001 or email@domain.com", required: true, icon: "search" })}
            
            <div class="flex justify-end gap-3 items-center mt-2">
              <span id="status-search-loader" class="hidden">${window.Components.loader("w-5 h-5")}</span>
              ${window.Components.button({ variant: "primary", size: "sm", label: "Search CRM Record", id: "status-search-btn" })}
            </div>
            
            <!-- Result wrapper -->
            ${resultCardHtml}
          </form>
        `
      })}
    </section>
  `;

  const footerHtml = `
    <footer class="py-6 px-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 select-none text-center text-xs text-slate-400">
      <div class="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>&copy; 2026 Learnova Franchise Hub. Admission Tracker.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="javascript:UI.navigateTo('student-registration')" class="hover:text-blue-500 transition-colors">Admission Form</a>
        </div>
      </div>
    </footer>
  `;

  return {
    navbarHtml,
    contentHtml,
    footerHtml
  };
};
