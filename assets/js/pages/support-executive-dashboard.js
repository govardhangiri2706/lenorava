/*
  =========================================
  LEARNOVA FRANCHISE HUB - SUPPORT EXECUTIVE PORTAL
  =========================================
  Agent dashboard containing assigned support tickets, live chats queue, SLA timers, and a knowledge base search index.
*/

window.Pages = window.Pages || {};

window.Pages.supportExecutiveDashboard = function({
  currentTab = "dashboard",
  supportTickets = [],
  supportFAQs = [],
  supportKB = [],
  supportLiveChat = [],
  currentSupportExecutive = { name: "Vikram Sen", email: "vikram.sen@learnova.com" }
} = {}) {
  
  // 1. Dashboard Tab Content
  const renderDashboard = () => {
    const totalTickets = supportTickets.length;
    const pendingTickets = supportTickets.filter(t => t.status !== "Resolved" && t.status !== "Closed").length;
    const resolvedTickets = supportTickets.filter(t => t.status === "Resolved" || t.status === "Closed").length;
    const slaCompliance = "98.2%";
    const activeChats = supportLiveChat.length;

    const kpisHtml = `
      <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6 animate-fadeIn">
        ${window.Components.kpiCard({ title: "My Tickets", value: totalTickets.toString(), growth: "Lifetime caseload", icon: "life-buoy", positive: true })}
        ${window.Components.kpiCard({ title: "Pending Tickets", value: pendingTickets.toString(), growth: "Needs attention", icon: "alert-circle", positive: false })}
        ${window.Components.kpiCard({ title: "Resolved Cases", value: resolvedTickets.toString(), growth: "Closed cases ratio", icon: "check-circle", positive: true })}
        ${window.Components.kpiCard({ title: "SLA compliance", value: slaCompliance, growth: "Target > 95%", icon: "clock", positive: true })}
        ${window.Components.kpiCard({ title: "Live Conversations", value: activeChats.toString(), growth: "Realtime support", icon: "message-square", positive: true })}
      </div>
    `;

    const ticketListHtml = supportTickets.length === 0 
      ? window.Components.emptyState({ title: "No Tickets Assigned", desc: "You have resolved all outstanding customer support requests.", icon: "life-buoy" })
      : `
        <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            ${window.Helpers.icon("life-buoy", "w-4 h-4 text-blue-500")} Active Tickets
          </h3>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left text-slate-650 dark:text-slate-350">
              <thead>
                <tr class="border-b border-slate-100 dark:border-slate-850 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                  <th class="py-2.5 px-3">Ticket ID</th>
                  <th class="py-2.5 px-3">Requester</th>
                  <th class="py-2.5 px-3">Subject</th>
                  <th class="py-2.5 px-3">Priority</th>
                  <th class="py-2.5 px-3">Status</th>
                  <th class="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${supportTickets.slice(0, 5).map(t => {
                  const statusColors = {
                    open: "bg-blue-500/10 text-blue-650 dark:text-blue-400",
                    pending: "bg-amber-500/10 text-amber-650 dark:text-amber-400",
                    resolved: "bg-emerald-500/10 text-emerald-650 dark:text-emerald-400",
                    closed: "bg-slate-500/10 text-slate-600 dark:text-slate-400"
                  };
                  const color = statusColors[t.status.toLowerCase()] || "bg-slate-500/10 text-slate-600";
                  return `
                    <tr class="border-b border-slate-100 dark:border-slate-850/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors font-semibold">
                      <td class="py-3 px-3">${t.appNumber || t.id}</td>
                      <td class="py-3 px-3">${t.requester}</td>
                      <td class="py-3 px-3">${t.subject}</td>
                      <td class="py-3 px-3">
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${t.priority.toLowerCase() === 'high' ? 'bg-red-500/10 text-red-500' : 'bg-slate-100 dark:bg-slate-800'}">
                          ${t.priority}
                        </span>
                      </td>
                      <td class="py-3 px-3">
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${color}">
                          ${t.status}
                        </span>
                      </td>
                      <td class="py-3 px-3 text-right">
                        ${window.Components.button({ variant: "outline", size: "sm", label: "View Thread", onclick: `UI.showToast('Opening ticket thread ${t.id}...', 'info')` })}
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

    return `
      ${kpisHtml}
      <div class="grid grid-cols-1 gap-6">
        ${ticketListHtml}
      </div>
    `;
  };

  // 2. Main Page Layout Wrapper
  const headers = {
    dashboard: { title: "Support Desk Dashboard", desc: "Overview of SLA metrics and incoming tickets." },
    queue: { title: "Ticket Queue", desc: "All incoming and unassigned customer tickets." },
    assigned: { title: "My Assigned Cases", desc: "Tickets assigned to Vikram Sen." },
    live: { title: "Live Conversations", desc: "Realtime chats with franchisees and students." },
    kb: { title: "Knowledge Base Roster", desc: "Access documentation guides." },
    faqs: { title: "Frequently Asked Questions", desc: "Simulated support desk FAQs." },
    escalations: { title: "Escalations Desk", desc: "SLA breached or high priority critical reports." },
    sla: { title: "SLA Monitoring Desk", desc: "Check resolution time compliance metrics." },
    history: { title: "Resolution Logs History", desc: "Historical database of resolved cases." },
    reports: { title: "Support Logs Analytics", desc: "Caseload and response time analytics charts." },
    notify: { title: "Agent Notifications Feed", desc: "Realtime updates on caseload shifts." },
    profile: { title: "Agent Profile Information", desc: "Details of Vikram Sen's helpdesk credentials." }
  };

  const headerInfo = headers[currentTab] || { title: "Support Center", desc: "Caseload ticket desk." };

  let tabHtml = "";
  switch(currentTab) {
    case "dashboard": tabHtml = renderDashboard(); break;
    case "queue":
    case "assigned":
    case "escalations":
    case "history":
      tabHtml = `<div class="glass-panel p-6 text-center text-slate-500">${headerInfo.title} list is populated from the main Tickets database.</div>`;
      break;
    default:
      tabHtml = `<div class="glass-panel p-6 text-center text-slate-500">${headerInfo.title} content workspace loading...</div>`;
      break;
  }

  return `
    <div class="flex flex-col gap-6 text-left animate-fadeIn">
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">${headerInfo.title}</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${headerInfo.desc}</p>
        </div>
      </div>
      ${tabHtml}
    </div>
  `;
};
