/*
  Learnova - About Page
*/
window.Pages = window.Pages || {};

window.Pages.about = function(options = {}) {
  const activeTab = options.activeTab || "about";

  const navLinks = [
    { label: "Home", href: "#/", view: "landing" },
    { label: "About", href: "#/about", view: "about" },
    { label: "Courses", href: "#/courses", view: "courses" },
    { label: "Franchise", href: "#/franchise", view: "franchise" },
    { label: "Contact", href: "#/contact", view: "contact" }
  ];

  const navbarHtml = `
    <nav class="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between">
      <a href="javascript:UI.logoClick()" class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
          ${window.Helpers.icon("book-open", "w-4.5 h-4.5 text-white")}
        </div>
        <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova</span>
      </a>
      <div class="hidden md:flex items-center gap-6">
        ${navLinks.map(link => {
          const isActive = link.view === activeTab;
          const cls = isActive ? "text-blue-600 font-bold border-b-2 border-blue-500 pb-1" : "text-slate-600 hover:text-blue-500";
          return `<a href="${link.href}" class="text-xs font-semibold ${cls}">${link.label}</a>`;
        }).join("")}
      </div>
      <div class="hidden sm:flex items-center gap-3">
        ${window.Components.button({ variant: "outline", size: "sm", label: "Contact", onclick: "UI.setRoute('contact')" })}
      </div>
      <button class="md:hidden p-2" onclick="UI.toggleMobileNavbar(true)">${window.Helpers.icon("menu", "w-5.5 h-5.5")}</button>
    </nav>
  `;

  const bodyHtml = `
    <section class="py-20 px-6 bg-white/5">
      <div class="max-w-5xl mx-auto text-center">
        <h1 class="text-4xl font-extrabold text-slate-800 dark:text-slate-100">About Learnova</h1>
        <p class="mt-4 text-sm text-slate-600 dark:text-slate-400">Learnova partners with educators and entrepreneurs to deliver experiential STEM learning through VR/AR and hands-on maker programs.</p>
      </div>
    </section>

    <section class="py-12 px-6">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <h3 class="text-2xl font-bold text-slate-800 dark:text-slate-100">Company Story</h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-3">Founded by educators and engineers, Learnova began as a mission to make advanced STEM accessible. Over the last decade we have built curriculum, hardware kits, and a partner-first franchise model to scale impact.</p>

          <h4 class="mt-6 font-semibold">Vision</h4>
          <p class="text-sm text-slate-600 dark:text-slate-400">To make immersive learning a first-class experience in every school and community learning center worldwide.</p>

          <h4 class="mt-4 font-semibold">Mission</h4>
          <p class="text-sm text-slate-600 dark:text-slate-400">Deliver high-quality, project-driven STEM education through certified programs, modern labs, and instructor training.</p>
        </div>

        <div>
          <h3 class="text-2xl font-bold text-slate-800 dark:text-slate-100">Why Choose Us</h3>
          <ul class="mt-3 space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li><strong>Proven Curriculum:</strong> Industry aligned modules with measurable outcomes.</li>
            <li><strong>Franchise Support:</strong> Full operations, marketing, and CRM automation packages.</li>
            <li><strong>Teacher Certification:</strong> Ongoing mentoring and assessment programs.</li>
            <li><strong>Scalable Kits:</strong> Low-cost, high-impact maker and VR kits optimized for classrooms.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="py-12 px-6 bg-white/5">
      <div class="max-w-6xl mx-auto">
        <h3 class="text-2xl font-bold text-slate-800 dark:text-slate-100">Leadership</h3>
        <div class="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          ${window.Components.card({ body: `<div class="text-left"><h4 class=\"font-bold\">Dr. R. Menon</h4><div class=\"text-xs text-slate-500\">Founder & CEO</div><p class=\"mt-2 text-sm text-slate-600\">Education strategist and robotics researcher with 15+ years experience.</p></div>` })}
          ${window.Components.card({ body: `<div class="text-left"><h4 class=\"font-bold\">Ms. Sneha Rao</h4><div class=\"text-xs text-slate-500\">Head - Curriculum</div><p class=\"mt-2 text-sm text-slate-600\">Leads curriculum design and educator certification programs.</p></div>` })}
          ${window.Components.card({ body: `<div class="text-left"><h4 class=\"font-bold\">Mr. Arjun Patel</h4><div class=\"text-xs text-slate-500\">COO</div><p class=\"mt-2 text-sm text-slate-600\">Operational lead driving franchise launch and partner success.</p></div>` })}
        </div>
      </div>
    </section>

    <section class="py-12 px-6">
      <div class="max-w-6xl mx-auto">
        <h3 class="text-2xl font-bold text-slate-800 dark:text-slate-100">Our Journey</h3>
        <div class="mt-6">
          <ol class="border-l-2 border-slate-200 dark:border-slate-800 ml-4 pl-6 space-y-6">
            <li><div class="text-xs text-slate-500">2014</div><div class="font-semibold">Pilot VR Labs launched</div></li>
            <li><div class="text-xs text-slate-500">2017</div><div class="font-semibold">First 10 franchise centers operational</div></li>
            <li><div class="text-xs text-slate-500">2020</div><div class="font-semibold">Scaled curriculum to national certification</div></li>
            <li><div class="text-xs text-slate-500">2024</div><div class="font-semibold">Program growth and student totals will be updated once live data is available.</div></li>
          </ol>
        </div>
      </div>
    </section>

    <section class="py-12 px-6 bg-white/5">
      <div class="max-w-6xl mx-auto">
        <h3 class="text-2xl font-bold text-slate-800 dark:text-slate-100">Gallery</h3>
        <div class="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="h-28 rounded-lg bg-gradient-to-br from-blue-50 to-white flex items-center justify-center text-slate-400">Lab Image</div>
          <div class="h-28 rounded-lg bg-gradient-to-br from-purple-50 to-white flex items-center justify-center text-slate-400">Workshop</div>
          <div class="h-28 rounded-lg bg-gradient-to-br from-emerald-50 to-white flex items-center justify-center text-slate-400">Students</div>
          <div class="h-28 rounded-lg bg-gradient-to-br from-amber-50 to-white flex items-center justify-center text-slate-400">Events</div>
        </div>
      </div>
    </section>
  `;

  return `
    ${navbarHtml}
    ${bodyHtml}
  `;
};
