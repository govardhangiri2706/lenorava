/*
  =========================================
  LEARNOVA FRANCHISE HUB - CHANNEL PARTNER REGISTRATION
  =========================================
  Channel partner onboarding form, success card, and application status tracking dashboard.
*/

window.Pages = window.Pages || {};

// 1. Partner Onboarding Form & Success Page Compiler
window.Pages.channelPartnerRegistration = function({ step = "form", regDetails = null } = {}) {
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
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Referrals Portal</span>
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
    // RENDER PARTNER FORM
    contentHtml = `
      <section class="py-12 px-6 max-w-3xl w-full mx-auto flex flex-col gap-6">
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Global Network</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-display">Channel Partner Registration</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Join our referrals program. Submit your credentials to log pipeline leads in CRM.</p>
        </div>

        <!-- Form Card Wrapper -->
        ${window.Components.card({
          body: `
            <form id="partner-onboarding-form" onsubmit="UI.handlePartnerRegisterSubmit(event)" class="flex flex-col gap-8 text-left">
              
              <!-- Segment A: Personal Info -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">1. Personal Information</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "Full Name", id: "prt-reg-name", placeholder: "e.g. Subramanian S.", required: true, icon: "user" })}
                  ${window.Components.textInput({ label: "Mobile Number", id: "prt-reg-phone", placeholder: "e.g. 9876543210", required: true, icon: "phone" })}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div class="sm:col-span-2">
                    ${window.Components.textInput({ label: "Email Address", id: "prt-reg-email", type: "email", placeholder: "e.g. refer@domain.com", required: true, icon: "mail" })}
                  </div>
                  <div>
                    ${window.Components.textInput({ label: "Date of Birth", id: "prt-reg-dob", type: "date", required: true })}
                  </div>
                </div>
              </div>

              <!-- Segment B: Business Info -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">2. Business / Career Status</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "Organization / Company Name (Optional)", id: "prt-reg-company", placeholder: "e.g. Subbu Consultants Group", icon: "briefcase" })}
                  ${window.Components.textInput({ label: "Current Occupation", id: "prt-reg-occupation", placeholder: "e.g. Independent Sales Agent", required: true })}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "Years of Professional Experience", id: "prt-reg-exp", placeholder: "e.g. 6 years in EdTech sales", required: true })}
                  ${window.Components.textInput({ label: "Preferred Working Territory Region", id: "prt-reg-region", placeholder: "e.g. Madurai & Coimbatore Zonal Areas", required: true, icon: "globe" })}
                </div>
              </div>

              <!-- Segment C: Address -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">3. Registered Address</h3>
                ${window.Components.textInput({ label: "Complete Address Details", id: "prt-reg-address", placeholder: "Street Name, Local building info...", required: true, icon: "map-pin" })}
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  ${window.Components.textInput({ label: "City", id: "prt-reg-city", placeholder: "e.g. Madurai", required: true })}
                  ${window.Components.textInput({ label: "State", id: "prt-reg-state", placeholder: "e.g. Tamil Nadu", required: true })}
                  ${window.Components.textInput({ label: "Pincode", id: "prt-reg-pincode", placeholder: "e.g. 625001", required: true })}
                </div>
              </div>

              <!-- Segment D: Professional Details -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">4. Partner Competency Details</h3>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  ${window.Components.select({ 
                    label: "Prior Referral Experience", 
                    id: "prt-reg-ref-exp", 
                    options: [
                      { value: "", label: "-- Prior Experience --" },
                      { value: "heavy", label: "Active referral agent (10+ leads/mo)" },
                      { value: "moderate", label: "Occasional referring (2-5 leads/mo)" },
                      { value: "none", label: "No prior referral experience" }
                    ], 
                    required: true 
                  })}
                  ${window.Components.select({ 
                    label: "Sales Competency", 
                    id: "prt-reg-sales", 
                    options: [
                      { value: "", label: "-- Select Sales Scale --" },
                      { value: "expert", label: "Expert sales closer" },
                      { value: "intermediate", label: "Lead generator only" },
                      { value: "none", label: "Passive network connection only" }
                    ], 
                    required: true 
                  })}
                  ${window.Components.select({ 
                    label: "Existing Network Size", 
                    id: "prt-reg-network", 
                    options: [
                      { value: "", label: "-- Network Size --" },
                      { value: "under-100", label: "Under 100 educators/landlords" },
                      { value: "100-500", label: "100 - 500 connections" },
                      { value: "above-500", label: "Above 500 active contacts" }
                    ], 
                    required: true 
                  })}
                </div>
                ${window.Components.textarea({ label: "Why do you want to become a Learnova Channel Partner?", id: "prt-reg-why", placeholder: "Describe your strategy, target schools roster, and how you will generate franchise builder leads...", rows: 3, required: true })}
              </div>

              <!-- Segment E: Documents -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">5. Supporting Upload Credentials</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    ${window.Components.fileUpload({ id: "prt-upload-photo", label: "Passport Photo", desc: "Select partner image" })}
                    <div class="text-[10px] text-slate-400 mt-1">PNG/JPG under 5MB.</div>
                  </div>
                  <div>
                    ${window.Components.fileUpload({ id: "prt-upload-govid", label: "Government Photo ID Card", desc: "Aadhaar Card, PAN, or Passport" })}
                    <div class="text-[10px] text-slate-400 mt-1">PDF/JPG under 5MB.</div>
                  </div>
                  <div>
                    ${window.Components.fileUpload({ id: "prt-upload-resume", label: "Resume / CV Profile", desc: "Upload professional background doc" })}
                    <div class="text-[10px] text-slate-400 mt-1">PDF/DOCX under 5MB.</div>
                  </div>
                  <div>
                    ${window.Components.fileUpload({ id: "prt-upload-bizprofile", label: "Audited Corporate Portfolio (Optional)", desc: "Upload corporate network deck" })}
                    <div class="text-[10px] text-slate-400 mt-1">PDF under 5MB.</div>
                  </div>
                </div>
              </div>

              <!-- Action buttons -->
              <div class="flex justify-end gap-3 items-center border-t border-slate-100 dark:border-slate-800 pt-5">
                <span id="prt-form-loader-spinner" class="hidden">${window.Components.loader("w-5 h-5")}</span>
                ${window.Components.button({ variant: "outline", size: "md", label: "Cancel", onclick: "UI.navigateTo('landing')" })}
                ${window.Components.button({ variant: "primary", size: "md", label: "Register Referral Account", icon: "user-plus", id: "prt-reg-submit-btn" })}
              </div>

            </form>
          `
        })}
      </section>
    `;
  } else {
    // RENDER PARTNER SUCCESS CARD
    const badgeStyles = {
      Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
    };

    contentHtml = `
      <section class="py-20 px-6 max-w-md w-full mx-auto flex flex-col justify-center min-h-[75vh]">
        ${window.Components.card({
          title: `
            <div class="flex items-center gap-2 w-full justify-center text-center">
              <div class="text-emerald-500 flex-shrink-0">${window.Helpers.icon("check-circle", "w-5 h-5")}</div>
              <span class="text-sm font-extrabold text-slate-800 dark:text-slate-100 font-display">Registration Submitted</span>
            </div>
          `,
          body: `
            <div class="flex flex-col items-center text-center gap-4 py-2">
              <div class="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-xl shadow-inner">
                ${window.Helpers.icon("user-check", "w-6 h-6")}
              </div>
              
              <div class="flex flex-col gap-1.5">
                <h2 class="text-lg font-black text-slate-800 dark:text-slate-100 leading-none">${regDetails.data.name}</h2>
                <div class="text-[10px] text-slate-400 font-semibold tracking-wider mt-0.5">Application Number: <code class="text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-bold">${regDetails.appNumber}</code></div>
              </div>

              <!-- Status badge row -->
              <div class="flex flex-col items-center gap-1.5 border border-slate-200/50 dark:border-slate-800/50 bg-slate-100/30 dark:bg-slate-900/10 rounded-xl p-3 w-full max-w-xs mt-2">
                <span class="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Review Status</span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${badgeStyles[regDetails.status]}">${regDetails.status} Admin Approval</span>
              </div>

              <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-2 max-w-xs">
                Your partner onboarding request has been queued in the EspoCRM database. Our Partnership Team will audit credentials and call you shortly to map commissions agreements.
              </p>
            </div>
          `,
          footer: `
            <div class="flex gap-2.5 justify-end w-full">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Track Status", onclick: "UI.navigateTo('channel-partner-status')" })}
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
        <div>&copy; 2026 Learnova Franchise Hub. Referrals Board.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="javascript:UI.navigateTo('channel-partner-status')" class="hover:text-blue-500 transition-colors">Partner Tracker</a>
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

// 2. Partner Status Lookup Page Compiler
window.Pages.channelPartnerStatus = function({ statusDetails = null } = {}) {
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
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Referrals Tracker</span>
      </div>
      <div class="flex items-center gap-3">
        <button onclick="UI.toggleThemeDirect()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100">
          <span class="dark:hidden">${window.Helpers.icon("moon", "w-4.5 h-4.5")}</span>
          <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-4.5 h-4.5")}</span>
        </button>
        ${window.Components.button({ variant: "outline", size: "sm", label: "Register CP Agent", onclick: "UI.navigateTo('channel-partner-registration')" })}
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
      Approved: "Your channel partner application has been approved! Zonal marketing materials package and referrals tracking dashboards have been sent to your email.",
      Pending: "Your application is currently undergoing references validation and target region credentials audits. Please wait.",
      Rejected: "Your application was rejected. Please contact the partnership head office for more detailed feedback."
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
            <span class="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-bold">Partner Agent</span>
            <span class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${statusDetails.name}</span>
          </div>
          
          <span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${style}">
            ${statusDetails.status}
          </span>
        </div>

        <div class="flex gap-3 bg-slate-50/50 dark:bg-slate-900/10 rounded-xl p-3.5 mt-3 border border-slate-200/30 dark:border-slate-800/30 align-top">
          <div class="${iconColor} mt-0.5 flex-shrink-0">${window.Helpers.icon(icon, "w-4.5 h-4.5")}</div>
          <div class="flex flex-col text-left gap-1">
            <span class="text-[10px] font-bold text-slate-700 dark:text-slate-300">Referrals Activation Status</span>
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
        title: "Track Partner Application",
        body: `
          <form id="partner-status-lookup-form" onsubmit="UI.handlePartnerStatusCheck(event)" class="flex flex-col gap-4 text-left">
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Enter your registered corporate email address or application number (e.g. <code>CP-2026-001</code>) to track your registration.
            </p>
            ${window.Components.textInput({ label: "Lookup Reference", id: "prt-status-query-ref", placeholder: "e.g. cp-2026-001 or partner@domain.com", required: true, icon: "search" })}
            
            <div class="flex justify-end gap-3 items-center mt-2">
              <span id="prt-status-search-loader" class="hidden">${window.Components.loader("w-5 h-5")}</span>
              ${window.Components.button({ variant: "primary", size: "sm", label: "Search CRM Record", id: "prt-status-search-btn" })}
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
        <div>&copy; 2026 Learnova Franchise Hub. Partner Tracker.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="javascript:UI.navigateTo('channel-partner-registration')" class="hover:text-blue-500 transition-colors">Partner Form</a>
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
