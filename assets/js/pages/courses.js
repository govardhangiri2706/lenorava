/*
  Learnova - Courses Page
*/
window.Pages = window.Pages || {};

window.Pages.courses = function(options = {}) {
  const activeTab = options.activeTab || "courses";

  const navLinks = [
    { label: "Home", href: "#/", view: "landing" },
    { label: "About", href: "#/about", view: "about" },
    { label: "Courses", href: "#/courses", view: "courses" },
    { label: "Franchise", href: "#/franchise", view: "franchise" },
    { label: "Contact", href: "#/contact", view: "contact" }
  ];

  const navbarHtml = `
    <nav class="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 px-6 flex items-center justify-between">
      <a href="javascript:UI.logoClick()" class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">${window.Helpers.icon("book", "w-4.5 h-4.5 text-white")}</div>
        <span class="font-extrabold text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">Learnova</span>
      </a>
      <div class="hidden md:flex items-center gap-6">
        ${navLinks.map(link => {
          const isActive = link.view === activeTab;
          const cls = isActive ? "text-blue-600 font-bold border-b-2 border-blue-500 pb-1" : "text-slate-600 hover:text-blue-500";
          return `<a href="${link.href}" class="text-xs font-semibold ${cls}">${link.label}</a>`;
        }).join("")}
      </div>
      <div class="hidden sm:flex items-center gap-3">${window.Components.button({ variant: "outline", size: "sm", label: "Enroll", onclick: "UI.setRoute('student-registration')" })}</div>
      <button class="md:hidden p-2" onclick="UI.toggleMobileNavbar(true)">${window.Helpers.icon("menu", "w-5.5 h-5.5")}</button>
    </nav>
  `;

  const courseCard = (title, cat, duration, age, fee, outcomes) => {
    return `
      <div class="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
        <div class="flex items-start justify-between">
          <div>
            <h4 class="font-bold text-slate-800 dark:text-slate-100">${title}</h4>
            <div class="text-xs text-slate-500 mt-1">${cat} • ${duration} • Age ${age}</div>
          </div>
          <div class="text-right">
            <div class="text-sm font-extrabold text-slate-800 dark:text-slate-100">₹${fee}</div>
            <div class="text-xs text-slate-500">per term</div>
          </div>
        </div>
        <p class="text-sm text-slate-600 dark:text-slate-400 mt-3">${outcomes}</p>
        <div class="mt-4 flex justify-end">
          ${window.Components.button({ variant: "primary", size: "sm", label: "Enroll", onclick: "UI.setRoute('student-registration')" })}
        </div>
      </div>
    `;
  };

  const bodyHtml = `
    <section class="py-20 px-6">
      <div class="max-w-6xl mx-auto text-center">
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100">Courses & Programs</h1>
        <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">Hands-on STEM programs categorized by age and learning goals.</p>
      </div>
    </section>

    <section class="py-8 px-6 bg-white/5">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="p-4 bg-white dark:bg-slate-800 rounded-lg shadow text-sm">
          <h4 class="font-bold">Categories</h4>
          <ul class="mt-3 text-sm space-y-2 text-slate-600 dark:text-slate-400">
            <li>Robotics & Maker</li>
            <li>VR / AR Explorations</li>
            <li>AI & Data Science</li>
            <li>IoT & Embedded Systems</li>
          </ul>
        </div>
        <div class="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${courseCard("Junior Explorers","Early STEM","8 weeks","6-9","7500","Introductory projects, basic circuits, and creative problem solving.")}
          ${courseCard("Tech Builders","Core Robotics","12 weeks","10-13","12500","Robotics kits, sensors, and team-based challenges.")}
          ${courseCard("Advanced Innovators","AI & IoT","16 weeks","14-18","22000","AI fundamentals, IoT integration, and capstone projects.")}
        </div>
      </div>
    </section>

    <section class="py-12 px-6">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
          <h4 class="font-bold">Duration</h4>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">Programs range from short 4-week modules to 16-week project-led courses.</p>
        </div>
        <div class="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
          <h4 class="font-bold">Age Group</h4>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">Tailored pathways for 6–9, 10–13, and 14–18 year olds with progressive skill maps.</p>
        </div>
        <div class="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
          <h4 class="font-bold">Fees & Enrollment</h4>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">Transparent pricing with installment options. Enrolments handled by local centers or online registration.</p>
        </div>
      </div>
    </section>
  `;

  return `
    ${navbarHtml}
    ${bodyHtml}
  `;
};
