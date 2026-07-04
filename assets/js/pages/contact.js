/*
  Learnova - Contact Page
*/
window.Pages = window.Pages || {};

window.Pages.contact = function(options = {}) {
  const activeTab = options.activeTab || "contact";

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
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">${window.Helpers.icon("phone", "w-4.5 h-4.5 text-white")}</div>
        <span class="font-extrabold text-lg">Learnova</span>
      </a>
      <div class="hidden md:flex items-center gap-6">
        ${navLinks.map(link => {
          const isActive = link.view === activeTab;
          const cls = isActive ? "text-blue-600 font-bold border-b-2 border-blue-500 pb-1" : "text-slate-600 hover:text-blue-500";
          return `<a href="${link.href}" class="text-xs font-semibold ${cls}">${link.label}</a>`;
        }).join("")}
      </div>
      <div class="hidden sm:flex items-center gap-3">${window.Components.button({ variant: "outline", size: "sm", label: "Courses", onclick: "UI.setRoute('courses')" })}</div>
      <button class="md:hidden p-2" onclick="UI.toggleMobileNavbar(true)">${window.Helpers.icon("menu", "w-5.5 h-5.5")}</button>
    </nav>
  `;

  const bodyHtml = `
    <section class="py-20 px-6">
      <div class="max-w-6xl mx-auto text-center">
        <h1 class="text-3xl font-extrabold">Contact Admissions & Support</h1>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">We're here to help — reach us via form, phone or email.</p>
      </div>
    </section>

    <section class="py-8 px-6 bg-white/5">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-6 bg-white dark:bg-slate-800 rounded-lg shadow">
          <h3 class="font-bold">Contact Form</h3>
          <div class="mt-4 space-y-3">
            <input class="w-full p-2 border rounded" placeholder="Full name" id="ct-name" />
            <input class="w-full p-2 border rounded" placeholder="Email" id="ct-email" />
            <input class="w-full p-2 border rounded" placeholder="Phone" id="ct-phone" />
            <textarea class="w-full p-2 border rounded" placeholder="Message" id="ct-msg"></textarea>
            ${window.Components.button({ variant: "primary", size: "md", label: "Send Message", onclick: "(function(){ const n=document.getElementById('ct-name').value||'--'; UI.showToast('Message sent by '+n,'success'); })()" })}
          </div>
        </div>

        <div class="space-y-4">
          <div class="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
            <h4 class="font-bold">Office</h4>
            <div class="text-sm text-slate-600 dark:text-slate-400 mt-2">Learnova HQ, 12 Innovation Park, Bengaluru, India</div>
            <div class="mt-2 text-sm">Phone: +91 80 1234 5678<br/>Email: hello@learnova.edu</div>
          </div>

          <div class="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
            <h4 class="font-bold">Working Hours</h4>
            <div class="text-sm text-slate-600 dark:text-slate-400 mt-2">Mon–Fri: 9:00 AM – 6:00 PM<br/>Sat: 9:00 AM – 1:00 PM</div>
          </div>

          <div class="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
            <h4 class="font-bold">Location</h4>
            <div class="mt-2">
              <a href="https://www.google.com/maps/search/?api=1&query=Learnova+Bengaluru" target="_blank" class="text-sm text-blue-600 hover:underline">View on Google Maps</a>
            </div>
          </div>

          <div class="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
            <h4 class="font-bold">Social</h4>
            <div class="mt-2 flex gap-3 text-sm">
              <a href="#" class="text-blue-600">Facebook</a>
              <a href="#" class="text-sky-500">Twitter</a>
              <a href="#" class="text-pink-600">Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  return `
    ${navbarHtml}
    ${bodyHtml}
  `;
};
