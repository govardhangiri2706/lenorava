/*
  =========================================
  LEARNOVA FRANCHISE HUB - FRANCHISE APPLICATION
  =========================================
  Franchise partnership form, success card, and application status lookup portal.
*/

window.Pages = window.Pages || {};

// 1. Franchise Application Form & Success Page Compiler
window.Pages.franchiseApplication = function({ step = "form", regDetails = null } = {}) {
  // Staging Top Navbar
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
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Franchise Onboarding</span>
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
    // RENDER FRANCHISE APPLICATION FORM
    contentHtml = `
      <section class="py-12 px-6 max-w-3xl w-full mx-auto flex flex-col gap-6">
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Academy Expansion</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-display">Franchise Application Form</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Own and operate a VR STEM learning center. Applications undergo territory checks for approval.</p>
        </div>

        <!-- Form Card Wrapper -->
        ${window.Components.card({
          body: `
            <form id="franchise-onboarding-form" onsubmit="UI.handleFranchiseRegisterSubmit(event)" class="flex flex-col gap-8 text-left">
              
              <!-- Segment A: Personal Details -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">1. Applicant Details</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "Full Name", id: "fran-reg-name", placeholder: "e.g. Ramanathan K.", required: true, icon: "user" })}
                  ${window.Components.textInput({ label: "Company Name (Optional)", id: "fran-reg-company", placeholder: "e.g. Ramanathan Academies Pvt Ltd", icon: "briefcase" })}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "Email Address", id: "fran-reg-email", type: "email", placeholder: "e.g. partner@domain.com", required: true, icon: "mail" })}
                  ${window.Components.textInput({ label: "Mobile Number", id: "fran-reg-phone", placeholder: "e.g. 9876543210", required: true, icon: "phone" })}
                </div>
              </div>

              <!-- Segment B: Business Details -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">2. Business Background</h3>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div class="sm:col-span-2">
                    ${window.Components.textInput({ label: "Prior Business Experience (Years)", id: "fran-reg-exp", placeholder: "e.g. 5 Years in Retail Franchise operations", required: true })}
                  </div>
                  <div>
                    ${window.Components.select({ 
                      label: "Preferred Model Type", 
                      id: "fran-reg-model", 
                      options: [
                        { value: "", label: "-- Model --" },
                        { value: "FOFO", label: "FOFO (Franchise Owned operated)" },
                        { value: "FICO", label: "FICO (Franchise Invested Company operated)" }
                      ], 
                      required: true 
                    })}
                  </div>
                </div>
                ${window.Components.textInput({ label: "Details of Existing Business Entity (If any)", id: "fran-reg-exist", placeholder: "Describe active franchise centers, schools, or software businesses owned...", icon: "globe" })}
              </div>

              <!-- Segment C: Investment & Location Details -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">3. Investment Capacity & Target Region</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.select({ 
                    label: "Investment Capital Capacity", 
                    id: "fran-reg-invest", 
                    options: [
                      { value: "", label: "-- Select Investment --" },
                      { value: "5-8L", label: "₹5,00,000 - ₹8,00,000" },
                      { value: "8-12L", label: "₹8,00,000 - ₹12,00,000" },
                      { value: "12-20L", label: "₹12,00,000 - ₹20,00,000" },
                      { value: "above-20L", label: "Above ₹20,00,000" }
                    ], 
                    required: true 
                  })}
                  ${window.Components.textInput({ label: "Number of Proposed STEM Centers", id: "fran-reg-count", type: "number", placeholder: "e.g. 1 center", required: true, icon: "award" })}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "Proposed Target City", id: "fran-reg-target-city", placeholder: "e.g. Coimbatore", required: true })}
                  ${window.Components.textInput({ label: "Proposed Target State", id: "fran-reg-target-state", placeholder: "e.g. Tamil Nadu", required: true })}
                </div>
              </div>

              <!-- Segment D: Address -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">4. Registered Business Address</h3>
                ${window.Components.textInput({ label: "Complete Corporate / Personal Address", id: "fran-reg-address", placeholder: "Office door No, Building Name, Street...", required: true, icon: "map-pin" })}
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  ${window.Components.textInput({ label: "City", id: "fran-reg-city", placeholder: "Chennai", required: true })}
                  ${window.Components.textInput({ label: "State", id: "fran-reg-state", placeholder: "Tamil Nadu", required: true })}
                  ${window.Components.textInput({ label: "Pincode", id: "fran-reg-pincode", placeholder: "600001", required: true })}
                </div>
              </div>

              <!-- Segment E: Document Uploads -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">5. Verification Credentials</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <!-- Col 1 -->
                  <div class="flex flex-col gap-4">
                    <div>
                      ${window.Components.fileUpload({ id: "fran-upload-photo", label: "Applicant Passport Photo", desc: "Select owner image" })}
                      <div class="text-[10px] text-slate-400 mt-1">PNG/JPG under 5MB.</div>
                    </div>
                    <div>
                      ${window.Components.fileUpload({ id: "fran-upload-govid", label: "Government Photo ID Card", desc: "Aadhaar Card, PAN, or Passport" })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF/JPG under 5MB.</div>
                    </div>
                    <div>
                      ${window.Components.fileUpload({ id: "fran-upload-bizproof", label: "Business Entity Registration Proof", desc: "GST certificate / Trade license" })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF under 5MB.</div>
                    </div>
                  </div>
                  <!-- Col 2 -->
                  <div class="flex flex-col gap-4">
                    <div>
                      ${window.Components.fileUpload({ id: "fran-upload-addrproof", label: "Business Location Address Proof", desc: "Utility bill / Rent agreement" })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF under 5MB.</div>
                    </div>
                    <div>
                      ${window.Components.fileUpload({ id: "fran-upload-investproof", label: "Proof of Financial Net Worth", desc: "Bank statement / Auditor cert." })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF under 5MB.</div>
                    </div>
                    <div>
                      ${window.Components.fileUpload({ id: "fran-upload-resume", label: "Resume / Company Profile (Optional)", desc: "Corporate credentials deck" })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF under 5MB.</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Action buttons -->
              <div class="flex justify-end gap-3 items-center border-t border-slate-100 dark:border-slate-800 pt-5">
                <span id="fran-form-loader-spinner" class="hidden">${window.Components.loader("w-5 h-5")}</span>
                ${window.Components.button({ variant: "outline", size: "md", label: "Cancel", onclick: "UI.navigateTo('landing')" })}
                ${window.Components.button({ variant: "primary", size: "md", label: "Submit Franchise Request", icon: "file-signature", id: "fran-reg-submit-btn" })}
              </div>

            </form>
          `
        })}
      </section>
    `;
  } else {
    // RENDER FRANCHISE APPLICATION SUCCESS CARD
    const badgeStyles = {
      Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
    };

    contentHtml = `
      <section class="py-20 px-6 max-w-md w-full mx-auto flex flex-col justify-center min-h-[75vh]">
        ${window.Components.card({
          title: `
            <div class="flex items-center gap-2 w-full justify-center text-center">
              <div class="text-emerald-500 flex-shrink-0">${window.Helpers.icon("check-circle", "w-5 h-5")}</div>
              <span class="text-sm font-extrabold text-slate-800 dark:text-slate-100 font-display">Application Submitted</span>
            </div>
          `,
          body: `
            <div class="flex flex-col items-center text-center gap-4 py-2">
              <div class="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-xl shadow-inner">
                ${window.Helpers.icon("briefcase", "w-6 h-6")}
              </div>
              
              <div class="flex flex-col gap-1.5">
                <h2 class="text-lg font-black text-slate-800 dark:text-slate-100 leading-none">${regDetails.data.company || regDetails.data.name}</h2>
                <div class="text-[10px] text-slate-400 font-semibold tracking-wider mt-0.5">Application Number: <code class="text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-bold">${regDetails.appNumber}</code></div>
              </div>

              <!-- Status badge row -->
              <div class="flex flex-col items-center gap-1.5 border border-slate-200/50 dark:border-slate-800/50 bg-slate-100/30 dark:bg-slate-900/10 rounded-xl p-3 w-full max-w-xs mt-2">
                <span class="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Review Status</span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${badgeStyles[regDetails.status]}">${regDetails.status} Admin Approval</span>
              </div>

              <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-2 max-w-xs">
                Your franchise request is under review. Our Franchise Team will contact you soon to coordinate zoning maps, territorial safeguards, and auditing checklists.
              </p>
            </div>
          `,
          footer: `
            <div class="flex gap-2.5 justify-end w-full">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Track Status", onclick: "UI.navigateTo('franchise-status')" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Return Home", onclick: "UI.navigateTo('landing')" })}
            </div>
          `
        })}
      </section>
    `;
  }

  // 3. Compile Public Footer (identical to Student Reg)
  const footerHtml = `
    <footer class="py-6 px-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 select-none text-center text-xs text-slate-400">
      <div class="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>&copy; 2026 Learnova Franchise Hub. Franchise Board.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="javascript:UI.navigateTo('franchise-status')" class="hover:text-blue-500 transition-colors">Franchise Tracker</a>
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

// 2. Franchise Status Lookup Page Compiler
window.Pages.franchiseStatus = function({ statusDetails = null } = {}) {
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
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Franchise Tracker</span>
      </div>
      <div class="flex items-center gap-3">
        <button onclick="UI.toggleThemeDirect()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100">
          <span class="dark:hidden">${window.Helpers.icon("moon", "w-4.5 h-4.5")}</span>
          <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-4.5 h-4.5")}</span>
        </button>
        ${window.Components.button({ variant: "outline", size: "sm", label: "Apply for Franchise", onclick: "UI.navigateTo('franchise-application')" })}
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
      Approved: "Your franchise request has been approved! Zonal territory safeguards are now active. Our onboarding team will contact you to sign corporate agreements.",
      Pending: "Your application is currently undergoing territory zoning conflicts checks and capital net worth validation audits. Please wait.",
      Rejected: "Your application was rejected due to an active zoning conflict in your target region or failure to meet net worth requirements."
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
            <span class="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-bold">Inquirer</span>
            <span class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${statusDetails.owner}</span>
            <span class="text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-semibold">${statusDetails.company}</span>
          </div>
          
          <span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${style}">
            ${statusDetails.status}
          </span>
        </div>

        <div class="flex gap-3 bg-slate-50/50 dark:bg-slate-900/10 rounded-xl p-3.5 mt-3 border border-slate-200/30 dark:border-slate-800/30 align-top">
          <div class="${iconColor} mt-0.5 flex-shrink-0">${window.Helpers.icon(icon, "w-4.5 h-4.5")}</div>
          <div class="flex flex-col text-left gap-1">
            <span class="text-[10px] font-bold text-slate-700 dark:text-slate-300">Zonal Safeguards Update</span>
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
        title: "Track Franchise Application",
        body: `
          <form id="franchise-status-lookup-form" onsubmit="UI.handleFranchiseStatusCheck(event)" class="flex flex-col gap-4 text-left">
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Enter your registered corporate email address or application number (e.g. <code>APP-2026-001</code>) to track your zoning audits.
            </p>
            ${window.Components.textInput({ label: "Lookup Reference", id: "fran-status-query-ref", placeholder: "e.g. app-2026-001 or partner@domain.com", required: true, icon: "search" })}
            
            <div class="flex justify-end gap-3 items-center mt-2">
              <span id="fran-status-search-loader" class="hidden">${window.Components.loader("w-5 h-5")}</span>
              ${window.Components.button({ variant: "primary", size: "sm", label: "Search CRM Pipeline", id: "fran-status-search-btn" })}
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
        <div>&copy; 2026 Learnova Franchise Hub. Franchise Tracker.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="javascript:UI.navigateTo('franchise-application')" class="hover:text-blue-500 transition-colors">Franchise Form</a>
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
