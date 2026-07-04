/*
  Learnova - Franchise Page
*/
window.Pages = window.Pages || {};

window.Pages.franchise = function(options = {}) {
  const activeTab = options.activeTab || "franchise";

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
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">${window.Helpers.icon("users", "w-4.5 h-4.5 text-white")}</div>
        <span class="font-extrabold text-lg">Learnova</span>
      </a>
      <div class="hidden md:flex items-center gap-6">
        ${navLinks.map(link => {
          const isActive = link.view === activeTab;
          const cls = isActive ? "text-blue-600 font-bold border-b-2 border-blue-500 pb-1" : "text-slate-600 hover:text-blue-500";
          return `<a href="${link.href}" class="text-xs font-semibold ${cls}">${link.label}</a>`;
        }).join("")}
      </div>
      <div class="hidden sm:flex items-center gap-3">${window.Components.button({ variant: "primary", size: "sm", label: "Franchise Enquiry", onclick: "document.getElementById('franchise-enquiry-form')?.scrollIntoView({behavior:'smooth'})" })}</div>
      <button class="md:hidden p-2" onclick="UI.toggleMobileNavbar(true)">${window.Helpers.icon("menu", "w-5.5 h-5.5")}</button>
    </nav>
  `;

  const bodyHtml = `
    <section class="py-20 px-6 bg-white/5">
      <div class="max-w-6xl mx-auto text-center">
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100">Franchise Opportunities</h1>
        <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">Partner with Learnova to bring premium STEM learning to your region with full operational support.</p>
      </div>
    </section>

    <section class="py-8 px-6">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <h3 class="text-2xl font-bold">Benefits</h3>
          <ul class="text-sm text-slate-600 dark:text-slate-400 space-y-2">
            <li><strong>Turnkey Curriculum</strong> — Ready-to-run program and teacher kits.</li>
            <li><strong>Marketing Support</strong> — Localized campaigns and collateral.</li>
            <li><strong>CRM & Operations</strong> — EspoCRM integrated lead-to-admission flows.</li>
            <li><strong>Training</strong> — Onboarding, assessment, and recertification.</li>
          </ul>
        </div>
        <div>
          <h3 class="text-2xl font-bold">Investment Plans</h3>
          <div class="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-4 rounded-lg bg-white dark:bg-slate-800 shadow text-center">
              <div class="text-xs text-slate-500">Starter</div>
              <div class="text-xl font-extrabold">₹8L</div>
            </div>
            <div class="p-4 rounded-lg bg-white dark:bg-slate-800 shadow text-center">
              <div class="text-xs text-slate-500">Growth</div>
              <div class="text-xl font-extrabold">₹10L</div>
            </div>
            <div class="p-4 rounded-lg bg-white dark:bg-slate-800 shadow text-center">
              <div class="text-xs text-slate-500">Premium</div>
              <div class="text-xl font-extrabold">₹12L</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-8 px-6 bg-white/5">
      <div class="max-w-6xl mx-auto">
        <h3 class="text-2xl font-bold">Process</h3>
        <ol class="mt-4 list-decimal ml-6 text-sm text-slate-600 dark:text-slate-400 space-y-3">
          <li>Initial Enquiry & Discovery Call</li>
          <li>Center Evaluation & Territory Mapping</li>
          <li>Agreement & Onboarding</li>
          <li>Training, Setup & Launch</li>
        </ol>
      </div>
    </section>

    <section class="py-8 px-6">
      <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 class="text-2xl font-bold">Projected ROI</h3>
          <p class="mt-3 text-sm text-slate-600 dark:text-slate-400">With a typical center mix and conservative enrollment projections, partners can expect break-even within 9–14 months and stable monthly royalty flows thereafter.</p>
        </div>

        <div id="franchise-enquiry-form" class="p-6 bg-white dark:bg-slate-800 rounded-lg shadow">
          <h4 class="font-bold">Franchise Enquiry</h4>
          <div class="mt-3 space-y-3">
            <input class="w-full p-2 border rounded" placeholder="Full name" id="fr-name" />
            <input class="w-full p-2 border rounded" placeholder="Email" id="fr-email" />
            <input class="w-full p-2 border rounded" placeholder="Phone" id="fr-phone" />
            <textarea class="w-full p-2 border rounded" placeholder="Message" id="fr-msg"></textarea>
            ${window.Components.button({ variant: "primary", size: "md", label: "Submit Enquiry", onclick: "(function(){ const n=document.getElementById('fr-name').value||'--'; UI.showToast('Enquiry submitted for '+n,'success'); })()" })}
          </div>
        </div>
      </div>
    </section>

    <section class="py-8 px-6 bg-white/5">
      <div class="max-w-6xl mx-auto">
        <h3 class="text-2xl font-bold">FAQ</h3>
        <div class="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
          <div><strong>Q:</strong> What support do you provide?<br/><strong>A:</strong> Full marketing, training, CRM integration and curriculum support.</div>
          <div><strong>Q:</strong> Is hardware included?<br/><strong>A:</strong> Starter kits are included; larger hardware bundles available based on plan.</div>
        </div>
      </div>
    </section>
  `;

  return `
    ${navbarHtml}
    ${bodyHtml}
  `;
};
