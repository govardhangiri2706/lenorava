/*
  =========================================
  LEARNOVA FRANCHISE HUB - INVESTOR REGISTRATION
  =========================================
  Investor partnership form, success card, and status tracker lookup interface.
*/

window.Pages = window.Pages || {};

// 1. Investor Form & Success Page Compiler
window.Pages.investorRegistration = function({ step = "form", regDetails = null } = {}) {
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
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Capital Board</span>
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
    // RENDER INVESTOR FORM
    contentHtml = `
      <section class="py-12 px-6 max-w-3xl w-full mx-auto flex flex-col gap-6">
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Wealth Capital</span>
          <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-display">Investor Application Form</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Partner with Learnova STEM expansions. Submissions are reviewed for zoning protections.</p>
        </div>

        <!-- Form Card Wrapper -->
        ${window.Components.card({
          body: `
            <form id="investor-onboarding-form" onsubmit="UI.handleInvestorRegisterSubmit(event)" class="flex flex-col gap-8 text-left">
              
              <!-- Segment A: Personal Details -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">1. Personal Details</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "Full Name", id: "inv-reg-name", placeholder: "e.g. Subbu Capital Group", required: true, icon: "user" })}
                  ${window.Components.textInput({ label: "Mobile Number", id: "inv-reg-phone", placeholder: "e.g. 9876543210", required: true, icon: "phone" })}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div class="sm:col-span-2">
                    ${window.Components.textInput({ label: "Email Address", id: "inv-reg-email", type: "email", placeholder: "e.g. investor@domain.com", required: true, icon: "mail" })}
                  </div>
                  <div>
                    ${window.Components.textInput({ label: "Date of Birth", id: "inv-reg-dob", type: "date", required: true })}
                  </div>
                </div>
                ${window.Components.textInput({ label: "Occupation / Designation", id: "inv-reg-occupation", placeholder: "e.g. Venture Capitalist / Senior Director", required: true, icon: "briefcase" })}
              </div>

              <!-- Segment B: Investment Information -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">2. Capital Commitment</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.select({ 
                    label: "Investment Amount Tier", 
                    id: "inv-reg-amount", 
                    options: [
                      { value: "", label: "-- Select Investment Tier --" },
                      { value: "10-25L", label: "₹10,00,000 - ₹25,00,000" },
                      { value: "25-50L", label: "₹25,00,000 - ₹50,0,000" },
                      { value: "50L-1C", label: "₹50,00,000 - ₹1,00,00,000" },
                      { value: "above-1C", label: "Above ₹1,00,00,000" }
                    ], 
                    required: true 
                  })}
                  ${window.Components.select({ 
                    label: "Investment Type", 
                    id: "inv-reg-type", 
                    options: [
                      { value: "", label: "-- Type --" },
                      { value: "Individual", label: "Individual Investor" },
                      { value: "Company", label: "Corporate Entity / Company" },
                      { value: "Angel Investor", label: "Angel Investor" },
                      { value: "Strategic Investor", label: "Strategic Institution Partner" }
                    ], 
                    required: true 
                  })}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "Investment Purpose", id: "inv-reg-purpose", placeholder: "e.g. Regional expansion dividends", required: true, icon: "trending-up" })}
                  ${window.Components.textInput({ label: "Preferred Investment Model / Zonal Region", id: "inv-reg-model", placeholder: "e.g. Zonal safeguarding franchises", required: true, icon: "globe" })}
                </div>
              </div>

              <!-- Segment C: Identity Verification -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">3. Identity Verification Details</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${window.Components.textInput({ label: "PAN Number", id: "inv-reg-pan", placeholder: "e.g. ABCDE1234F", required: true, icon: "credit-card" })}
                  ${window.Components.textInput({ label: "Aadhaar Card Number", id: "inv-reg-aadhaar", placeholder: "e.g. 123456789012", required: true, icon: "award" })}
                </div>
              </div>

              <!-- Segment D: Address -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">4. Registered Billing Address</h3>
                ${window.Components.textInput({ label: "Complete Address Details", id: "inv-reg-address", placeholder: "Flat / Office door No, Building Name, Street Area...", required: true, icon: "map-pin" })}
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  ${window.Components.textInput({ label: "City", id: "inv-reg-city", placeholder: "Chennai", required: true })}
                  ${window.Components.textInput({ label: "State", id: "inv-reg-state", placeholder: "Tamil Nadu", required: true })}
                  ${window.Components.textInput({ label: "Pincode", id: "inv-reg-pincode", placeholder: "600001", required: true })}
                </div>
              </div>

              <!-- Segment E: Required Documents -->
              <div class="flex flex-col gap-4">
                <h3 class="text-xs font-black text-blue-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">5. Verification Uploads</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <!-- Col 1 -->
                  <div class="flex flex-col gap-4">
                    <div>
                      ${window.Components.fileUpload({ id: "inv-upload-photo", label: "Applicant Passport Photo", desc: "Select owner image" })}
                      <div class="text-[10px] text-slate-400 mt-1">PNG/JPG under 5MB.</div>
                    </div>
                    <div>
                      ${window.Components.fileUpload({ id: "inv-upload-pan", label: "PAN Card Copy", desc: "Select PAN card image or PDF" })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF/JPG under 5MB.</div>
                    </div>
                    <div>
                      ${window.Components.fileUpload({ id: "inv-upload-aadhaar", label: "Aadhaar Card Copy", desc: "Select Aadhaar Card PDF" })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF under 5MB.</div>
                    </div>
                  </div>
                  <!-- Col 2 -->
                  <div class="flex flex-col gap-4">
                    <div>
                      ${window.Components.fileUpload({ id: "inv-upload-bank", label: "Bank Account Proof", desc: "Cancelled cheque / Bank statement" })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF under 5MB.</div>
                    </div>
                    <div>
                      ${window.Components.fileUpload({ id: "inv-upload-invest", label: "Proof of Financial Net Worth", desc: "CA Auditor cert. / Net worth statement" })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF under 5MB.</div>
                    </div>
                    <div>
                      ${window.Components.fileUpload({ id: "inv-upload-support", label: "Supporting Documents (Optional)", desc: "Corporate credential presentations" })}
                      <div class="text-[10px] text-slate-400 mt-1">PDF under 5MB.</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Action buttons -->
              <div class="flex justify-end gap-3 items-center border-t border-slate-100 dark:border-slate-800 pt-5">
                <span id="inv-form-loader-spinner" class="hidden">${window.Components.loader("w-5 h-5")}</span>
                ${window.Components.button({ variant: "outline", size: "md", label: "Cancel", onclick: "UI.navigateTo('landing')" })}
                ${window.Components.button({ variant: "primary", size: "md", label: "Submit Investment Request", icon: "file-signature", id: "inv-reg-submit-btn" })}
              </div>

            </form>
          `
        })}
      </section>
    `;
  } else {
    // RENDER INVESTOR SUCCESS CARD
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
                ${window.Helpers.icon("trending-up", "w-6 h-6")}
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
                Your investment application is submitted. Our Investment Team will contact you shortly to coordinate net worth auditing and sign investor deeds.
              </p>
            </div>
          `,
          footer: `
            <div class="flex gap-2.5 justify-end w-full">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Track Status", onclick: "UI.navigateTo('investor-status')" })}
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
        <div>&copy; 2026 Learnova Franchise Hub. Capital Board.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="javascript:UI.navigateTo('investor-status')" class="hover:text-blue-500 transition-colors">Investor Tracker</a>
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

// 2. Investor Status Lookup Page Compiler
window.Pages.investorStatus = function({ statusDetails = null } = {}) {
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
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Capital Tracker</span>
      </div>
      <div class="flex items-center gap-3">
        <button onclick="UI.toggleThemeDirect()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100">
          <span class="dark:hidden">${window.Helpers.icon("moon", "w-4.5 h-4.5")}</span>
          <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-4.5 h-4.5")}</span>
        </button>
        ${window.Components.button({ variant: "outline", size: "sm", label: "Apply as Investor", onclick: "UI.navigateTo('investor-registration')" })}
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
      Approved: "Your investment application has been approved! Our legal team will coordinate with you to sign investor deeds and transfer agreements.",
      Pending: "Your application is currently undergoing background credentials and capital validation reviews. Please wait.",
      Rejected: "Your application was rejected. Please contact the investment board for details."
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
            <span class="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-bold">Capital Investor</span>
            <span class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${statusDetails.name}</span>
          </div>
          
          <span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${style}">
            ${statusDetails.status}
          </span>
        </div>

        <div class="flex gap-3 bg-slate-50/50 dark:bg-slate-900/10 rounded-xl p-3.5 mt-3 border border-slate-200/30 dark:border-slate-800/30 align-top">
          <div class="${iconColor} mt-0.5 flex-shrink-0">${window.Helpers.icon(icon, "w-4.5 h-4.5")}</div>
          <div class="flex flex-col text-left gap-1">
            <span class="text-[10px] font-bold text-slate-700 dark:text-slate-300">Capital Protection Status</span>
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
        title: "Track Investor Application",
        body: `
          <form id="investor-status-lookup-form" onsubmit="UI.handleInvestorStatusCheck(event)" class="flex flex-col gap-4 text-left">
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Enter your registered corporate email address or application number (e.g. <code>INV-2026-001</code>) to track your verification.
            </p>
            ${window.Components.textInput({ label: "Lookup Reference", id: "inv-status-query-ref", placeholder: "e.g. inv-2026-001 or investor@domain.com", required: true, icon: "search" })}
            
            <div class="flex justify-end gap-3 items-center mt-2">
              <span id="inv-status-search-loader" class="hidden">${window.Components.loader("w-5 h-5")}</span>
              ${window.Components.button({ variant: "primary", size: "sm", label: "Search CRM Record", id: "inv-status-search-btn" })}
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
        <div>&copy; 2026 Learnova Franchise Hub. Investor Tracker.</div>
        <div class="flex gap-4">
          <a href="javascript:UI.navigateTo('landing')" class="hover:text-blue-500 transition-colors">Home Page</a>
          <a href="javascript:UI.navigateTo('investor-registration')" class="hover:text-blue-500 transition-colors">Investor Form</a>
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
