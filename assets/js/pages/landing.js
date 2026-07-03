/*
  =========================================
  LEARNOVA FRANCHISE HUB - PUBLIC LANDING PAGE
  =========================================
  Renders the 14 public sections of the Learnova landing website.
  Uses shared UI widgets and supports responsive grids and interactive modals.
*/

window.Pages = window.Pages || {};

window.Pages.landing = function(options = {}) {
  const activeTab = options.activeTab || "landing";

  // Navigation Links array (Home, About, Courses, Franchise, Contact)
  const navLinks = [
    { label: "Home", href: "#/", view: "landing" },
    { label: "About", href: "#/about", view: "about" },
    { label: "Courses", href: "#/courses", view: "courses" },
    { label: "Franchise", href: "#/franchise", view: "franchise" },
    { label: "Contact", href: "#/contact", view: "contact" }
  ];

  // 1. Compile Public Top Navigation Bar (Navbar)
  const navbarHtml = `
    <nav class="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between select-none">
      <!-- Logo -->
      <a href="javascript:UI.logoClick()" class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
        </div>
        <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova</span>
      </a>

      <!-- Desktop Center Links -->
      <div class="hidden md:flex items-center gap-6">
        ${navLinks.map(link => {
          const isActive = link.view === activeTab;
          const activeClass = isActive 
            ? "text-blue-600 dark:text-blue-500 font-bold border-b-2 border-blue-500 pb-1" 
            : "text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400";
          return `<a href="${link.href}" class="text-xs font-semibold transition-colors ${activeClass}">${link.label}</a>`;
        }).join("")}
      </div>

      <!-- Right Buttons (CTA + Login) -->
      <div class="hidden sm:flex items-center gap-3">
        <!-- Theme Switcher -->
        <button onclick="UI.toggleThemeDirect()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none">
          <span class="dark:hidden">${window.Helpers.icon("moon", "w-4.5 h-4.5")}</span>
          <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-4.5 h-4.5")}</span>
        </button>
        ${window.Components.button({ variant: "outline", size: "sm", label: "Login", onclick: "UI.setRoute('login-portal')" })}
        ${window.Components.button({ variant: "outline", size: "sm", label: "Become a Franchise Partner", onclick: "UI.setRoute('franchise-application')" })}
        ${window.Components.button({ variant: "primary", size: "sm", label: "Student Enquiry / Admission", onclick: "UI.setRoute('student-registration')" })}
      </div>

      <!-- Mobile Hamburger button -->
      <button class="md:hidden p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100" onclick="UI.toggleMobileNavbar(true)">
        ${window.Helpers.icon("menu", "w-5.5 h-5.5")}
      </button>

      <!-- Mobile Drawer Navigation -->
      <div id="mobile-navbar-drawer" class="fixed inset-0 z-[1000] bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm hidden transition-opacity duration-300 opacity-0">
        <div class="absolute right-0 top-0 h-full w-64 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 translate-x-full">
          <div class="flex flex-col gap-6">
            <div class="flex justify-between items-center">
               <span class="font-extrabold text-sm uppercase tracking-widest text-slate-400">Navigation</span>
               <button onclick="UI.toggleMobileNavbar(false)" class="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">${window.Helpers.icon("x", "w-5 h-5")}</button>
            </div>
            <nav class="flex flex-col gap-4">
              ${navLinks.map(link => {
                const isActive = link.view === activeTab;
                const activeClass = isActive 
                  ? "text-blue-600 dark:text-blue-500 font-bold" 
                  : "text-slate-700 dark:text-slate-300 hover:text-blue-500";
                return `<a href="${link.href}" onclick="UI.toggleMobileNavbar(false)" class="text-sm font-semibold transition-colors ${activeClass}">${link.label}</a>`;
              }).join("")}
            </nav>
          </div>
          <div class="flex flex-col gap-3">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Login", onclick: "UI.toggleMobileNavbar(false); UI.setRoute('login-portal')", fullWidth: true })}
            ${window.Components.button({ variant: "outline", size: "sm", label: "Become a Franchise Partner", onclick: "UI.toggleMobileNavbar(false); UI.setRoute('franchise-application')", fullWidth: true })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Student Enquiry / Admission", onclick: "UI.toggleMobileNavbar(false); UI.setRoute('student-registration')", fullWidth: true })}
          </div>
        </div>
      </div>
    </nav>
  `;

  // 2. Sections Compile List
  const sectionsHtml = `
    <!-- SECTION 1: HERO -->
    <section id="hero" class="relative min-h-[85vh] flex items-center justify-center py-20 px-6 overflow-hidden">
      <!-- Animated Background Canvas Pattern -->
      <div class="absolute inset-0 z-0 bg-gradient-to-tr from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none"></div>
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
      
      <div class="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        <!-- Hero Text -->
        <div class="lg:col-span-7 flex flex-col items-start text-left gap-6">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
            ${window.Helpers.icon("award", "w-3.5 h-3.5")} India's Leading VR STEM Academy Network
          </div>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 dark:text-slate-100 tracking-tight leading-[1.1] font-display">
            Shape the Future of STEM with <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Learnova</span>
          </h1>
          <p class="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            Own and operate a cutting-edge EdTech Learning Academy. Deliver Virtual Reality, Augmented Reality, Artificial Intelligence, and Robotics courses powered by EspoCRM backend operations.
          </p>
          <div class="flex flex-wrap gap-4 mt-2">
            ${window.Components.button({ variant: "primary", size: "lg", label: "Partner Opportunity", icon: "arrow-right", onclick: "location.href='#franchise'" })}
            ${window.Components.button({ variant: "outline", size: "lg", label: "Contact Admissions", onclick: "location.href='#contact'" })}
          </div>
        </div>

        <!-- Hero Graphic Overlay -->
        <div class="lg:col-span-5 relative flex items-center justify-center">
          <div class="glass-panel w-full max-w-md aspect-[4/3] rounded-3xl p-6 shadow-2xl relative border-slate-200/50 dark:border-slate-800/50 group hover:scale-[1.01] transition-transform">
            <!-- Simulated Interface Graphics -->
            <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <div class="flex gap-1.5">
                <div class="w-3 h-3 rounded-full bg-red-400"></div>
                <div class="w-3 h-3 rounded-full bg-amber-400"></div>
                <div class="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Learnova CRM Staging</span>
            </div>
            
            <div class="flex flex-col gap-4">
              <div class="h-6 bg-slate-100 dark:bg-slate-800/80 rounded-md w-2/3"></div>
              <div class="grid grid-cols-2 gap-3">
                <div class="h-20 bg-blue-500/10 rounded-xl border border-blue-500/20 p-3 flex flex-col justify-between">
                  <span class="text-[10px] font-bold text-blue-500">Zonal Franchises</span>
                  <span class="text-lg font-black text-slate-800 dark:text-slate-100">38 Centers</span>
                </div>
                <div class="h-20 bg-purple-500/10 rounded-xl border border-purple-500/20 p-3 flex flex-col justify-between">
                  <span class="text-[10px] font-bold text-purple-500">Active Students</span>
                  <span class="text-lg font-black text-slate-800 dark:text-slate-100">4,900+</span>
                </div>
              </div>
              <div class="h-16 bg-slate-100 dark:bg-slate-800/80 rounded-xl p-3 flex items-center gap-3">
                <div class="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">${window.Helpers.icon("trending-up", "w-5 h-5")}</div>
                <div class="flex flex-col">
                  <span class="text-[10px] text-slate-400 leading-none">Monthly Collections Status</span>
                  <span class="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1">₹18.4 Lakhs Royalty (Synced)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: ABOUT LEARNOVA -->
    <section id="about" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50 bg-white/20 dark:bg-slate-900/10">
      <div class="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <!-- Text -->
        <div class="flex flex-col items-start text-left gap-5">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Our DNA</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">Revolutionizing STEM Through Immersive Learning Tech</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Learnova is India's pioneer educational academy network delivering experiential classrooms. We bridge the gap between traditional learning theories and application by using Virtual Reality devices, AI bots, and custom robotics kits.
          </p>
          <div class="flex flex-col gap-3 mt-2">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center flex-shrink-0">${window.Helpers.icon("check", "w-4 h-4")}</div>
              <span class="text-xs text-slate-700 dark:text-slate-300 font-medium">Curriculums aligned to international STEM standards.</span>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center flex-shrink-0">${window.Helpers.icon("check", "w-4 h-4")}</div>
              <span class="text-xs text-slate-700 dark:text-slate-300 font-medium">Classroom models optimized for rapid branch profitability.</span>
            </div>
          </div>
        </div>
        <!-- Stats visual -->
        <div class="grid grid-cols-2 gap-6">
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-2">
                <div class="text-blue-500">${window.Helpers.icon("database", "w-6 h-6")}</div>
                <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200">EspoCRM Backed</h3>
                <p class="text-[10px] text-slate-400 dark:text-slate-500">Every admission, lead, and royalty payment synced in real-time.</p>
              </div>
            `
          })}
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-2">
                <div class="text-purple-500">${window.Helpers.icon("laptop", "w-6 h-6")}</div>
                <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200">Hardware Kits</h3>
                <p class="text-[10px] text-slate-400 dark:text-slate-500">Centers equipped with VR headsets, robotic boards, and AI portals.</p>
              </div>
            `
          })}
        </div>
      </div>
    </section>

    <!-- SECTION 3: VISION & MISSION -->
    <section id="vision-mission" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50">
      <div class="max-w-6xl w-full mx-auto flex flex-col gap-12 text-center">
        <div class="max-w-md mx-auto flex flex-col gap-2">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Global Roadmap</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">Pioneering Immersive Education</h2>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          ${window.Components.card({
            title: `<span class="text-blue-500">${window.Helpers.icon("eye", "w-5 h-5 inline mr-1")}</span> Our Vision`,
            body: `
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                To build a footprint of 500+ franchise academy learning nodes globally by 2030, establishing Virtual Reality and AI-driven skill labs as standard curriculum platforms in private schooling hubs.
              </p>
            `
          })}
          ${window.Components.card({
            title: `<span class="text-purple-500">${window.Helpers.icon("compass", "w-5 h-5 inline mr-1")}</span> Our Mission`,
            body: `
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                To empower local education investors and operating partners with structured toolkits, robust CRM automation pipeline syncs, and premium certified training resources to launch branches with minimal risk.
              </p>
            `
          })}
        </div>
      </div>
    </section>

    <!-- SECTION 4: VR & AR ACADEMY FEATURES -->
    <section id="academy-features" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50 bg-white/20 dark:bg-slate-900/10">
      <div class="max-w-6xl w-full mx-auto flex flex-col gap-12">
        <div class="text-center max-w-md mx-auto flex flex-col gap-2">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Interactive Classrooms</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">Technology Driven Learning Labs</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-3">
                <div class="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center">${window.Helpers.icon("glasses", "w-5 h-5")}</div>
                <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200">VR Virtual Labs</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">Immersive three-dimensional spaces simulating complex chemistry labs, astrophysics, and biology experiments.</p>
              </div>
            `
          })}
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-3">
                <div class="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center">${window.Helpers.icon("smartphone", "w-5 h-5")}</div>
                <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200">AR Models</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">Projection of mechanical engines, architecture layouts, and human skeletons onto physical workspaces via tablets.</p>
              </div>
            `
          })}
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-3">
                <div class="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">${window.Helpers.icon("cpu", "w-5 h-5")}</div>
                <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200">AI Tutors</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">Personalized adaptive tests and bots tracking real-time student evaluation milestones synced to the CRM database.</p>
              </div>
            `
          })}
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-3">
                <div class="w-10 h-10 rounded-lg bg-red-500/10 text-red-600 flex items-center justify-center">${window.Helpers.icon("activity", "w-5 h-5")}</div>
                <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200">Future Tech</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">Advanced coding modules in IoT, robotics boards, and blockchain database simulations for senior learners.</p>
              </div>
            `
          })}
        </div>
      </div>
    </section>

    <!-- SECTION 5: FRANCHISE OPPORTUNITY -->
    <section id="franchise" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50">
      <div class="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Text details -->
        <div class="lg:col-span-7 flex flex-col items-start text-left gap-6">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Business Model</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">Own a Learnova Academy Center</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Expand your educational portfolio with a validated franchise blueprint. We handle CRM software pipelines, certified teacher training programs, zonal territory protections, and standard operating hardware templates.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <div class="flex gap-3">
              <div class="text-blue-500 mt-0.5">${window.Helpers.icon("trending-up", "w-4.5 h-4.5")}</div>
              <div class="flex flex-col">
                <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Investment Tiers</span>
                <span class="text-[11px] text-slate-400 mt-0.5">Flexible model options fitting tier 1-3 Indian territory spaces.</span>
              </div>
            </div>
            <div class="flex gap-3">
              <div class="text-purple-500 mt-0.5">${window.Helpers.icon("book-open", "w-4.5 h-4.5")}</div>
              <div class="flex flex-col">
                <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Comprehensive Training</span>
                <span class="text-[11px] text-slate-400 mt-0.5">Mandatory certifications for local counselors and classroom mentors.</span>
              </div>
            </div>
            <div class="flex gap-3">
              <div class="text-emerald-500 mt-0.5">${window.Helpers.icon("users", "w-4.5 h-4.5")}</div>
              <div class="flex flex-col">
                <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Operational Support</span>
                <span class="text-[11px] text-slate-400 mt-0.5">Marketing collateral packs, local lead gen, and pre-sales counselors.</span>
              </div>
            </div>
            <div class="flex gap-3">
              <div class="text-red-500 mt-0.5">${window.Helpers.icon("map-pin", "w-4.5 h-4.5")}</div>
              <div class="flex flex-col">
                <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Zonal Protects</span>
                <span class="text-[11px] text-slate-400 mt-0.5">Exclusive mapping safeguards blocking double-booking centers.</span>
              </div>
            </div>
          </div>
          
          ${window.Components.button({ variant: "primary", size: "md", label: "Apply for Franchise Opportunity", onclick: "location.href='#contact'" })}
        </div>

        <!-- Graphic Highlights -->
        <div class="lg:col-span-5">
          ${window.Components.card({
            title: "Estimated Partner Economics",
            body: `
              <div class="flex flex-col gap-4">
                <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span class="text-xs text-slate-400">Setup Capital Required</span>
                  <span class="text-xs font-bold text-slate-700 dark:text-slate-300">₹8,00,000 - ₹12,00,000</span>
                </div>
                <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span class="text-xs text-slate-400">Classroom Floor Space</span>
                  <span class="text-xs font-bold text-slate-700 dark:text-slate-300">600 - 1000 Sq. Ft.</span>
                </div>
                <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span class="text-xs text-slate-400">Average Break-Even Period</span>
                  <span class="text-xs font-bold text-slate-700 dark:text-slate-300">9 - 14 Months</span>
                </div>
                <div class="flex justify-between items-center pb-1">
                  <span class="text-xs text-slate-400">Royalty Share to Head Office</span>
                  <span class="text-xs font-bold text-emerald-500">Low 15% Share</span>
                </div>
              </div>
            `
          })}
        </div>
      </div>
    </section>

    <!-- SECTION 6: INVESTOR PROGRAM -->
    <section id="investor" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50 bg-white/20 dark:bg-slate-900/10">
      <div class="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Economics Graphics -->
        <div class="lg:col-span-5 order-last lg:order-first">
          ${window.Components.card({
            title: "Capital Expansion Pipeline",
            body: `
              <div class="flex flex-col gap-4">
                <p class="text-[11px] text-slate-400">Secured pools funding regional warehouses and VR classroom deployments across 5 South Indian clusters.</p>
                <div class="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-1">
                  <div class="bg-gradient-to-r from-blue-500 to-purple-500 h-full w-[72%]"></div>
                </div>
                <div class="flex justify-between text-[10px] font-bold text-slate-500">
                  <span>₹72 Lakhs Raised</span>
                  <span>Target: ₹1 Crore</span>
                </div>
                <div class="flex items-center gap-2 mt-2">
                  <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span class="text-[10px] text-emerald-600 uppercase font-bold tracking-wider">Secured Growth Pool Stage v2</span>
                </div>
              </div>
            `
          })}
        </div>

        <!-- Text details -->
        <div class="lg:col-span-7 flex flex-col items-start text-left gap-5">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Wealth Creation</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">Institutional Investor Program</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Gain exposure to India's high-yield EdTech market. Our investor programs allow silent partners to co-fund expansion setups of premium center hubs, yielding structured monthly revenue percentages handled transparently via EspoCRM audits.
          </p>
          <div class="flex flex-wrap gap-4 mt-2">
            ${window.Components.button({ variant: "secondary", size: "md", label: "Request Pitch Deck PDF", icon: "file-text", onclick: "UI.showToast('Pitch Deck request logged. Counselor will email brochure.', 'info')" })}
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 7: CHANNEL PARTNER PROGRAM -->
    <section id="channel-partner" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50">
      <div class="max-w-6xl w-full mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div class="lg:w-7/12 flex flex-col items-start text-left gap-5">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Referral Opportunities</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">Become an Authorized Channel Partner</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Earn lucrative commissions by connecting prospective school builders, landlords, and franchise buyers to Learnova. Partners receive unique tracking dashboards linked to CRM leads logic.
          </p>
          <div class="flex items-center gap-2.5 mt-1 bg-slate-100 dark:bg-slate-800/50 px-3.5 py-2 rounded-lg">
            <span class="text-xs text-slate-600 dark:text-slate-400">Commission Rate:</span>
            <span class="text-xs font-black text-blue-600 dark:text-blue-400">Up to 8% per onboarding referral setup</span>
          </div>
        </div>
        <div class="lg:w-5/12 w-full">
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-4">
                <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200">Onboarding Roadmap</h3>
                <div class="flex flex-col gap-3">
                  <div class="flex gap-3 text-left">
                    <div class="w-6 h-6 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center text-xs font-bold">1</div>
                    <span class="text-xs text-slate-500 dark:text-slate-400">Register as CP agent online.</span>
                  </div>
                  <div class="flex gap-3 text-left">
                    <div class="w-6 h-6 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center text-xs font-bold">2</div>
                    <span class="text-xs text-slate-500 dark:text-slate-400">Submit qualified lead records.</span>
                  </div>
                  <div class="flex gap-3 text-left">
                    <div class="w-6 h-6 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center text-xs font-bold">3</div>
                    <span class="text-xs text-slate-500 dark:text-slate-400">Earn payouts upon setup completion.</span>
                  </div>
                </div>
              </div>
            `
          })}
        </div>
      </div>
    </section>

    <!-- SECTION 8: STUDENT PROGRAMS -->
    <section id="student-programs" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50 bg-white/20 dark:bg-slate-900/10">
      <div class="max-w-6xl w-full mx-auto flex flex-col gap-12">
        <div class="text-center max-w-md mx-auto flex flex-col gap-2">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Courses Roster</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">Future-Ready Curriculum Modules</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${window.Components.card({
            title: "VR STEM Science Lab",
            body: `
              <div class="flex flex-col gap-3 text-left">
                <span class="text-[10px] font-bold text-blue-500 uppercase tracking-wider">Ages 8 - 12</span>
                <p class="text-xs text-slate-500 dark:text-slate-400">Students enter fully simulated 3D physical labs, studying molecular structures, solar orbitals, and planetary weather scales.</p>
                <span class="text-xs font-semibold text-slate-700 dark:text-slate-300">Duration: 6 Months (36 Sessions)</span>
              </div>
            `
          })}
          ${window.Components.card({
            title: "AI & Neural Networks",
            body: `
              <div class="flex flex-col gap-3 text-left">
                <span class="text-[10px] font-bold text-purple-500 uppercase tracking-wider">Ages 12 - 16</span>
                <p class="text-xs text-slate-500 dark:text-slate-400">Introduction to Python programming, data classifications, machine learning algorithms, and training basic neural networks.</p>
                <span class="text-xs font-semibold text-slate-700 dark:text-slate-300">Duration: 9 Months (54 Sessions)</span>
              </div>
            `
          })}
          ${window.Components.card({
            title: "Robotics & Hardware Systems",
            body: `
              <div class="flex flex-col gap-3 text-left">
                <span class="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Ages 10 - 15</span>
                <p class="text-xs text-slate-500 dark:text-slate-400">Microcontrollers programming, sensor layouts integration, and building responsive IoT hardware chassis setups.</p>
                <span class="text-xs font-semibold text-slate-700 dark:text-slate-300">Duration: 6 Months (36 Sessions)</span>
              </div>
            `
          })}
        </div>
      </div>
    </section>

    <!-- SECTION 9: WHY CHOOSE LEARNOVA -->
    <section id="why-choose" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50">
      <div class="max-w-6xl w-full mx-auto flex flex-col gap-12">
        <div class="text-center max-w-md mx-auto flex flex-col gap-2">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Network Edge</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">The Learnova Competitive Advantage</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div class="flex flex-col gap-3">
            <div class="text-blue-500">${window.Helpers.icon("shield-check", "w-8 h-8")}</div>
            <h3 class="text-base font-bold text-slate-800 dark:text-slate-200">ISO Standard Curriculum</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">Every lesson program was tested and curated by education PhDs and STEM engineers.</p>
          </div>
          <div class="flex flex-col gap-3">
            <div class="text-purple-500">${window.Helpers.icon("zap", "w-8 h-8")}</div>
            <h3 class="text-base font-bold text-slate-800 dark:text-slate-200">API CRM Synchronization</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">No manual paperwork: inventory counts, student lists, and invoicing run via integrated platforms.</p>
          </div>
          <div class="flex flex-col gap-3">
            <div class="text-emerald-500">${window.Helpers.icon("trending-up", "w-8 h-8")}</div>
            <h3 class="text-base font-bold text-slate-800 dark:text-slate-200">Low Operational Risk</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">Classroom space models designed to break-even quickly with scalable student tuition pricing models.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 10: STATISTICS -->
    <section id="statistics" class="py-16 px-6 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-900 text-white relative overflow-hidden select-none">
      <div class="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-30 pointer-events-none"></div>
      
      <div class="max-w-6xl w-full mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 text-center relative z-10">
        <div class="flex flex-col gap-1">
          <span class="text-3xl md:text-4xl font-extrabold text-blue-400">4,900+</span>
          <span class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Students Admitted</span>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-3xl md:text-4xl font-extrabold text-purple-400">38</span>
          <span class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Active Franchisees</span>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-3xl md:text-4xl font-extrabold text-blue-400">54</span>
          <span class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Operating Centers</span>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-3xl md:text-4xl font-extrabold text-purple-400">12+</span>
          <span class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">STEM Courses</span>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-3xl md:text-4xl font-extrabold text-blue-400">48</span>
          <span class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Channel Partners</span>
        </div>
      </div>
    </section>

    <!-- SECTION 11: VR & AR GALLERY -->
    <section id="gallery" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50">
      <div class="max-w-6xl w-full mx-auto flex flex-col gap-12">
        <div class="text-center max-w-md mx-auto flex flex-col gap-2">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Staging Snaps</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">Virtual STEM Classrooms in Action</h2>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div class="aspect-square rounded-2xl bg-slate-200/60 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-600 relative overflow-hidden group">
            <div class="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            ${window.Helpers.icon("glasses", "w-8 h-8")}
            <span class="absolute bottom-3 left-3 text-[9px] font-bold text-slate-400 uppercase tracking-wider">VR Lab Unit</span>
          </div>
          <div class="aspect-square rounded-2xl bg-slate-200/60 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-600 relative overflow-hidden group">
            <div class="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            ${window.Helpers.icon("cpu", "w-8 h-8")}
            <span class="absolute bottom-3 left-3 text-[9px] font-bold text-slate-400 uppercase tracking-wider">Robotic Kits</span>
          </div>
          <div class="aspect-square rounded-2xl bg-slate-200/60 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-600 relative overflow-hidden group">
            <div class="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            ${window.Helpers.icon("laptop", "w-8 h-8")}
            <span class="absolute bottom-3 left-3 text-[9px] font-bold text-slate-400 uppercase tracking-wider">STEM Software</span>
          </div>
          <div class="aspect-square rounded-2xl bg-slate-200/60 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-600 relative overflow-hidden group">
            <div class="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            ${window.Helpers.icon("graduation-cap", "w-8 h-8")}
            <span class="absolute bottom-3 left-3 text-[9px] font-bold text-slate-400 uppercase tracking-wider">Mentors Training</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 12: TESTIMONIALS -->
    <section id="testimonials" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50 bg-white/20 dark:bg-slate-900/10">
      <div class="max-w-6xl w-full mx-auto flex flex-col gap-12">
        <div class="text-center max-w-md mx-auto flex flex-col gap-2">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Partner Stories</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">What Our Franchise Owners Say</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-4 text-left">
                <p class="text-xs text-slate-500 dark:text-slate-400 italic">"Onboarding Coimbatore Anna Nagar branch was frictionless. The student admissions pipeline and fee receipts synced directly via CRM software, keeping collections transparent."</p>
                <div class="flex flex-col leading-none">
                  <span class="text-xs font-bold text-slate-800 dark:text-slate-200">Subramanian K.</span>
                  <span class="text-[10px] text-slate-400 mt-1">Chennai Franchise Owner</span>
                </div>
              </div>
            `
          })}
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-4 text-left">
                <p class="text-xs text-slate-500 dark:text-slate-400 italic">"The Virtual Reality syllabus sets our academy apart. We had 140+ student enrollments registered within the first 6 weeks. High ROI and excellent backend support."</p>
                <div class="flex flex-col leading-none">
                  <span class="text-xs font-bold text-slate-800 dark:text-slate-200">Latha Murthy</span>
                  <span class="text-[10px] text-slate-400 mt-1">Bangalore Jayanagar Owner</span>
                </div>
              </div>
            `
          })}
          ${window.Components.card({
            body: `
              <div class="flex flex-col gap-4 text-left">
                <p class="text-xs text-slate-500 dark:text-slate-400 italic">"Low 15% royalty structures are the best in Indian educational models. Our pre-sales campaign received heavy counselor phone assistance from Learnova headquarters."</p>
                <div class="flex flex-col leading-none">
                  <span class="text-xs font-bold text-slate-800 dark:text-slate-200">Dr. Rajesh Patel</span>
                  <span class="text-[10px] text-slate-400 mt-1">Hyderabad Zonal Director</span>
                </div>
              </div>
            `
          })}
        </div>
      </div>
    </section>

    <!-- SECTION 13: CONTACT / CRM LEAD CAPTURE FORM -->
    <section id="contact" class="py-20 px-6 border-t border-slate-200/50 dark:border-slate-800/50">
      <div class="max-w-4xl w-full mx-auto flex flex-col gap-10">
        <div class="text-center max-w-md mx-auto flex flex-col gap-2">
          <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Connect with Us</span>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-display">Begin Your Entrepreneurial Journey</h2>
          <p class="text-xs text-slate-400 leading-relaxed mt-1">Fill out the inquiry details. Your submission will register as a lead record directly in our CRM pipeline.</p>
        </div>

        <!-- Form card -->
        ${window.Components.card({
          body: `
            <form id="landing-lead-form" onsubmit="UI.handleContactSubmit(event)" class="flex flex-col gap-5 text-left">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                ${window.Components.textInput({ label: "Full Name", id: "lead-name", placeholder: "e.g. Subramanian K.", required: true, icon: "user" })}
                ${window.Components.textInput({ label: "Email Address", id: "lead-email", type: "email", placeholder: "subbu@company.com", required: true, icon: "mail" })}
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                ${window.Components.textInput({ label: "Phone Number", id: "lead-phone", placeholder: "+91 98765 43210", required: true, icon: "phone" })}
                ${window.Components.select({ 
                  label: "Inquiry Program Type", 
                  id: "lead-program", 
                  options: [
                    { value: "franchise", label: "Own a Franchise Center" },
                    { value: "investor", label: "Silent Capital Investor" },
                    { value: "partner", label: "Channel Referrals Partner" },
                    { value: "admissions", label: "Student admissions inquiry" }
                  ] 
                })}
              </div>
              ${window.Components.textarea({ label: "Message / Description", id: "lead-message", placeholder: "Describe your territorial interests, background, and budget scale...", rows: 4, required: true })}
              
              <div class="flex justify-end gap-3 items-center mt-2">
                <span id="form-loader-spinner" class="hidden">${window.Components.loader("w-5 h-5")}</span>
                ${window.Components.button({ variant: "primary", size: "md", label: "Submit CRM Inquiry", icon: "send", id: "lead-submit-btn" })}
              </div>
            </form>
          `
        })}
      </div>
    </section>
  `;

  // 3. Compile Public Footer
  const footerHtml = `
    <footer class="py-12 px-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 select-none">
      <div class="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-left">
        <!-- Brand Info -->
        <div class="flex flex-col gap-4">
          <a href="#hero" class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
            </div>
            <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova</span>
          </a>
          <p class="text-xs text-slate-400 max-w-xs leading-relaxed">Pioneering classroom experiences across Virtual Reality, AI modules, robotics hardware, and operations pipelines managed via CRM REST APIs.</p>
        </div>

        <!-- Links column 1 -->
        <div class="flex flex-col gap-3">
          <span class="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">Opportunities</span>
          <a href="#/franchise" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Franchise Program</a>
          <a href="#/franchise" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Wealth Investors</a>
          <a href="#/franchise" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Channel Partners</a>
        </div>

        <!-- Links column 2 -->
        <div class="flex flex-col gap-3">
          <span class="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">Admissions</span>
          <a href="javascript:UI.setRoute('student-registration')" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Apply Online</a>
          <a href="javascript:UI.setRoute('student-status')" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Check Application Status</a>
          <a href="#/courses" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Syllabus Overview</a>
        </div>

        <!-- Contact details -->
        <div class="flex flex-col gap-3">
          <span class="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">Connect</span>
          <div class="flex items-center gap-2 text-xs text-slate-400">${window.Helpers.icon("mail", "w-4 h-4")} contact@learnova.edu</div>
          <div class="flex items-center gap-2 text-xs text-slate-400">${window.Helpers.icon("phone", "w-4 h-4")} +91 98765 43210</div>
          <div class="flex items-center gap-2.5 mt-2">
            <a href="#" class="text-slate-400 hover:text-blue-500">${window.Helpers.icon("twitter", "w-4.5 h-4.5")}</a>
            <a href="#" class="text-slate-400 hover:text-purple-500">${window.Helpers.icon("instagram", "w-4.5 h-4.5")}</a>
            <a href="#" class="text-slate-400 hover:text-blue-600">${window.Helpers.icon("linkedin", "w-4.5 h-4.5")}</a>
          </div>
        </div>
      </div>

      <div class="max-w-6xl w-full mx-auto border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
        <div>&copy; 2026 Learnova Franchise Hub. All Rights Reserved.</div>
        <div class="flex gap-4">
          <a href="#" class="hover:text-blue-500 transition-colors">Security Policy</a>
          <a href="#" class="hover:text-blue-500 transition-colors">Terms of Use</a>
        </div>
      </div>
    </footer>
  `;

  const getSection = (id) => {
    const regex = new RegExp(`<section[^>]*id=["']${id}["'][^>]*>[\\s\\S]*?<\\/section>`, 'i');
    const match = sectionsHtml.match(regex);
    return match ? match[0] : "";
  };

  let contentHtml = "";
  if (activeTab === "landing") {
    contentHtml = getSection("hero") + getSection("statistics") + getSection("why-choose") + getSection("testimonials");
  } else if (activeTab === "about") {
    contentHtml = getSection("about") + getSection("vision-mission") + getSection("academy-features") + getSection("gallery");
  } else if (activeTab === "courses") {
    contentHtml = getSection("student-programs");
  } else if (activeTab === "franchise") {
    contentHtml = getSection("franchise") + getSection("investor") + getSection("channel-partner");
  } else if (activeTab === "contact") {
    contentHtml = getSection("contact");
  } else {
    contentHtml = sectionsHtml;
  }

  // 4. Assemble into a single return layout bundle
  return {
    navbarHtml,
    contentHtml,
    footerHtml
  };
};


