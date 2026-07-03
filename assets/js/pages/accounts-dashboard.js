/*
  =========================================
  LEARNOVA FRANCHISE HUB - ACCOUNTS PORTAL
  =========================================
  Accounts department dashboard rendering cashflows, invoice generation forms, refund registers, tax tables, and sharing splits.
*/

window.Pages = window.Pages || {};

window.Pages.accountsDashboard = function({
  currentTab = "dashboard",
  accountsPayments = [],
  accountsInvoices = [],
  accountsRefunds = [],
  accountsExpenses = [],
  accountsSettlements = [],
  currentAccountsManager = {}
} = {}) {
  // 1. Dashboard Tab Content
  const renderDashboard = () => {
    // KPI calculations
    const totalRev = "₹25,00,000";
    const pendingCollections = accountsInvoices.filter(i => i.status === "Unpaid").length;
    const completedTx = accountsPayments.filter(p => p.status === "Completed").length;
    const refundRequests = accountsRefunds.filter(r => r.status === "Pending").length;
    const monthlyProfit = "₹12,50,000";
    const outstandingBal = "₹2,20,000";

    const kpisHtml = `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6 animate-fadeIn">
        ${window.Components.kpiCard({ title: "Total Revenue", value: totalRev, growth: "All collection channels", icon: "indian-rupee", positive: true })}
        ${window.Components.kpiCard({ title: "Pending Collections", value: pendingCollections.toString(), growth: "Unpaid invoices", icon: "clock", positive: true })}
        ${window.Components.kpiCard({ title: "Completed Payments", value: completedTx.toString(), growth: "Processed receipts", icon: "check-circle", positive: true })}
        ${window.Components.kpiCard({ title: "Refund Requests", value: refundRequests.toString(), growth: "Awaiting approval", icon: "refresh-cw", positive: true })}
        ${window.Components.kpiCard({ title: "Monthly Profit", value: monthlyProfit, growth: "P&L margin", icon: "trending-up", positive: true })}
        ${window.Components.kpiCard({ title: "Outstanding Bills", value: outstandingBal, growth: "Receivable fee balances", icon: "file-text", positive: true })}
      </div>
    `;

    // Revenue trend chart
    const chartHtml = window.Components.chartPlaceholder({
      type: "area",
      title: "Consolidated system quarterly revenue cashflow metrics",
      height: 120
    });

    // Recent Payments
    const paymentsHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("credit-card", "w-4 h-4 text-blue-500")} Recent Payment Collections
        </h3>
        <div class="flex flex-col gap-2">
          ${accountsPayments.slice(0, 3).map(p => `
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs font-semibold">
              <div>
                <span class="font-bold text-slate-850 dark:text-slate-200">${p.studentName}</span>
                <span class="text-[9px] text-slate-400 block mt-0.5">${p.invoiceId} • Method: ${p.method}</span>
              </div>
              <div class="text-right">
                <span class="font-bold block text-slate-800 dark:text-slate-200">₹${p.amount.toLocaleString()}</span>
                <span class="text-[8px] font-bold text-emerald-600 block mt-0.5">${p.status}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Pending Refunds
    const refundsHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("refresh-cw", "w-4 h-4 text-amber-500")} Pending Refund Requests
        </h3>
        <div class="flex flex-col gap-2">
          ${accountsRefunds.filter(r => r.status === "Pending").map(r => `
            <div class="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs font-semibold">
              <div>
                <span class="font-bold text-slate-800 dark:text-slate-200">${r.studentName}</span>
                <span class="text-[9px] text-slate-400 block mt-0.5">Reason: "${r.reason}"</span>
              </div>
              <div class="flex gap-1">
                ${window.Components.button({ variant: "outline", size: "xs", label: "Approve", onclick: `UI.handleApproveRefund('${r.id}')` })}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Financial Alerts
    const alertsHtml = `
      <div class="glass-panel border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl flex flex-col gap-3 shadow-sm text-left">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          ${window.Helpers.icon("bell", "w-4 h-4 text-red-500")} Financial Bulletins
        </h3>
        <div class="flex flex-col gap-2 text-xs font-semibold text-slate-650 dark:text-slate-350">
          <div class="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl flex items-center gap-2">
            <span class="text-red-500">${window.Helpers.icon("alert-circle", "w-4 h-4")}</span>
            <span>TDS filing deadline approaching (2026-07-07)</span>
          </div>
        </div>
      </div>
    `;

    return `
      ${kpisHtml}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
        <div class="lg:col-span-2 flex flex-col gap-6">
          ${chartHtml}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${paymentsHtml}
            ${refundsHtml}
          </div>
        </div>
        <div class="flex flex-col gap-6">
          ${alertsHtml}
        </div>
      </div>
    `;
  };

  // 2. Payments Tab Content
  const renderPayments = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Fee Transactions Registry</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Receipt ID</th>
                <th class="p-3">Student Name</th>
                <th class="p-3">Invoice Ref</th>
                <th class="p-3">Amount Paid</th>
                <th class="p-3">Payment Method</th>
                <th class="p-3">Date</th>
                <th class="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              ${accountsPayments.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.id}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.studentName}</td>
                  <td class="p-3 font-mono">${item.invoiceId}</td>
                  <td class="p-3 font-bold">₹${item.amount.toLocaleString()}</td>
                  <td class="p-3">${item.method}</td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.date}</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 3. Invoices Tab Content
  const renderInvoices = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Student Billing Invoices</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "Generate Invoice", icon: "plus", onclick: "UI.triggerAccountsCreateInvoice()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Invoice ID</th>
                <th class="p-3">Student Name</th>
                <th class="p-3">Invoice Amount</th>
                <th class="p-3">Due Date</th>
                <th class="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              ${accountsInvoices.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.invoiceId}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.studentName}</td>
                  <td class="p-3 font-bold">₹${item.amount.toLocaleString()}</td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.dueDate}</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}">${item.status}</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 4. Receipts Tab Content
  const renderReceipts = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Sync Fee billing receipts</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          ${accountsPayments.map(item => `
            <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="text-indigo-500">${window.Helpers.icon("file-text", "w-6 h-6")}</div>
                <div>
                  <h4 class="text-xs font-bold text-slate-800 dark:text-slate-200">Receipt_${item.id}.pdf</h4>
                  <p class="text-[10px] text-slate-400 mt-0.5">Paid for student: ${item.studentName} • Ref: ${item.invoiceId}</p>
                </div>
              </div>
              ${window.Components.button({ variant: "outline", size: "sm", label: "Download Receipt", icon: "download", onclick: `UI.showToast('Downloading student payment receipt PDF...', 'success')` })}
            </div>
          `).join("")}
        </div>
      </div>
    `;
  };

  // 5. Refunds Tab Content
  const renderRefunds = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Pending Student Refund Requests</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Ref ID</th>
                <th class="p-3">Student Name</th>
                <th class="p-3">Amount</th>
                <th class="p-3">Reason</th>
                <th class="p-3">Status</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${accountsRefunds.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.id}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.studentName}</td>
                  <td class="p-3 font-bold">₹${item.amount.toLocaleString()}</td>
                  <td class="p-3 text-slate-500">${item.reason}</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider ${item.status === 'Pending' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'}">${item.status}</span>
                  </td>
                  <td class="p-3 text-right align-middle">
                    ${item.status === "Pending" ? `
                      <div class="flex gap-1 justify-end">
                        ${window.Components.button({ variant: "outline", size: "xs", label: "Approve", onclick: `UI.handleApproveRefund('${item.id}')` })}
                        ${window.Components.button({ variant: "outline", size: "xs", label: "Reject", onclick: `UI.handleRejectRefund('${item.id}')` })}
                      </div>
                    ` : `<span class="text-slate-400">Processed</span>`}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 6. Revenue Tab Content
  const renderRevenue = () => {
    return `
      <div class="flex flex-col gap-6 text-left animate-fadeIn">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Daily Fee Collection</span>
            <span class="text-2xl font-black text-slate-850 dark:text-slate-100 block mt-1">₹45,000</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Monthly Fee Collection</span>
            <span class="text-2xl font-black text-blue-600 block mt-1">₹2,50,000</span>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Annual Cumulative Collection</span>
            <span class="text-2xl font-black text-emerald-600 block mt-1">₹25,00,000</span>
          </div>
        </div>

        <div class="glass-panel p-4 rounded-2xl">
          ${window.Components.chartPlaceholder({
            type: "bar",
            title: "Consolidated platform system annual billing statistics",
            height: 140
          })}
        </div>
      </div>
    `;
  };

  // 7. Expenses Tab Content
  const renderExpenses = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Platform Operating Expenses Ledger</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "Add Expense", icon: "plus", onclick: "UI.triggerAccountsCreateExpense()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Expense ID</th>
                <th class="p-3">Title Description</th>
                <th class="p-3">Category Allocation</th>
                <th class="p-3">Amount</th>
                <th class="p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              ${accountsExpenses.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.id}</td>
                  <td class="p-3 font-bold text-slate-808 dark:text-slate-100">${item.title}</td>
                  <td class="p-3 text-slate-500">${item.category}</td>
                  <td class="p-3 font-bold text-red-500">₹${item.amount.toLocaleString()}</td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.date}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 8. Revenue Sharing Tab Content
  const renderRevenueSharing = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Franchise & Investor Settlements Sharing Ledger</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Settlement Ref</th>
                <th class="p-3">Partner Name</th>
                <th class="p-3">Role Allocation</th>
                <th class="p-3">Dividend Split (₹)</th>
                <th class="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              ${accountsSettlements.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.refId}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.partnerName}</td>
                  <td class="p-3 text-slate-500">${item.role}</td>
                  <td class="p-3 font-bold text-emerald-600">₹${item.amount.toLocaleString()}</td>
                  <td class="p-3 align-middle">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 9. Financial Reports Tab Content
  const renderFinancialReports = () => {
    return `
      <div class="glass-panel p-6 rounded-3xl text-left animate-fadeIn flex flex-col gap-4">
        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Profit & Loss Worksheet Summary (Q2 2026)</h3>
        <div class="flex flex-col gap-2.5 text-xs font-semibold text-slate-750 dark:text-slate-350">
          <div class="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-850">
            <span>Operating Gross Revenue</span> <span class="font-bold text-slate-800 dark:text-slate-200">₹25,00,000</span>
          </div>
          <div class="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-850">
            <span>Center Payout Expenses (Franchise Settlements)</span> <span class="font-bold text-red-500">-₹5,00,000</span>
          </div>
          <div class="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-850">
            <span>Platform Infrastructure & Marketing Expenses</span> <span class="font-bold text-red-500">-₹7,50,000</span>
          </div>
          <div class="flex justify-between py-2 border-t-2 border-slate-200 dark:border-slate-700 text-sm font-extrabold text-slate-850 dark:text-slate-100">
            <span>Net Corporate Profit</span> <span class="text-emerald-600">₹12,50,000</span>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          ${window.Components.button({ variant: "outline", size: "sm", label: "Export P&L Worksheet", icon: "download", onclick: "UI.showToast('P&L Worksheet downloaded.', 'success')" })}
        </div>
      </div>
    `;
  };

  // 10. Tax Reports Tab Content
  const renderTaxReports = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">GST (18%) & TDS (10%) Tax Summary Logs</h3>
          ${window.Components.button({ variant: "outline", size: "xs", label: "Export GST Audit Report", icon: "download", onclick: "UI.showToast('GST audit spreadsheet downloaded.', 'success')" })}
        </div>
        <div class="p-6 text-xs font-semibold text-slate-700 dark:text-slate-350 flex flex-col gap-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
              <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Gross GST Collected (18%)</span>
              <span class="text-lg font-black text-slate-850 dark:text-slate-100 block mt-1">₹4,50,000</span>
            </div>
            <div class="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl">
              <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Gross TDS Withheld (10%)</span>
              <span class="text-lg font-black text-slate-850 dark:text-slate-100 block mt-1">₹2,50,000</span>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // 11. Notifications Tab Content
  const renderNotifications = () => {
    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">Financial Alerts & Bulletins</h3>
        </div>
        <div class="p-4 flex flex-col gap-3">
          <div class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl flex flex-col gap-2">
            <div class="flex justify-between items-center">
              <span class="px-2 py-0.5 rounded-full bg-red-500/10 text-red-600 font-extrabold text-[8px] uppercase tracking-wider">Corporate Bulletin</span>
              <span class="text-[9px] text-slate-400 font-mono">2026-06-27</span>
            </div>
            <h4 class="text-xs font-extrabold text-slate-850 dark:text-slate-100">GST Quarterly Audit Filing Reminder</h4>
            <p class="text-xs text-slate-650 dark:text-slate-350 leading-relaxed font-semibold italic">"The GST return audits worksheet for Q2 must be exported and uploaded to the compliance desk before July 10th."</p>
          </div>
        </div>
      </div>
    `;
  };

  // 12. Support Tab Content
  const renderSupport = () => {
    // Local tickets mock
    const supportTickets = [
      { ticketId: "TKT-2026-003", subject: "Tax Worksheet API Failure", priority: "Low", status: "Resolved", date: "2026-06-25" }
    ];

    return `
      <div class="glass-panel overflow-hidden rounded-2xl shadow-xl border-slate-200/50 dark:border-slate-800/50 text-left animate-fadeIn">
        <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest">My Help Desk Support Tickets</h3>
          ${window.Components.button({ variant: "primary", size: "xs", label: "File Ticket", icon: "plus", onclick: "UI.triggerAccountsCreateTicket()" })}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                <th class="p-3">Ticket ID</th>
                <th class="p-3">Subject</th>
                <th class="p-3">Priority</th>
                <th class="p-3">Status</th>
                <th class="p-3">Filing Date</th>
              </tr>
            </thead>
            <tbody>
              ${supportTickets.map(item => `
                <tr class="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <td class="p-3 font-mono font-bold">${item.ticketId}</td>
                  <td class="p-3 font-bold text-slate-800 dark:text-slate-100">${item.subject}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-slate-100 text-slate-500 border-slate-200">${item.priority}</span>
                  </td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border-emerald-500/20">${item.status}</span>
                  </td>
                  <td class="p-3 font-mono text-[10px] text-slate-450">${item.date}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  // 13. Profile Tab Content
  const renderProfile = () => {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left animate-fadeIn">
        <!-- Personal credentials -->
        <div class="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Accounts Manager Bank Credentials</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            <div><span class="text-slate-400">Account Name:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentAccountsManager.name}</span></div>
            <div><span class="text-slate-400">Email Address:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">${currentAccountsManager.email}</span></div>
            <div><span class="text-slate-400">Bank Account No:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5 font-mono">${currentAccountsManager.accountNo || "9120100449382"}</span></div>
            <div><span class="text-slate-400">IFSC Code:</span> <span class="font-bold text-slate-800 dark:text-slate-200 block mt-0.5 font-mono">${currentAccountsManager.ifsc || "UTIB0000084"}</span></div>
          </div>
          <div class="border-t border-slate-100 dark:border-slate-800 pt-4 flex gap-2">
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Banking Info", onclick: "UI.showToast('Banking parameters details saved.', 'success')" })}
          </div>
        </div>

        <!-- Change Password form -->
        <div class="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Change Password</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "accounts-pwd-old", type: "password", label: "Current Password", placeholder: "••••••••", required: true })}
            ${window.Components.textInput({ id: "accounts-pwd-new", type: "password", label: "New Password", placeholder: "••••••••", required: true })}
          </div>
          ${window.Components.button({ variant: "outline", size: "sm", label: "Update Password", onclick: "UI.showToast('Password updated successfully.', 'success')" })}
        </div>
      </div>
    `;
  };

  // Compile Tab Content HTML based on selection
  let tabHtml = "";
  switch (currentTab) {
    case "dashboard": tabHtml = renderDashboard(); break;
    case "payments": tabHtml = renderPayments(); break;
    case "invoices": tabHtml = renderInvoices(); break;
    case "receipts": tabHtml = renderReceipts(); break;
    case "refunds": tabHtml = renderRefunds(); break;
    case "revenue": tabHtml = renderRevenue(); break;
    case "expenses": tabHtml = renderExpenses(); break;
    case "sharing": tabHtml = renderRevenueSharing(); break;
    case "reports": tabHtml = renderFinancialReports(); break;
    case "tax": tabHtml = renderTaxReports(); break;
    case "notifications": tabHtml = renderNotifications(); break;
    case "support": tabHtml = renderSupport(); break;
    case "profile": tabHtml = renderProfile(); break;
    default: tabHtml = renderDashboard(); break;
  }

  // Header Title mapping
  const titles = {
    dashboard: "Accounts Department Overview",
    payments: "Fee Payments Registry",
    invoices: "Fee Billing Invoices",
    receipts: "Fee Payments Billing Receipts",
    refunds: "Refund Approvals Queue",
    revenue: "Consolidated Revenue Splits",
    expenses: "Operating Expenses Ledger",
    sharing: "Settlements Splits Sharing Ledger",
    reports: "Profit & Loss Cashflow Statement",
    tax: "GST (18%) & TDS (10%) Tax Worksheets",
    notifications: "Financial Alerts",
    support: "Billing Support Desk",
    profile: "Manager Profile & Bank Details"
  };

  return `
    <div class="flex flex-col gap-6 text-left">
      <!-- Title & Header -->
      <div class="flex flex-col gap-1 animate-fadeIn">
        <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Accounts Portal Workspace</span>
        <h1 class="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display">${titles[currentTab] || "Accounts Dashboard"}</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Accounts Manager: <span class="font-extrabold text-slate-700 dark:text-slate-300">${currentAccountsManager.name || "Finance Officer"}</span></p>
      </div>

      <!-- Tab Content HTML -->
      ${tabHtml}

      <!-- Mount modals -->
      <div id="accounts-modal-mount"></div>
    </div>
  `;
};
