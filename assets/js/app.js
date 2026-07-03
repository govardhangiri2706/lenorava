/*
  =========================================
  LEARNOVA FRANCHISE HUB - CORE CONTROLLER
  =========================================
  Coordinates state (view, theme, collapses), binds event handlers, 
  and renders the reusable components showcase sandbox.
*/

window.UI = {
  state: {
    activeView: "landing",
    rolePermissions: {
      admin: ["admin-dashboard", "franchise-enquiries", "franchise-partners", "channel-partners-management", "franchise-zones", "students", "courses", "users", "payments", "agreements", "document-management", "reports", "settings", "admin-approval-engine"],
      franchise: ["franchise-dashboard", "franchise-dash-students", "franchise-dash-payments", "franchise-dash-leads", "franchise-dash-agreements", "franchise-dash-support", "franchise-dash-notifications", "franchise-dash-profile"],
      student: ["student-dashboard", "student-programs", "student-payments", "student-certificates", "student-attendance", "student-profile", "student-settings", "student-courses", "student-assignments", "student-progress", "student-downloads", "student-documents", "student-support", "student-notifications"],
      partner: ["channel-partner-dashboard", "partner-leads", "partner-add-lead", "partner-commission", "partner-performance", "partner-documents", "partner-downloads", "partner-support", "partner-notifications", "partner-profile"],
      investor: ["investor-dashboard", "investor-dash-setup", "investor-dash-allocations", "investor-dash-returns", "investor-dash-documents", "investor-dash-support", "investor-dash-notifications", "investor-dash-profile"],
      branch: ["branch-dashboard", "branch-dash-staff", "branch-dash-classes", "branch-dash-payments"],
      staff: ["staff-dashboard", "staff-dash-students", "staff-dash-attendance", "staff-dash-records"],
      parent: ["parent-dashboard", "parent-dash-students", "parent-dash-payments", "parent-dash-reports"]
    },
    themeMode: "light",
    sidebarCollapsed: false,
    mobileSidebarOpen: false,
    notifications: [],
    dashboardData: {},
    backendHydrated: false,
    activeLoginRole: null,
    currentUser: null,
    studentRegStep: "form",
    studentRegData: null,
    studentStatusResult: null,
    franchiseRegStep: "form",
    franchiseRegData: null,
    franchiseStatusResult: null,
    partnerRegStep: "form",
    partnerRegData: null,
    partnerStatusResult: null,
    investorRegStep: "form",
    investorRegData: null,
    investorStatusResult: null,
    approvalTab: "students",
    approvalSearchQuery: "",
    approvalStatusFilter: "",
    approvalSelectedIds: [],
    approvalDetailsId: null,
    approvalDetailsTab: "students",
    approvalQueues: {
      students: [
        { appNumber: "REG-2026-001", name: "Ananya Iyer", email: "admin@learnova.edu", mobile: "9876543210", date: "2026-06-25", status: "Approved", dob: "2002-04-12", gender: "female", course: "VR STEM Science Lab", batch: "weekday-evening", mode: "online", address: "12 Church Road, Adyar", city: "Chennai", state: "Tamil Nadu", pincode: "600020" },
        { appNumber: "REG-2026-002", name: "Subramanian K.", email: "pending@learnova.demo", mobile: "9876543211", date: "2026-06-26", status: "Pending", dob: "2003-08-20", gender: "male", course: "AI & Neural Networks", batch: "weekday-morning", mode: "offline", address: "42 Peelamedu Zonal Road", city: "Coimbatore", state: "Tamil Nadu", pincode: "641004" },
        { appNumber: "REG-2026-003", name: "Rahul Sharma", email: "reject@learnova.demo", mobile: "9876543212", date: "2026-06-27", status: "Rejected", dob: "2001-11-05", gender: "male", course: "Robotics & Hardware", batch: "weekend-afternoon", mode: "hybrid", address: "55 Gachibowli Zonal Towers", city: "Hyderabad", state: "Telangana", pincode: "500032" }
      ],
      franchises: [
        { appNumber: "APP-2026-001", name: "K. Ramanathan", company: "Ramanathan Academies Pvt Ltd", email: "admin@learnova.edu", mobile: "9876543210", date: "2026-06-25", status: "Approved", exp: "5 Years", model: "FOFO", invest: "12-20L", count: "2 centers", targetCity: "Chennai", targetState: "Tamil Nadu", address: "11 Adyar Zonal Office", city: "Chennai", state: "Tamil Nadu", pincode: "600020" },
        { appNumber: "APP-2026-002", name: "L. Subramanian", company: "Peelamedu Tech Academies Ltd", email: "pending@learnova.demo", mobile: "9876543211", date: "2026-06-26", status: "Pending", exp: "2 Years", model: "FICO", invest: "8-12L", count: "1 center", targetCity: "Coimbatore", targetState: "Tamil Nadu", address: "7 Zonal Tech Block", city: "Coimbatore", state: "Tamil Nadu", pincode: "641004" },
        { appNumber: "APP-2026-003", name: "Rajesh Patel", company: "Hyderabad STEM Centers", email: "reject@learnova.demo", mobile: "9876543212", date: "2026-06-27", status: "Rejected", exp: "8 Years", model: "FOFO", invest: "above-20L", count: "4 centers", targetCity: "Hyderabad", targetState: "Telangana", address: "Hyderabad STEM House", city: "Hyderabad", state: "Telangana", pincode: "500032" }
      ],
      partners: [
        { appNumber: "CP-2026-001", name: "Subramanian S.", company: "Subbu Consultants Group", email: "admin@learnova.edu", mobile: "9876543210", date: "2026-06-25", status: "Approved", dob: "1988-02-14", occupation: "Corporate Broker", exp: "12 Years", region: "Chennai South", address: "Subbu Zonal Offices", city: "Chennai", state: "Tamil Nadu", pincode: "600020", refExp: "heavy", sales: "expert", network: "above-500", why: "To scale regional STEM centers referral pipelines." },
        { appNumber: "CP-2026-002", name: "Latha Murthy", company: "Independent", email: "pending@learnova.demo", mobile: "9876543211", date: "2026-06-26", status: "Pending", dob: "1994-06-19", occupation: "Marketing Consultant", exp: "4 Years", region: "Coimbatore City", address: "19 Ram Nagar Lane", city: "Coimbatore", state: "Tamil Nadu", pincode: "641009", refExp: "moderate", sales: "intermediate", network: "100-500", why: "To utilize current school network systems." },
        { appNumber: "CP-2026-003", name: "Dr. Rajesh Patel", company: "Patel Trust Board", email: "reject@learnova.demo", mobile: "9876543212", date: "2026-06-27", status: "Rejected", dob: "1975-09-08", occupation: "Trust Trustee", exp: "20 Years", region: "Hyderabad West", address: "Dr Patel Clinic Zonal", city: "Hyderabad", state: "Telangana", pincode: "500032", refExp: "none", sales: "none", network: "under-100", why: "Wants to expand non-profit STEM workshops." }
      ],
      investors: [
        { appNumber: "INV-2026-001", name: "Subbu Capital Group", email: "admin@learnova.edu", mobile: "9876543210", date: "2026-06-25", status: "Approved", dob: "1972-12-05", occupation: "Fund Manager", amount: "above-1C", type: "Strategic Investor", purpose: "Zonal safeguards expansions", model: "Franchise Protection models", pan: "AAAPS1234K", aadhaar: "123456789012", address: "Subbu Capital Chambers", city: "Chennai", state: "Tamil Nadu", pincode: "600020" },
        { appNumber: "INV-2026-002", name: "Ramesh Kumar", email: "pending@learnova.demo", mobile: "9876543211", date: "2026-06-26", status: "Pending", dob: "1985-05-30", occupation: "Industrialist", amount: "25-50L", type: "Individual", purpose: "Asset portfolio allocation", model: "FOFO", pan: "BBAPS5678L", aadhaar: "567890123456", address: "42 Industrial Sector", city: "Coimbatore", state: "Tamil Nadu", pincode: "641004" },
        { appNumber: "INV-2026-003", name: "Strategic Angel Fund", email: "reject@learnova.demo", mobile: "9876543212", date: "2026-06-27", status: "Rejected", dob: "1980-01-20", occupation: "Angel Network", amount: "50L-1C", type: "Angel Investor", purpose: "Early stage STEM seed capital", model: "FICO", pan: "CCAPS9012M", aadhaar: "901234567890", address: "Strategic House Zonal", city: "Hyderabad", state: "Telangana", pincode: "500032" }
      ]
    },
    activityLogs: {
      "REG-2026-001": [
        { date: "2026-06-25 09:00", action: "Submitted", admin: "System", remarks: "Applicant submitted registration via portal." },
        { date: "2026-06-25 14:00", action: "Approved", admin: "Learnova Admin", remarks: "Credentials audited and approved." }
      ],
      "REG-2026-002": [
        { date: "2026-06-26 10:00", action: "Submitted", admin: "System", remarks: "Applicant submitted registration via portal." }
      ],
      "REG-2026-003": [
        { date: "2026-06-27 11:00", action: "Submitted", admin: "System", remarks: "Applicant submitted registration via portal." },
        { date: "2026-06-27 15:00", action: "Rejected", admin: "Learnova Admin", remarks: "Birth certificate mismatch." }
      ],
      "APP-2026-001": [
        { date: "2026-06-25 09:00", action: "Submitted", admin: "System", remarks: "Franchise request submitted via website." },
        { date: "2026-06-25 14:00", action: "Approved", admin: "Learnova Admin", remarks: "Territorial safeguards cleared." }
      ],
      "APP-2026-002": [
        { date: "2026-06-26 10:00", action: "Submitted", admin: "System", remarks: "Franchise request submitted via website." }
      ],
      "APP-2026-003": [
        { date: "2026-06-27 11:00", action: "Submitted", admin: "System", remarks: "Franchise request submitted via website." },
        { date: "2026-06-27 15:00", action: "Rejected", admin: "Learnova Admin", remarks: "Zoning conflict in Hyderabad West." }
      ],
      "CP-2026-001": [
        { date: "2026-06-25 09:00", action: "Submitted", admin: "System", remarks: "Partner registration submitted via website." },
        { date: "2026-06-25 14:00", action: "Approved", admin: "Learnova Admin", remarks: "Referrals commission tier set." }
      ],
      "CP-2026-002": [
        { date: "2026-06-26 10:00", action: "Submitted", admin: "System", remarks: "Partner registration submitted via website." }
      ],
      "CP-2026-003": [
        { date: "2026-06-27 11:00", action: "Submitted", admin: "System", remarks: "Partner registration submitted via website." },
        { date: "2026-06-27 15:00", action: "Rejected", admin: "Learnova Admin", remarks: "Failed target network audit check." }
      ],
      "INV-2026-001": [
        { date: "2026-06-25 09:00", action: "Submitted", admin: "System", remarks: "Investor application submitted via website." },
        { date: "2026-06-25 14:00", action: "Approved", admin: "Learnova Admin", remarks: "Capital liquidity safeguards verified." }
      ],
      "INV-2026-002": [
        { date: "2026-06-26 10:00", action: "Submitted", admin: "System", remarks: "Investor application submitted via website." }
      ],
      "INV-2026-003": [
        { date: "2026-06-27 11:00", action: "Submitted", admin: "System", remarks: "Investor application submitted via website." },
        { date: "2026-06-27 15:00", action: "Rejected", admin: "Learnova Admin", remarks: "Aadhaar and PAN documentation discrepancies." }
      ]
    },
    studentSearchQuery: "",
    studentCourseFilter: "",
    studentBatchFilter: "",
    studentStatusFilter: "",
    studentSelectedIds: [],
    studentSortKey: "name",
    studentSortOrder: "asc",
    studentDetailsId: null,
    studentList: [
      { appNumber: "REG-2026-001", name: "Ananya Iyer", email: "admin@learnova.edu", mobile: "9876543210", date: "2026-06-25", status: "Active", dob: "2002-04-12", gender: "female", course: "VR STEM Science Lab", batch: "weekday-evening", mode: "online", address: "12 Church Road, Adyar", city: "Chennai", state: "Tamil Nadu", pincode: "600020", trainer: "Dr. K. Raghavan", certificatesIssued: 1 },
      { appNumber: "REG-2026-005", name: "Rajesh Koothrapali", email: "rajesh@learnova.demo", mobile: "9876543215", date: "2026-06-21", status: "Active", dob: "2004-09-12", gender: "male", course: "AI & Neural Networks", batch: "weekend-afternoon", mode: "offline", address: "15 University Rd", city: "Pune", state: "Maharashtra", pincode: "411007", trainer: "Prof. S. Joshi", certificatesIssued: 0 },
      { appNumber: "REG-2026-006", name: "Priya Sen", email: "priya@learnova.demo", mobile: "9876543216", date: "2026-06-15", status: "Inactive", dob: "2003-01-22", gender: "female", course: "Robotics & Hardware", batch: "weekday-morning", mode: "hybrid", address: "9 Salt Lake Block CD", city: "Kolkata", state: "West Bengal", pincode: "700064", trainer: "Prof. S. Bose", certificatesIssued: 1 }
    ],
    franchiseSearchQuery: "",
    franchiseTypeFilter: "",
    franchiseAgreementFilter: "",
    franchiseStatusFilter: "",
    franchiseSelectedIds: [],
    franchiseSortKey: "name",
    franchiseSortOrder: "asc",
    franchiseDetailsId: null,
    franchiseProfileTab: "profile",
    franchiseList: [
      { appNumber: "APP-2026-001", name: "Ramanathan Academies Pvt Ltd", ownerName: "K. Ramanathan", email: "admin@learnova.edu", mobile: "9876543210", date: "2026-06-25", status: "Active", model: "FOFO", revenue: 180000, address: "11 Zonal Office, Adyar", city: "Chennai", state: "Tamil Nadu", pincode: "600020", code: "FRAN-MA-001", agreementStatus: "Active", expiry: "2027-06-25", centers: [ { name: "VRX Adyar Hub", location: "12 Church Road, Adyar", status: "Active", capacity: 40 } ] },
      { appNumber: "APP-2026-005", name: "Coimbatore STEM Centers", ownerName: "L. Subramanian", email: "coimbatore@learnova.demo", mobile: "9876543211", date: "2026-06-26", status: "Active", model: "FICO", revenue: 150000, address: "7 Zonal Tech Block", city: "Coimbatore", state: "Tamil Nadu", pincode: "641004", code: "FRAN-CBE-002", agreementStatus: "Pending Renewal", expiry: "2026-07-26", centers: [ { name: "VRX Peelamedu Block", location: "42 Zonal Road", status: "Active", capacity: 30 } ] },
      { appNumber: "APP-2026-006", name: "Hyderabad STEM Tech", ownerName: "Rajesh Patel", email: "hyderabad@learnova.demo", mobile: "9876543212", date: "2026-06-27", status: "Suspended", model: "FOFO", revenue: 0, address: "Hyderabad STEM House", city: "Hyderabad", state: "Telangana", pincode: "500032", code: "FRAN-HYD-003", agreementStatus: "Expired", expiry: "2026-05-27", centers: [ { name: "VRX Gachibowli Lab", location: "55 Zonal Towers", status: "Inactive", capacity: 25 } ] }
    ],
    investorSearchQuery: "",
    investorTypeFilter: "",
    investorBondFilter: "",
    investorStatusFilter: "",
    investorSelectedIds: [],
    investorSortKey: "name",
    investorSortOrder: "asc",
    investorDetailsId: null,
    investorProfileTab: "profile",
    investorList: [
      { appNumber: "APP-2026-003", name: "Subbu Capital Group", ownerName: "Subramanian Swamy", email: "subbu@capital.demo", mobile: "9876543233", date: "2026-06-25", status: "Active", investorType: "Strategic Investor", amount: 15000000, monthlyShare: 75000, bondStatus: "Active", address: "Capital Block, T-Nagar", city: "Chennai", state: "Tamil Nadu", pincode: "600017", withdrawals: [ { reqId: "WTH-201", date: "2026-06-25", amount: 50000, status: "Pending" }, { reqId: "WTH-184", date: "2026-05-10", amount: 45000, status: "Approved" } ] },
      { appNumber: "APP-2026-007", name: "Anil Malhotra", ownerName: "Anil Malhotra", email: "anil@malhotra.demo", mobile: "9876543244", date: "2026-06-26", status: "Active", investorType: "Individual", amount: 5000000, monthlyShare: 25000, bondStatus: "Active", address: "Malhotra Mansion, Bandra", city: "Mumbai", state: "Maharashtra", pincode: "400050", withdrawals: [] },
      { appNumber: "APP-2026-008", name: "Tech Ventures LLC", ownerName: "Vikram Mehta", email: "techventures@ventures.demo", mobile: "9876543255", date: "2026-06-27", status: "Suspended", investorType: "Company", amount: 20000000, monthlyShare: 0, bondStatus: "Expired", address: "Hinjewadi IT Zone", city: "Pune", state: "Maharashtra", pincode: "411057", withdrawals: [] }
    ],
    partnerSearchQuery: "",
    partnerExpFilter: "",
    partnerStatusFilter: "",
    partnerSelectedIds: [],
    partnerSortKey: "name",
    partnerSortOrder: "asc",
    partnerDetailsId: null,
    partnerProfileTab: "profile",
    partnerList: [
      { appNumber: "APP-2026-004", name: "Suresh Marketing Agencies", ownerName: "Suresh Pillai", email: "suresh@marketing.demo", mobile: "9876543266", date: "2026-06-25", status: "Active", experience: 8, totalLeads: 20, convertedLeads: 8, commission: 45000, pendingCommission: 15000, address: "Agencies Block, Sadar", city: "Nagpur", state: "Maharashtra", pincode: "440001", region: "West Zone", leadsList: [ { name: "Rahul Deshmukh", city: "Nagpur", status: "Converted", date: "2026-06-25" }, { name: "Sanjay Singhania", city: "Mumbai", status: "Pending", date: "2026-06-26" } ] },
      { appNumber: "APP-2026-009", name: "South Leads Expansion", ownerName: "V. R. Krishnan", email: "southleads@expansion.demo", mobile: "9876543277", date: "2026-06-26", status: "Active", experience: 10, totalLeads: 35, convertedLeads: 15, commission: 90000, pendingCommission: 0, address: "STEM Tower, Guindy", city: "Chennai", state: "Tamil Nadu", pincode: "600032", region: "South Zone", leadsList: [] },
      { appNumber: "APP-2026-010", name: "North Ventures Group", ownerName: "Nitin Gadkari", email: "northventures@ventures.demo", mobile: "9876543288", date: "2026-06-27", status: "Suspended", experience: 5, totalLeads: 12, convertedLeads: 3, commission: 15000, pendingCommission: 10000, address: "Hinjewadi Phase 2", city: "Pune", state: "Maharashtra", pincode: "411057", region: "West Zone", leadsList: [] }
    ],
    leadSearchQuery: "",
    leadSourceFilter: "",
    leadPriorityFilter: "",
    leadStatusFilter: "",
    leadSelectedIds: [],
    leadSortKey: "createdDate",
    leadSortOrder: "desc",
    leadDetailsId: null,
    leadProfileTab: "details",
    leadActiveTab: "kanban",
    leadList: [
      { appNumber: "APP-2026-020", name: "Rahul Deshmukh", email: "rahul@website.demo", mobile: "9876543299", source: "Website", priority: "Low", status: "New", assignedTo: "Ramesh Sharma", followupDate: "2026-06-28", createdDate: "2026-06-25", notesList: [] },
      { appNumber: "APP-2026-021", name: "Sanjay Singhania", email: "sanjay@whatsapp.demo", mobile: "9876543200", source: "WhatsApp", priority: "High", status: "Contacted", assignedTo: "Anil Mehta", followupDate: "2026-06-27", createdDate: "2026-06-26", notesList: [ { date: "2026-06-26", time: "11:30", author: "Anil Mehta", comment: "First contact established. Client expressed interest in regional franchises." } ] },
      { appNumber: "APP-2026-022", name: "Aarti Rao", email: "aarti@referral.demo", mobile: "9876543201", source: "Channel Partner Referral", priority: "Urgent", status: "Qualified", assignedTo: "Vikram Sen", followupDate: "2026-06-27", createdDate: "2026-06-27", notesList: [] }
    ],
    docSearchQuery: "",
    docCatFilter: "",
    docTypeFilter: "",
    docStatusFilter: "",
    docSelectedIds: [],
    docSortKey: "uploadDate",
    docSortOrder: "desc",
    docDetailsId: null,
    docProfileTab: "info",
    docActiveTab: "repository",
    documentList: [
      { appNumber: "DOC-2026-001", name: "Signed Franchise Agreement.pdf", category: "Agreements", relatedEntityName: "FRAN-MUM-001 (Mumbai Center)", uploadedBy: "Anil Mehta", uploadDate: "2026-06-25", status: "Verified", fileType: "PDF", versionHistory: [ { ver: "V1", date: "2026-06-25", author: "Anil Mehta", notes: "Signed agreement scan copy uploaded." } ] },
      { appNumber: "DOC-2026-002", name: "Student Identity KYC Proof.jpg", category: "Identity Proof", relatedEntityName: "STD-2026-001 (Rohan Shinde)", uploadedBy: "Ramesh Sharma", uploadDate: "2026-06-26", status: "Pending", fileType: "JPG", versionHistory: [ { ver: "V1", date: "2026-06-26", author: "Ramesh Sharma", notes: "Aadhaar Card copy submitted." } ] },
      { appNumber: "DOC-2026-003", name: "Affiliate Marketing Certificates.zip", category: "Certificates", relatedEntityName: "PTN-2026-001 (Suresh Pillai)", uploadedBy: "Vikram Sen", uploadDate: "2026-06-27", status: "Under Review", fileType: "ZIP", versionHistory: [ { ver: "V1", date: "2026-06-27", author: "Vikram Sen", notes: "Corporate training qualifications archive." } ] }
    ],
    paySearchQuery: "",
    payCatFilter: "",
    payMethodFilter: "",
    payStatusFilter: "",
    paySelectedIds: [],
    paySortKey: "paymentDate",
    paySortOrder: "desc",
    payDetailsId: null,
    payProfileTab: "details",
    payActiveTab: "ledger",
    paymentList: [
      { appNumber: "PAY-2026-001", refNo: "REF-2026-901", name: "Rohan Shinde", category: "Student Fees", amount: 45000, method: "UPI", status: "Paid", paymentDate: "2026-06-25", dueDate: "2026-06-25" },
      { appNumber: "PAY-2026-002", refNo: "REF-2026-902", name: "Mumbai Center (Anil Mehta)", category: "Franchise Fees", amount: 250000, method: "Bank Transfer", status: "Pending", paymentDate: "2026-06-26", dueDate: "2026-07-05" },
      { appNumber: "PAY-2026-003", refNo: "REF-2026-903", name: "Vikram Sen", category: "Investor Transactions", amount: 500000, method: "Cheque", status: "Refunded", paymentDate: "2026-06-27", dueDate: "2026-06-27" }
    ],
    revSearchQuery: "",
    revSourceFilter: "",
    revStatusFilter: "",
    revSelectedIds: [],
    revSortKey: "settlementDate",
    revSortOrder: "desc",
    revDetailsId: null,
    revProfileTab: "info",
    revActiveTab: "ledger",
    revenueSharingList: [
      { appNumber: "REV-2026-001", name: "Aditya Birla", investmentAmount: 1000000, revenueGenerated: 1200000, sharePercentage: 1.5, shareAmount: 18000, status: "Paid", settlementDate: "2026-06-25", source: "Franchise Revenue", bankDetails: { bankName: "HDFC Bank", accountNo: "50100229983344", ifsc: "HDFC0000104", payeeName: "Aditya Birla" } },
      { appNumber: "REV-2026-002", name: "Sameer Joshi", investmentAmount: 2500000, revenueGenerated: 800000, sharePercentage: 3.5, shareAmount: 28000, status: "Pending", settlementDate: "2026-06-26", source: "Student Fees", bankDetails: { bankName: "ICICI Bank", accountNo: "000401556677", ifsc: "ICIC0000004", payeeName: "Sameer Joshi" } },
      { appNumber: "REV-2026-003", name: "Suresh Pillai", investmentAmount: 5000000, revenueGenerated: 1500000, sharePercentage: 6.0, shareAmount: 90000, status: "Processing", settlementDate: "2026-06-27", source: "VRX Center Revenue", bankDetails: { bankName: "Axis Bank", accountNo: "9120100229384", ifsc: "UTIB0000234", payeeName: "Suresh Pillai" } }
    ],
    courseSearchQuery: "",
    courseCatFilter: "",
    courseAudienceFilter: "",
    courseTrainerFilter: "",
    courseStatusFilter: "",
    courseSelectedIds: [],
    courseSortKey: "completionRate",
    courseSortOrder: "desc",
    courseDetailsId: null,
    courseProfileTab: "info",
    courseActiveTab: "catalog",
    courseList: [
      { appNumber: "CRS-2026-001", name: "Operations Manual & Franchise Onboarding", category: "Franchise Management", targetAudience: "Franchisees", trainer: "Anil Mehta", duration: "4 Weeks", status: "Active", enrollments: 8, completionRate: 85, description: "Comprehensive modules detailing franchise center setup, regional advertising campaigns, and staff recruitment protocols.", prerequisites: "Signed Franchise Agreement", difficulty: "Intermediate" },
      { appNumber: "CRS-2026-002", name: "CRM Lead Management & Affiliate Success", category: "Sales CRM", targetAudience: "Channel Partners", trainer: "Vikram Sen", duration: "2 Weeks", status: "Active", enrollments: 12, completionRate: 90, description: "Operational tutorial for channel partner representatives covering opportunity pipelines and conversion tracking tools.", prerequisites: "Approved Channel Partner Status", difficulty: "Beginner" },
      { appNumber: "CRS-2026-003", name: "Full Stack VR/AR Development with Unity", category: "Technology", targetAudience: "Students", trainer: "Ramesh Sharma", duration: "12 Weeks", status: "Draft", enrollments: 0, completionRate: 0, description: "Technical courses path covering C# programming, VR/AR sdk integrations, and Unity scene assembly guidelines.", prerequisites: "Basic C# knowledge", difficulty: "Advanced" }
    ],
    ticketSearchQuery: "",
    ticketStatusFilter: "",
    ticketPriorityFilter: "",
    ticketCatFilter: "",
    ticketRoleFilter: "",
    ticketSelectedIds: [],
    ticketSortKey: "createdDate",
    ticketSortOrder: "desc",
    ticketDetailsId: null,
    ticketProfileTab: "info",
    ticketActiveTab: "inbox",
    ticketList: [
      { appNumber: "TKT-2026-001", subject: "CGST Tax Invoice Correction", requester: "Anil Mehta (Mumbai Center)", role: "Franchisees", priority: "High", category: "Payments", assignedTo: "Anil Mehta", status: "In Progress", createdDate: "2026-06-25", description: "Royalty fee CGST tax rate displays 18% instead of zonal concessions of 9%. Please resolve calculations.", email: "mumbai.partner@learnova.com", conversationsThread: [ { sender: "System", time: "2026-06-25 10:00", text: "Support ticket registered by requester.", system: true }, { sender: "Requester", time: "2026-06-25 10:05", text: "Royalty invoice displays wrong tax. Please fix CGST/SGST calculations." }, { sender: "Staff Representative", time: "2026-06-26 14:30", text: "Hello! We reviewed your payments references. CGST scaled back to 9% as per zonal norms." } ], internalNotes: [ { author: "Anil Mehta", date: "2026-06-26 14:20", text: "Checked zonal agreements. Tax rebate applies. Updates processing." } ], resolutionSummary: "" },
      { appNumber: "TKT-2026-002", subject: "Unity License Key Activation Error", requester: "Rohan Shinde", role: "Students", priority: "Critical", assignedTo: "Ramesh Sharma", status: "Open", createdDate: "2026-06-26", description: "LMS course enrollment unity serial key activation returns error code 503. Cannot complete Module 2 assignments.", email: "rohan.shinde@learnova.com", conversationsThread: [ { sender: "System", time: "2026-06-26 09:00", text: "Support ticket registered by requester.", system: true } ], internalNotes: [], resolutionSummary: "" },
      { appNumber: "TKT-2026-003", subject: "Commission Payout Direct Bank Details", requester: "Suresh Pillai", role: "Channel Partners", priority: "Low", assignedTo: "Vikram Sen", status: "Resolved", createdDate: "2026-06-27", description: "Please update my bank details for commissions payouts settlements.", email: "suresh.partner@learnova.com", conversationsThread: [ { sender: "System", time: "2026-06-27 08:00", text: "Support ticket registered by requester.", system: true } ], internalNotes: [], resolutionSummary: "Bank account updated in channel partner profile roster." }
    ],
    reportList: [
      { appNumber: "RPT-2026-001", name: "Monthly Consolidated Financials", category: "Payments", generatedBy: "Anil Mehta", generatedDate: "2026-06-25", status: "Ready", summary: "Total collections analysis of franchise royalty and students fee splits.", detailsTable: [ { label: "Royalty Collected", value: "₹2,50,000" }, { label: "Fees Collected", value: "₹1,80,000" }, { label: "Net Cash", value: "₹3,40,000" } ], insights: [ "cgst/sgst zonal rebates correctly adjusted.", "CGST invoice tax correction saved ₹45,000." ] },
      { appNumber: "RPT-2026-002", name: "Student Admissions & LMS Course Completion", category: "Students", generatedBy: "Ramesh Sharma", generatedDate: "2026-06-26", status: "Ready", summary: "Student admissions growth rates and course completions percentage SLA.", detailsTable: [ { label: "Admissions Count", value: "42 Learners" }, { label: "Completions Rate", value: "88%" }, { label: "Active course enrollment", value: "3 Paths" } ], insights: [ "Technology category course enrollment has highest traction.", "average completions target above SLA." ] },
      { appNumber: "RPT-2026-003", name: "Support Desk SLA Resolution Time", category: "Support Tickets", generatedBy: "Vikram Sen", generatedDate: "2026-06-27", status: "Ready", summary: "Support ticket resolution speed and critical escalation statistics.", detailsTable: [ { label: "Total resolved", value: "15 Tickets" }, { label: "Critical Escalations", value: "1 Critical" }, { label: "Average Resolution time", value: "4.2 Hours" } ], insights: [ "SLA response time is well within 6h bounds." ] }
    ],
    notificationMgtList: [
      { appNumber: "NTF-2026-001", title: "Welcome to Learnova franchise", type: "Announcements", recipientGroup: "Franchisees", status: "Sent", scheduledTime: "2026-06-25 10:00", sentTime: "2026-06-25 10:02", createdBy: "Anil Mehta", subject: "Onboarding Kit", message: "Welcome onboard! Please access the LMS workspace center partners courses to download the Franchise Operations Manual and complete Module 1 overview video guides." },
      { appNumber: "NTF-2026-002", title: "Payment Royalty Due Reminder", type: "Email Notifications", recipientGroup: "Franchisees", status: "Scheduled", scheduledTime: "2026-06-30 09:00", sentTime: "", createdBy: "Ramesh Sharma", subject: "Royalty Payment Reminder", message: "Dear partner, your monthly franchise royalty fee billing is due on 2026-07-05. Please re-download updated CGST/SGST invoices and complete bank transfers." },
      { appNumber: "NTF-2026-003", title: "Support Ticket Resolution SLA", type: "System Notifications", recipientGroup: "Students", status: "Draft", scheduledTime: "", sentTime: "", createdBy: "Vikram Sen", subject: "Ticket Resolved", message: "Hello learner, your support request TKT-2026-002 has been resolved by representative staff. Your Unity License Activation code is updated in your profile drawer." }
    ],
    notificationSearchQuery: "",
    notificationTypeFilter: "",
    notificationStatusFilter: "",
    notificationSelectedIds: [],
    notificationSortKey: "scheduledTime",
    notificationSortOrder: "desc",
    notificationDetailsId: null,
    notificationProfileTab: "preview",
    notificationActiveTab: "inbox",
    studentDashboardTab: "dashboard",
    studentCourses: [
      { appNumber: "CRS-2026-001", name: "Operations Manual & Franchise Onboarding", trainer: "Anil Mehta", duration: "4 Weeks", status: "Completed", progress: 100 },
      { appNumber: "CRS-2026-003", name: "Full Stack VR/AR Development with Unity", trainer: "Ramesh Sharma", duration: "12 Weeks", status: "Active", progress: 65 }
    ],
    studentAssignments: [
      { appNumber: "ASG-2026-001", title: "Unity Scene Assembly Lab 1", course: "Full Stack VR/AR Development with Unity", dueDate: "2026-07-02", status: "Pending", marks: "" },
      { appNumber: "ASG-2026-002", title: "Operations Quiz & Onboarding Manual", course: "Operations Manual & Franchise Onboarding", dueDate: "2026-06-24", status: "Submitted", marks: "95/100" }
    ],
    studentCertificates: [
      { appNumber: "CRT-2026-001", title: "Operations Manual Certificate", course: "Operations Manual & Franchise Onboarding", issueDate: "2026-06-25" }
    ],
    studentPayments: [
      { appNumber: "PAY-2026-001", refNo: "REF-2026-901", name: "Rohan Shinde", category: "Student Fees", amount: 45000, method: "UPI", status: "Paid", paymentDate: "2026-06-25" }
    ],
    studentTickets: [
      { appNumber: "TKT-2026-002", subject: "Unity License Key Activation Error", category: "Technical Support", priority: "Critical", status: "Open", createdDate: "2026-06-26" }
    ],
    studentDownloads: [
      { name: "Unity AR/VR Development Handbook.pdf", fileType: "PDF" },
      { name: "Franchise Center Layout Blueprint.dwg", fileType: "DWG" }
    ],
    studentNotifications: [
      { title: "Downtime Scheduled Announcement", type: "Announcements", sentTime: "2026-06-27", message: "Learnova CRM portal will undergo routine cloud database maintenance on Sunday 2026-06-29 from 02:00 to 04:00 IST." }
    ],
    partnerDashboardTab: "dashboard",
    partnerLeads: [
      { appNumber: "APP-2026-020", name: "Rahul Deshmukh", email: "rahul@website.demo", mobile: "9876543299", source: "Channel Partner Referral", priority: "Low", status: "Converted", createdDate: "2026-06-25" },
      { appNumber: "APP-2026-021", name: "Sanjay Singhania", email: "sanjay@whatsapp.demo", mobile: "9876543200", source: "Channel Partner Referral", priority: "High", status: "Qualified", createdDate: "2026-06-26" }
    ],
    partnerTickets: [
      { appNumber: "TKT-2026-003", subject: "Commission Payout Direct Bank Details", category: "Payments", priority: "Low", status: "Resolved", createdDate: "2026-06-27" }
    ],
    partnerDownloads: [
      { name: "Learnova Brand Guidelines Kit.pdf", fileType: "PDF" },
      { name: "Referral Commission Contract.pdf", fileType: "PDF" }
    ],
    partnerNotifications: [
      { title: "Commission Payout Settled Successfully", type: "Commission Updates", sentTime: "2026-06-25", message: "Your referred lead conversion commission payout of ₹45,000 has been credited to Axis Bank." },
      { title: "Downtime Scheduled Announcement", type: "Announcements", sentTime: "2026-06-27", message: "Learnova CRM portal will undergo routine cloud database maintenance on Sunday 2026-06-29 from 02:00 to 04:00 IST." }
    ],
    investorDashboardTab: "dashboard",
    investorDashboardInvestments: [
      { appNumber: "INV-2026-001", amount: 15000000, investorType: "Institutional strategic partner", city: "Chennai", status: "Active" }
    ],
    investorDashboardWithdrawals: [
      { reqId: "WTH-2026-001", amount: 50000, date: "2026-06-25", status: "Approved" }
    ],
    investorDashboardReports: [
      { name: "Consolidated Revenue Share Statement June 2026.xlsx", fileType: "EXCEL" },
      { name: "Investor Tax Deductible Compliance Form 16A.pdf", fileType: "PDF" }
    ],
    investorDashboardDocuments: [
      { name: "Learnova Strategic Capital Investment Contract.pdf", fileType: "PDF" },
      { name: "Adyar Expansion Bond Certificate.pdf", fileType: "PDF" }
    ],
    investorDashboardTickets: [
      { appNumber: "TKT-2026-004", subject: "Tax TDS certificate request FY26", category: "Payments", priority: "Medium", status: "Open", createdDate: "2026-06-27" }
    ],
    investorDashboardNotifications: [
      { title: "Dividends share credit confirmed", type: "Revenue Updates", sentTime: "2026-06-25", message: "Your monthly revenue share dividends of ₹75,000 for May 2026 has been credited to ICICI Bank." },
      { title: "Downtime Scheduled Announcement", type: "Announcements", sentTime: "2026-06-27", message: "Learnova CRM portal will undergo routine cloud database maintenance on Sunday 2026-06-29 from 02:00 to 04:00 IST." }
    ],
    settingsActiveTab: "general",
    systemSettings: {
      platformName: "Learnova Franchise Hub",
      orgName: "Learnova Group Private Limited",
      orgAddress: "402, Elite Arcade, T-Nagar, Chennai - 600017",
      orgGst: "33AAAAA1111A1Z1",
      orgPan: "AAAAA1111A",
      timezone: "Asia/Kolkata",
      currency: "INR",
      themeMode: "light",
      systemVersion: "v2.4.1",
      environment: "Production",
      storageUsage: "4.2 GB",
      apiStatus: "Online",
      lastBackup: "2 Hours Ago",
      backups: [
        { name: "learnova_db_auto_20260627.tar.gz", date: "2026-06-27 02:00", size: "245 MB", checksum: "8f5a2b3c4d5e" },
        { name: "learnova_db_auto_20260626.tar.gz", date: "2026-06-26 02:00", size: "244 MB", checksum: "9a8b7c6d5e4f" }
      ],
      apiKeys: [
        { label: "WordPress Frontend Integration Client", scope: "Production", keyVal: "pk_live_8849302837ffac992019" },
        { label: "Mobile Application Gateway", scope: "Staging", keyVal: "pk_test_3748291048bcde283710" }
      ]
    },
    userSearchQuery: "",
    userRoleFilter: "",
    userStatusFilter: "",
    userSelectedIds: [],
    userSortKey: "createdDate",
    userSortOrder: "desc",
    userActiveTab: "all",
    userDetailsId: null,
    userProfileTab: "personal",
    userList: [
      { appNumber: "USR-2026-001", name: "Learnova Admin", email: "admin@learnova.com", mobile: "9876543201", role: "Administrators", status: "Active", lastLogin: "2026-06-27 10:45", createdDate: "2026-01-01" },
      { appNumber: "USR-2026-002", name: "Rohan Shinde", email: "rohan.shinde@learnova.com", mobile: "9876543202", role: "Students", status: "Active", lastLogin: "2026-06-27 12:20", createdDate: "2026-06-25" },
      { appNumber: "USR-2026-003", name: "Suresh Pillai", email: "suresh@marketing.demo", mobile: "9876543266", role: "Channel Partners", status: "Active", lastLogin: "2026-06-26 14:10", createdDate: "2026-06-20" },
      { appNumber: "USR-2026-004", name: "Subbu Swamy", email: "subbu.swamy@capital.demo", mobile: "9876543277", role: "Investors", status: "Active", lastLogin: "2026-06-27 08:30", createdDate: "2026-06-15" }
    ],
    roleSearchQuery: "",
    roleSearchUser: "",
    roleStatusFilter: "",
    roleTypeFilter: "",
    roleSortBy: "name",
    roleSelectedIds: [],
    roleDetailsId: null,
    roleProfileTab: "permissions",
    rbacSection: "roles",
    rbacPendingApprovals: [
      { id: "REQ-2026-001", userName: "Rohan Shinde", requestedScope: "Payments: Approve", reason: "Zonal center fee collection override justification.", status: "Pending" }
    ],
    rbacAuditLogs: [
      { type: "Security Event", timestamp: "2026-06-27 15:45", actor: "Super Administrator", message: "Role created: Zonal Accounts Auditor" }
    ],
    roleList: [
      { roleName: "Super Administrator", description: "Full immutable platform administrative credentials access.", usersAssigned: 1, permissionsCount: 160, createdDate: "2026-01-01", status: "Active", isCustom: false },
      { roleName: "Administrator", description: "Zonal franchise center controllers workspace auditing capabilities.", usersAssigned: 0, permissionsCount: 140, createdDate: "2026-01-01", status: "Active", isCustom: false },
      { roleName: "Student", description: "Enrolled training curriculum progress, LMS tutorials downloads, and billing records.", usersAssigned: 1, permissionsCount: 40, createdDate: "2026-01-01", status: "Active", isCustom: false },
      { roleName: "Franchise", description: "Center agreements audits, candidate leads approvals pipelines, and payments.", usersAssigned: 0, permissionsCount: 60, createdDate: "2026-01-01", status: "Active", isCustom: false },
      { roleName: "Channel Partner", description: "Referrals candidate tracking CRM, commission reports ledger, and brand assets.", usersAssigned: 1, permissionsCount: 50, createdDate: "2026-01-01", status: "Active", isCustom: false },
      { roleName: "Investor", description: "Strategic expansion capital portfolios tracking, withdrawals desk, and audits ledger.", usersAssigned: 1, permissionsCount: 50, createdDate: "2026-01-01", status: "Active", isCustom: false },
      { roleName: "Trainer", description: "Lesson schedules composers, progress sheets marks, and LMS classrooms.", usersAssigned: 0, permissionsCount: 50, createdDate: "2026-01-01", status: "Active", isCustom: false },
      { roleName: "Support Executive", description: "Resolution threads timeline builders, tickets assignments, and internal remarks.", usersAssigned: 0, permissionsCount: 60, createdDate: "2026-01-01", status: "Active", isCustom: false },
      { roleName: "Accounts Manager", description: "Billing invoicing generations, pending payments lists, and commission dividends splits.", usersAssigned: 0, permissionsCount: 70, createdDate: "2026-01-01", status: "Active", isCustom: false }
    ],
    franchiseDashboardTab: "dashboard",
    franchiseStudents: [
      { appNumber: "STD-2026-002", name: "Rohan Shinde", email: "rohan.shinde@learnova.com", mobile: "9876543202", course: "Full Stack VR/AR Development with Unity", slot: "Slot A (09:00 - 11:00)", feeStatus: "Paid" }
    ],
    franchiseTrainers: [
      { appNumber: "TRN-2026-001", name: "Anil Mehta", email: "anil.mehta@learnova.com", spec: "Unity VR Engineering", batchesCount: 2 }
    ],
    franchiseInvoices: [
      { invoiceId: "INV-2026-501", studentName: "Rohan Shinde", amount: 45000, dueDate: "2026-06-25", status: "Paid" }
    ],
    franchisePayouts: [
      { refId: "PAY-2026-101", amount: 200000, date: "2026-06-25", status: "Settled" }
    ],
    franchiseAnnouncements: [
      { title: "Zonal Center Meeting", type: "Corporate Meeting", sentTime: "2026-06-27", message: "Zonal franchise center partners meeting scheduled for Monday 2026-06-29 at 15:00 IST via Zoom." }
    ],
    trainerDashboardTab: "dashboard",
    trainerStudents: [
      { appNumber: "STD-2026-002", name: "Rohan Shinde", email: "rohan.shinde@learnova.com", course: "Full Stack VR/AR Development with Unity", avgGrade: "A", attendance: "94%" }
    ],
    trainerCourses: [
      { code: "CRS-2026-A1", title: "Full Stack VR/AR Development with Unity", center: "Adyar Center", slots: "Slot A (09:00 - 11:00)", progress: "40%" }
    ],
    trainerAssignments: [
      { id: "ASG-VR-101", studentName: "Rohan Shinde", title: "Unity VR Scene Setup", grade: "Pending", date: "2026-06-26" }
    ],
    trainerLiveSessions: [
      { id: "LIV-VR-401", title: "Unity SDK Setup and XR Inputs Integration", date: "2026-06-28", time: "14:00 - 16:00" }
    ],
    accountsDashboardTab: "dashboard",
    accountsPayments: [
      { id: "TXN-2026-001", studentName: "Rohan Shinde", invoiceId: "INV-2026-501", amount: 45000, method: "Razorpay Check", date: "2026-06-25", status: "Completed" }
    ],
    accountsInvoices: [
      { invoiceId: "INV-2026-501", studentName: "Rohan Shinde", amount: 45000, dueDate: "2026-06-25", status: "Paid" }
    ],
    accountsRefunds: [
      { id: "REF-2026-001", studentName: "Rohan Shinde", amount: 15000, reason: "Class Slot mismatch", status: "Pending" }
    ],
    accountsExpenses: [
      { id: "EXP-2026-301", title: "AWS Cloud database instances subscription", category: "Infrastructure", amount: 12000, date: "2026-06-25" }
    ],
    accountsSettlements: [
      { refId: "SET-2026-401", partnerName: "Subbu Swamy", role: "Investor", amount: 10000, status: "Settled" }
    ],
    supportDashboardTab: "dashboard",
    supportFAQs: [
      { question: "How to apply for center franchise audit?", answer: "Center agreements audits are filed under franchise applications registers workspace." }
    ],
    supportKB: [
      { category: "LMS", title: "Unity XR toolkit SDK installation guide", description: "Learn how to import and deploy Unity VR SDKs." }
    ],
    supportLiveChat: [
      { studentName: "Rohan Shinde", course: "Full Stack VR/AR Development with Unity" }
    ]
  },

  // 1. Initialize UI Environment
  init: async function() {
    console.log("[Learnova Hub] UI Initializing...");
    
    // Load theme setting from LocalStorage
    this.state.themeMode = window.Helpers.storage.get("learnova-theme", "light");
    this.applyTheme(this.state.themeMode);

    // Global Scroll Listener for Landing Page Navbar Sticky shadow transitions
    window.addEventListener("scroll", () => {
      const nav = document.getElementById("public-navbar-container");
      if (nav) {
        if (window.scrollY > 15) {
          nav.classList.add("shadow-md", "backdrop-blur-md", "bg-white/90", "dark:bg-slate-900/90", "border-b", "border-slate-200/50", "dark:border-slate-800/50");
        } else {
          nav.classList.remove("shadow-md", "backdrop-blur-md", "bg-white/90", "dark:bg-slate-900/90", "border-b", "border-slate-200/50", "dark:border-slate-800/50");
        }
      }
    });

    // Show initial loading screen while backend data syncs
    this.renderLoadingScreen();

    try {
      console.log("[Learnova Hub] Starting hydration...");
      await this.loadBackendState();
      await this.loadDashboardData();
      this.state.backendHydrated = true;
    } catch (err) {
      console.error("[Learnova Hub] Initialization failed during hydration.", err);
      console.error(err?.stack || err);
    } finally {
      try {
        this.renderAppShell();
        this.bindLayoutEvents();
        this.initRouter();
        this.handleHashChange();
      } catch (renderErr) {
        console.error("[Learnova Hub] Failed while rendering the app shell after initialization.", renderErr);
        console.error(renderErr?.stack || renderErr);
      }
    }
  },

  normalizeListResponse: function(response) {
    if (!response) return null;
    if (Array.isArray(response)) return response;
    if (Array.isArray(response.data)) return response.data;
    if (Array.isArray(response.records)) return response.records;
    if (Array.isArray(response.list)) return response.list;
    const values = Object.values(response).find(value => Array.isArray(value));
    return Array.isArray(values) ? values : null;
  },

  loadBackendState: async function() {
    const loaders = [
      { key: 'studentList', module: 'students', method: 'getStudents', fn: window.API.getStudents },
      { key: 'franchiseList', module: 'franchises', method: 'getFranchises', fn: window.API.getFranchises },
      { key: 'investorList', module: 'investors', method: 'getInvestors', fn: window.API.getInvestors },
      { key: 'partnerList', module: 'partners', method: 'getPartners', fn: window.API.getPartners },
      { key: 'paymentList', module: 'payments', method: 'getPayments', fn: window.API.getPayments },
      { key: 'courseList', module: 'courses', method: 'getCourses', fn: window.API.getCourses },
      { key: 'batchList', module: 'batches', method: 'getBatches', fn: window.API.getBatches },
      { key: 'centerList', module: 'centers', method: 'getCenters', fn: window.API.getCenters },
      { key: 'documentList', module: 'documents', method: 'getDocuments', fn: window.API.getDocuments },
      { key: 'leadList', module: 'leads', method: 'getLeads', fn: window.API.getLeads },
      { key: 'ticketList', module: 'tickets', method: 'getTickets', fn: window.API.getTickets },
      { key: 'reportList', module: 'reports', method: 'getReports', fn: window.API.getReports },
      { key: 'notificationMgtList', module: 'notifications', method: 'getNotifications', fn: window.API.getNotifications },
      { key: 'revenueSharingList', module: 'revenue sharing', method: 'getRevenueSharing', fn: window.API.getRevenueSharing }
    ];

    const results = await Promise.all(loaders.map(async (loader) => {
      const methodName = loader.method;
      const apiFn = loader.fn;

      if (typeof apiFn !== 'function') {
        const error = new Error(`Missing API method ${methodName}`);
        console.error(`[Learnova Hub] ${methodName} is not available on window.API.`);
        console.error(error.stack || error);
        return { key: loader.key, success: false, error };
      }

      console.log(`Loading ${loader.module}...`);

      try {
        const response = await apiFn.call(window.API);
        const list = this.normalizeListResponse(response);
        if (Array.isArray(list)) {
          this.state[loader.key] = list;
          console.log(`${loader.module.charAt(0).toUpperCase()}${loader.module.slice(1)} loaded`, list);
          return { key: loader.key, success: true, list };
        }

        console.warn(`[Learnova Hub] Backend hydration returned no array data for ${loader.key}. Preserving fallback state.`);
        return { key: loader.key, success: false, error: new Error(`No array data for ${loader.key}`) };
      } catch (err) {
        console.error(`[Learnova Hub] Failed loading ${loader.module}.`, err);
        console.error(err?.stack || err);
        return { key: loader.key, success: false, error: err };
      }
    }));

    results.forEach((result) => {
      if (!result.success) {
        console.warn(`[Learnova Hub] Backend hydration failed for module ${result.key}`);
      }
    });

    return results;
  },

  renderLoadingScreen: function() {
    const root = document.getElementById("app-root");
    if (!root) return;
    root.innerHTML = `
      <div class="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
        <div class="text-center">
          <div class="mx-auto mb-4 w-12 h-12 rounded-full border-2 border-slate-300 dark:border-slate-700 border-t-blue-600 animate-spin"></div>
          <h2 class="text-lg font-bold text-slate-900 dark:text-slate-100">Loading Learnova Hub...</h2>
          <p class="text-sm text-slate-500 dark:text-slate-400 mt-2">Hydrating application data from the backend. Please wait.</p>
        </div>
      </div>
    `;
  },

  reloadBackendList: async function(stateKey, apiFn) {
    if (typeof apiFn !== 'function') {
      console.warn(`[Learnova Hub] reloadBackendList requires a valid API function for ${stateKey}`);
      return null;
    }

    try {
      const response = await apiFn();
      const list = this.normalizeListResponse(response);
      if (Array.isArray(list)) {
        this.state[stateKey] = list;
        return list;
      }
    } catch (err) {
      console.warn(`[Learnova Hub] Failed to reload backend list ${stateKey}:`, err);
    }
    return null;
  },

  loadDashboardData: async function() {
    if (typeof window.API?.getDashboard !== 'function') {
      console.error('[Learnova Hub] Missing API method getDashboard.');
      return;
    }

    try {
      console.log('Loading dashboard...');
      const data = await window.API.getDashboard();
      this.state.dashboardData = data || {};
      this.state.notifications = Array.isArray(data?.notifications) ? data.notifications : this.state.notifications;
      console.log('Dashboard loaded', data);
    } catch (err) {
      console.error('[Learnova Hub] Dashboard load failed', err);
      console.error(err?.stack || err);
    }
  },

  hashToView: {
    "": "landing",
    "#/": "landing",
    "#/home": "landing",
    "#/about": "about",
    "#/courses": "courses",
    "#/franchise": "franchise",
    "#/contact": "contact",
    "#/login": "login-portal",
    "#/dashboard": "dashboard",
    "#/franchise-enquiries": "franchise-enquiries",
    "#/franchise-partners": "franchise-partners",
    "#/channel-partners": "channel-partners-management",
    "#/branches": "franchise-zones",
    "#/students": "students",
    "#/courses-crm": "courses",
    "#/staff": "users",
    "#/payments": "payments",
    "#/agreements": "agreements",
    "#/documents": "document-management",
    "#/reports": "reports",
    "#/settings": "settings"
  },

  getViewHash: function(viewId) {
    const viewToHash = {
      "landing": "#/",
      "login-portal": "#/login",
      "about": "#/about",
      "courses": "#/courses",
      "franchise": "#/franchise",
      "contact": "#/contact",
      
      "admin-dashboard": "#/dashboard",
      "franchise-dashboard": "#/dashboard",
      "student-dashboard": "#/dashboard",
      "channel-partner-dashboard": "#/dashboard",
      "investor-dashboard": "#/dashboard",
      "branch-dashboard": "#/dashboard",
      "staff-dashboard": "#/dashboard",
      "parent-dashboard": "#/dashboard",
      
      "franchise-enquiries": "#/franchise-enquiries",
      "franchise-partners": "#/franchise-partners",
      "channel-partners-management": "#/channel-partners",
      "franchise-zones": "#/branches",
      
      "students": "#/students",
      "franchise-dash-students": "#/students",
      
      "courses": "#/courses-crm",
      "users": "#/staff",
      
      "payments": "#/payments",
      "franchise-dash-payments": "#/payments",
      "student-payments": "#/payments",
      "branch-dash-payments": "#/payments",
      
      "agreements": "#/agreements",
      "franchise-dash-agreements": "#/agreements",
      
      "document-management": "#/documents",
      "reports": "#/reports",
      
      "settings": "#/settings",
      "student-settings": "#/settings"
    };
    return viewToHash[viewId] || `#/${viewId}`;
  },

  resolveViewByRole: function(baseView) {
    if (!this.state.currentUser) return baseView;
    const role = this.state.currentUser.role.toLowerCase();
    
    if (role.includes("student")) {
      if (baseView === "dashboard") return "student-dashboard";
      if (baseView === "payments") return "student-payments";
      if (baseView === "settings") return "student-settings";
      if (baseView === "courses") return "student-courses";
    } else if (role.includes("franchise")) {
      if (baseView === "dashboard") return "franchise-dashboard";
      if (baseView === "payments") return "franchise-dash-payments";
      if (baseView === "students") return "franchise-dash-students";
    } else if (role.includes("partner") || role.includes("channel")) {
      if (baseView === "dashboard") return "channel-partner-dashboard";
      if (baseView === "payments") return "partner-commission";
      if (baseView === "documents") return "partner-documents";
    } else if (role.includes("investor")) {
      if (baseView === "dashboard") return "investor-dashboard";
      if (baseView === "documents") return "investor-dash-documents";
    } else if (role.includes("branch")) {
      if (baseView === "dashboard") return "branch-dashboard";
      if (baseView === "payments") return "branch-dash-payments";
    } else if (role.includes("staff")) {
      if (baseView === "dashboard") return "staff-dashboard";
    }
    
    if (baseView === "dashboard") return "admin-dashboard";
    if (baseView === "franchise-zones") return "franchise-zones";
    if (baseView === "users") return "users";
    
    return baseView;
  },

  logoClick: function(e) {
    if (e) e.preventDefault();
    if (this.state.currentUser) {
      window.location.hash = "#/dashboard";
    } else {
      window.location.hash = "#/";
    }
  },

  setRoute: function(viewId) {
    window.location.hash = this.getViewHash(viewId);
  },

  initRouter: function() {
    window.addEventListener("hashchange", () => this.handleHashChange());
  },

  handleHashChange: function() {
    let hash = window.location.hash || "#/";
    if (hash.startsWith("#") && !hash.startsWith("#/")) {
      hash = "#/" + hash.slice(1);
    }
    
    let baseView = this.hashToView[hash];
    if (!baseView) {
      const cleanHash = hash.replace("#/", "");
      baseView = cleanHash || "landing";
    }

    const publicViews = ["landing", "about", "courses", "franchise", "contact", "login-portal", "student-registration", "student-status", "franchise-application", "franchise-status", "channel-partner-registration", "channel-partner-status", "investor-registration", "investor-status"];

    if (this.state.currentUser) {
      if (publicViews.includes(baseView)) {
        console.warn("[Router] Authenticated user blocked from public page. Redirecting to CRM Home.");
        window.location.hash = "#/dashboard";
        return;
      }
    } else {
      if (!publicViews.includes(baseView) && baseView !== "sandbox") {
        console.warn("[Router] Unauthenticated user blocked from CRM. Redirecting to Login.");
        window.location.hash = "#/login";
        return;
      }
    }

    const resolvedView = this.resolveViewByRole(baseView);
    this.navigateTo(resolvedView);
  },

  getAdminMenuItems: function() {
    return [
      { id: "dash", title: "Dashboard", icon: "layout-dashboard", view: "admin-dashboard" },
      { id: "enquiries", title: "Franchise Enquiries", icon: "message-square", view: "franchise-enquiries" },
      { id: "partners", title: "Franchise Partners", icon: "briefcase", view: "franchise-partners" },
      { id: "channel-partners", title: "Channel Partners", icon: "users", view: "channel-partners-management" },
      { id: "branches", title: "Branches", icon: "git-branch", view: "franchise-zones" },
      { id: "students", title: "Students", icon: "graduation-cap", view: "students" },
      { id: "courses", title: "Courses", icon: "book-open", view: "courses" },
      { id: "staff", title: "Staff", icon: "users", view: "users" },
      { id: "payments", title: "Payments", icon: "indian-rupee", view: "payments" },
      { id: "agreements", title: "Agreements", icon: "file-text", view: "agreements" },
      { id: "documents", title: "Documents", icon: "folder", view: "document-management" },
      { id: "reports", title: "Reports", icon: "bar-chart-2", view: "reports" },
      { id: "settings", title: "Settings", icon: "settings", view: "settings" }
    ];
  },

  // 2. Render App Layout Structure
  _renderAppShellInternal: function() {
    // 1. If we are on public landing page view or individual public pages, use public shell
    const publicPages = ["landing", "about", "courses", "franchise", "contact"];
    if (publicPages.includes(this.state.activeView)) {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.landing({ activeTab: this.state.activeView });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });

      // Dynamically inject Franchise, Partner and Investor links to landing page footer at runtime to keep page module independent
      setTimeout(() => {
        const footers = document.querySelectorAll("footer div div.flex.flex-col.gap-3");
        if (footers && footers.length > 0) {
          const oppsCol = footers[0];
          if (oppsCol && !oppsCol.innerHTML.includes("admin-approval-engine")) {
            oppsCol.innerHTML += `
              <a href="javascript:UI.setRoute('franchise-application')" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Apply for Franchise</a>
              <a href="javascript:UI.setRoute('franchise-status')" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Track Franchise App</a>
              <a href="javascript:UI.setRoute('channel-partner-registration')" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Become a Partner</a>
              <a href="javascript:UI.setRoute('channel-partner-status')" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Track Partner App</a>
              <a href="javascript:UI.setRoute('investor-registration')" class="text-xs text-slate-400 hover:text-blue-500 transition-colors font-semibold">Apply as Investor</a>
              <a href="javascript:UI.setRoute('investor-status')" class="text-xs text-slate-400 hover:text-blue-500 transition-colors">Track Investor App</a>
              <a href="javascript:UI.setRoute('admin-approval-engine')" class="text-xs text-slate-400 hover:text-blue-500 transition-colors font-bold">Admin Approval Engine</a>
            `;
          }
        }
      }, 0);

      window.Helpers.refreshIcons();
      return;
    }

    // 2. If we are on the dedicated login portal
    if (this.state.activeView === "login-portal") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.loginPortal({
        activeRole: this.state.activeLoginRole
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    // 2b. If we are on the student registration page
    if (this.state.activeView === "student-registration") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.studentRegistration({
        step: this.state.studentRegStep || "form",
        regDetails: this.state.studentRegData
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    // 2c. If we are on the student registration status lookup page
    if (this.state.activeView === "student-status") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.studentStatus({
        statusDetails: this.state.studentStatusResult
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    // 2d. If we are on the franchise application page
    if (this.state.activeView === "franchise-application") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.franchiseApplication({
        step: this.state.franchiseRegStep || "form",
        regDetails: this.state.franchiseRegData
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    // 2e. If we are on the franchise status lookup page
    if (this.state.activeView === "franchise-status") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.franchiseStatus({
        statusDetails: this.state.franchiseStatusResult
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    // 2f. If we are on the channel partner registration page
    if (this.state.activeView === "channel-partner-registration") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.channelPartnerRegistration({
        step: this.state.partnerRegStep || "form",
        regDetails: this.state.partnerRegData
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    // 2g. If we are on the channel partner status lookup page
    if (this.state.activeView === "channel-partner-status") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.channelPartnerStatus({
        statusDetails: this.state.partnerStatusResult
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    // 2h. If we are on the investor registration page
    if (this.state.activeView === "investor-registration") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.investorRegistration({
        step: this.state.investorRegStep || "form",
        regDetails: this.state.investorRegData
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    // 2i. If we are on the investor status lookup page
    if (this.state.activeView === "investor-status") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.investorStatus({
        statusDetails: this.state.investorStatusResult
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    // 2j. If we are on the admin approval engine page
    if (this.state.activeView === "admin-approval-engine") {
      const { navbarHtml, contentHtml, footerHtml } = window.Pages.adminApprovalEngine({
        activeTab: this.state.approvalTab || "students",
        searchQuery: this.state.approvalSearchQuery || "",
        statusFilter: this.state.approvalStatusFilter || "",
        selectedIds: this.state.approvalSelectedIds || []
      });
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      
      // Mount details modal overlay if active details ID is specified
      if (this.state.approvalDetailsId) {
        const tab = this.state.approvalDetailsTab;
        const app = this.state.approvalQueues[tab].find(i => i.appNumber === this.state.approvalDetailsId);
        const logs = this.state.activityLogs[this.state.approvalDetailsId] || [];
        if (app) {
          document.getElementById("details-modal-mount").innerHTML = window.Pages.renderApplicationDetailsModal({
            app, type: tab, logs, activeTab: tab
          });
        }
      }
      
      window.Helpers.refreshIcons();
      return;
    }

    // 2k. If we are on the admin dashboard page
    if (this.state.activeView === "admin-dashboard") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the dashboard contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.adminDashboard();

      window.Helpers.refreshIcons();
      return;
    }

    // 2l. If we are on the student management page
    if (this.state.activeView === "students") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the student management contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.studentManagement({
        searchQuery: this.state.studentSearchQuery || "",
        courseFilter: this.state.studentCourseFilter || "",
        batchFilter: this.state.studentBatchFilter || "",
        statusFilter: this.state.studentStatusFilter || "",
        selectedIds: this.state.studentSelectedIds || [],
        sortKey: this.state.studentSortKey || "name",
        sortOrder: this.state.studentSortOrder || "asc",
        dataList: this.state.studentList || []
      });

      // Mount student details profile drawer overlay if active
      if (this.state.studentDetailsId) {
        const student = this.state.studentList.find(s => s.appNumber === this.state.studentDetailsId);
        const logs = this.state.activityLogs[this.state.studentDetailsId] || [];
        if (student) {
          document.getElementById("student-profile-mount").innerHTML = window.Pages.renderStudentProfileDrawer({
            student, logs
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2m. If we are on the franchise management page
    if (this.state.activeView === "franchise-partners") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the franchise management contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.franchiseManagement({
        searchQuery: this.state.franchiseSearchQuery || "",
        typeFilter: this.state.franchiseTypeFilter || "",
        agreementFilter: this.state.franchiseAgreementFilter || "",
        statusFilter: this.state.franchiseStatusFilter || "",
        selectedIds: this.state.franchiseSelectedIds || [],
        sortKey: this.state.franchiseSortKey || "name",
        sortOrder: this.state.franchiseSortOrder || "asc",
        dataList: this.state.franchiseList || []
      });

      // Mount franchise details profile drawer overlay if active
      if (this.state.franchiseDetailsId) {
        const partner = this.state.franchiseList.find(f => f.appNumber === this.state.franchiseDetailsId);
        const logs = this.state.activityLogs[this.state.franchiseDetailsId] || [];
        if (partner) {
          document.getElementById("franchise-profile-mount").innerHTML = window.Pages.renderFranchiseProfileDrawer({
            partner, logs, activeTab: this.state.franchiseProfileTab || "profile"
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2n. If we are on the investor management page
    if (this.state.activeView === "investors-management") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the investor management contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.investorManagement({
        searchQuery: this.state.investorSearchQuery || "",
        typeFilter: this.state.investorTypeFilter || "",
        bondFilter: this.state.investorBondFilter || "",
        statusFilter: this.state.investorStatusFilter || "",
        selectedIds: this.state.investorSelectedIds || [],
        sortKey: this.state.investorSortKey || "name",
        sortOrder: this.state.investorSortOrder || "asc",
        dataList: this.state.investorList || []
      });

      // Mount investor details profile drawer overlay if active
      if (this.state.investorDetailsId) {
        const partner = this.state.investorList.find(f => f.appNumber === this.state.investorDetailsId);
        const logs = this.state.activityLogs[this.state.investorDetailsId] || [];
        if (partner) {
          document.getElementById("investor-profile-mount").innerHTML = window.Pages.renderInvestorProfileDrawer({
            partner, logs, activeTab: this.state.investorProfileTab || "profile"
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2o. If we are on the channel partner management page
    if (this.state.activeView === "channel-partners-management") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the partner management contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.channelPartnerManagement({
        searchQuery: this.state.partnerSearchQuery || "",
        expFilter: this.state.partnerExpFilter || "",
        statusFilter: this.state.partnerStatusFilter || "",
        selectedIds: this.state.partnerSelectedIds || [],
        sortKey: this.state.partnerSortKey || "name",
        sortOrder: this.state.partnerSortOrder || "asc",
        dataList: this.state.partnerList || []
      });

      // Mount partner details profile drawer overlay if active
      if (this.state.partnerDetailsId) {
        const partner = this.state.partnerList.find(f => f.appNumber === this.state.partnerDetailsId);
        const logs = this.state.activityLogs[this.state.partnerDetailsId] || [];
        if (partner) {
          document.getElementById("partner-profile-mount").innerHTML = window.Pages.renderPartnerProfileDrawer({
            partner, logs, activeTab: this.state.partnerProfileTab || "profile"
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2p. If we are on the lead management page
    if (this.state.activeView === "lead-management") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the lead management contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.leadManagement({
        searchQuery: this.state.leadSearchQuery || "",
        sourceFilter: this.state.leadSourceFilter || "",
        priorityFilter: this.state.leadPriorityFilter || "",
        statusFilter: this.state.leadStatusFilter || "",
        selectedIds: this.state.leadSelectedIds || [],
        sortKey: this.state.leadSortKey || "createdDate",
        sortOrder: this.state.leadSortOrder || "desc",
        activeTab: this.state.leadActiveTab || "kanban",
        dataList: this.state.leadList || []
      });

      // Mount lead details profile drawer overlay if active
      if (this.state.leadDetailsId) {
        const lead = this.state.leadList.find(f => f.appNumber === this.state.leadDetailsId);
        const logs = this.state.activityLogs[this.state.leadDetailsId] || [];
        if (lead) {
          document.getElementById("lead-profile-mount").innerHTML = window.Pages.renderLeadProfileDrawer({
            lead, logs, activeTab: this.state.leadProfileTab || "details"
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2q. If we are on the document management page
    if (this.state.activeView === "document-management") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the document management contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.documentManagement({
        searchQuery: this.state.docSearchQuery || "",
        catFilter: this.state.docCatFilter || "",
        typeFilter: this.state.docTypeFilter || "",
        statusFilter: this.state.docStatusFilter || "",
        selectedIds: this.state.docSelectedIds || [],
        sortKey: this.state.docSortKey || "uploadDate",
        sortOrder: this.state.docSortOrder || "desc",
        activeTab: this.state.docActiveTab || "repository",
        dataList: this.state.documentList || []
      });

      // Mount document details profile drawer overlay if active
      if (this.state.docDetailsId) {
        const documentRecord = this.state.documentList.find(f => f.appNumber === this.state.docDetailsId);
        const logs = this.state.activityLogs[this.state.docDetailsId] || [];
        if (documentRecord) {
          window.API.getDocument(this.state.docDetailsId).then(() => {
            document.getElementById("doc-profile-mount").innerHTML = window.Pages.renderDocProfileDrawer({
              document: documentRecord, logs, activeTab: this.state.docProfileTab || "info"
            });
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2r. If we are on the payment management page
    if (this.state.activeView === "payments") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the payment management contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.paymentManagement({
        searchQuery: this.state.paySearchQuery || "",
        catFilter: this.state.payCatFilter || "",
        methodFilter: this.state.payMethodFilter || "",
        statusFilter: this.state.payStatusFilter || "",
        selectedIds: this.state.paySelectedIds || [],
        sortKey: this.state.paySortKey || "paymentDate",
        sortOrder: this.state.paySortOrder || "desc",
        activeTab: this.state.payActiveTab || "ledger",
        dataList: this.state.paymentList || []
      });

      // Mount payment details drawer overlay if active
      if (this.state.payDetailsId) {
        const paymentRecord = this.state.paymentList.find(f => f.appNumber === this.state.payDetailsId);
        const logs = this.state.activityLogs[this.state.payDetailsId] || [];
        if (paymentRecord) {
          window.API.getPayment(this.state.payDetailsId).then(() => {
            document.getElementById("pay-profile-mount").innerHTML = window.Pages.renderPayProfileDrawer({
              payment: paymentRecord, logs, activeTab: this.state.payProfileTab || "details"
            });
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2s. If we are on the revenue sharing page
    if (this.state.activeView === "revenue-sharing") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the revenue sharing contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.revenueSharingManagement({
        searchQuery: this.state.revSearchQuery || "",
        sourceFilter: this.state.revSourceFilter || "",
        statusFilter: this.state.revStatusFilter || "",
        selectedIds: this.state.revSelectedIds || [],
        sortKey: this.state.revSortKey || "settlementDate",
        sortOrder: this.state.revSortOrder || "desc",
        activeTab: this.state.revActiveTab || "ledger",
        dataList: this.state.revenueSharingList || []
      });

      // Mount details profile drawer overlay if active
      if (this.state.revDetailsId) {
        const record = this.state.revenueSharingList.find(f => f.appNumber === this.state.revDetailsId);
        const logs = this.state.activityLogs[this.state.revDetailsId] || [];
        if (record) {
          window.API.getRevenueShare(this.state.revDetailsId).then(() => {
            document.getElementById("rev-profile-mount").innerHTML = window.Pages.renderRevProfileDrawer({
              record, logs, activeTab: this.state.revProfileTab || "info"
            });
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2t. If we are on the training management page
    if (this.state.activeView === "training") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the training contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.trainingManagement({
        searchQuery: this.state.courseSearchQuery || "",
        catFilter: this.state.courseCatFilter || "",
        audienceFilter: this.state.courseAudienceFilter || "",
        trainerFilter: this.state.courseTrainerFilter || "",
        statusFilter: this.state.courseStatusFilter || "",
        selectedIds: this.state.courseSelectedIds || [],
        sortKey: this.state.courseSortKey || "completionRate",
        sortOrder: this.state.courseSortOrder || "desc",
        activeTab: this.state.courseActiveTab || "catalog",
        dataList: this.state.courseList || []
      });

      // Mount details profile drawer overlay if active
      if (this.state.courseDetailsId) {
        const courseRecord = this.state.courseList.find(f => f.appNumber === this.state.courseDetailsId);
        const logs = this.state.activityLogs[this.state.courseDetailsId] || [];
        if (courseRecord) {
          window.API.getCourse(this.state.courseDetailsId).then(() => {
            document.getElementById("course-profile-mount").innerHTML = window.Pages.renderCourseProfileDrawer({
              course: courseRecord, logs, activeTab: this.state.courseProfileTab || "info"
            });
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2s. If we are on the support ticket management page
    if (this.state.activeView === "support-tickets") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the support tickets contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.supportTicketManagement({
        searchQuery: this.state.ticketSearchQuery || "",
        statusFilter: this.state.ticketStatusFilter || "",
        priorityFilter: this.state.ticketPriorityFilter || "",
        catFilter: this.state.ticketCatFilter || "",
        roleFilter: this.state.ticketRoleFilter || "",
        selectedIds: this.state.ticketSelectedIds || [],
        sortKey: this.state.ticketSortKey || "createdDate",
        sortOrder: this.state.ticketSortOrder || "desc",
        activeTab: this.state.ticketActiveTab || "inbox",
        dataList: this.state.ticketList || []
      });

      // Mount details profile drawer overlay if active
      if (this.state.ticketDetailsId) {
        const ticketRecord = this.state.ticketList.find(f => f.appNumber === this.state.ticketDetailsId);
        const logs = this.state.activityLogs[this.state.ticketDetailsId] || [];
        if (ticketRecord) {
          window.API.getTicket(this.state.ticketDetailsId).then(() => {
            document.getElementById("ticket-profile-mount").innerHTML = window.Pages.renderTicketProfileDrawer({
              ticket: ticketRecord, logs, activeTab: this.state.ticketProfileTab || "info"
            });
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2r. If we are on the reports and analytics page
    if (this.state.activeView === "reports") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the reports contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.reportsAnalytics({
        searchQuery: this.state.reportSearchQuery || "",
        catFilter: this.state.reportCatFilter || "",
        statusFilter: this.state.reportStatusFilter || "",
        selectedIds: this.state.reportSelectedIds || [],
        sortKey: this.state.reportSortKey || "generatedDate",
        sortOrder: this.state.reportSortOrder || "desc",
        activeTab: this.state.reportActiveTab || "list",
        dataList: this.state.reportList || []
      });

      // Mount details profile drawer overlay if active
      if (this.state.reportDetailsId) {
        const reportRecord = this.state.reportList.find(f => f.appNumber === this.state.reportDetailsId);
        const logs = this.state.activityLogs[this.state.reportDetailsId] || [];
        if (reportRecord) {
          window.API.getReport(this.state.reportDetailsId).then(() => {
            document.getElementById("report-profile-mount").innerHTML = window.Pages.renderReportProfileDrawer({
              report: reportRecord, logs, activeTab: this.state.reportProfileTab || "summary"
            });
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2n. If we are on the notification management page
    if (this.state.activeView === "notifications-mgt") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the notification management contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.notificationManagement({
        searchQuery: this.state.reportSearchQuery || "",
        typeFilter: this.state.notificationTypeFilter || "",
        statusFilter: this.state.notificationStatusFilter || "",
        selectedIds: this.state.notificationSelectedIds || [],
        sortKey: this.state.notificationSortKey || "scheduledTime",
        sortOrder: this.state.notificationSortOrder || "desc",
        activeTab: this.state.notificationActiveTab || "inbox",
        dataList: this.state.notificationMgtList || []
      });

      // Mount details profile drawer overlay if active
      if (this.state.notificationDetailsId) {
        const notifyRecord = this.state.notificationMgtList.find(f => f.appNumber === this.state.notificationDetailsId);
        const logs = this.state.activityLogs[this.state.notificationDetailsId] || [];
        if (notifyRecord) {
          window.API.getNotification(this.state.notificationDetailsId).then(() => {
            document.getElementById("notify-profile-mount").innerHTML = window.Pages.renderNotificationProfileDrawer({
              notification: notifyRecord, logs, activeTab: this.state.notificationProfileTab || "preview"
            });
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2z. If we are on the settings management page
    if (this.state.activeView === "settings") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the settings components contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.settingsManagement({
        activeTab: this.state.settingsActiveTab || "general",
        systemSettings: this.state.systemSettings || {},
        healthData: {
          cpuUsage: "12%",
          ramUsage: "44%",
          dbLatency: "4ms"
        }
      });

      window.Helpers.refreshIcons();
      return;
    }

    // 2u. If we are on the user management page
    if (this.state.activeView === "users") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Filter and Sort userList based on active tabs & states
      let filtered = [...this.state.userList];
      
      // 1. Role Tabs mapping
      if (this.state.userActiveTab !== "all") {
        const roleMap = {
          students: "Students",
          franchisees: "Franchisees",
          partners: "Channel Partners",
          investors: "Investors",
          admins: "Administrators"
        };
        const mappedRole = roleMap[this.state.userActiveTab];
        if (mappedRole) {
          filtered = filtered.filter(u => u.role === mappedRole);
        }
      }

      // 2. Search query filter
      if (this.state.userSearchQuery) {
        const q = this.state.userSearchQuery.toLowerCase();
        filtered = filtered.filter(u => 
          u.appNumber.toLowerCase().includes(q) || 
          u.name.toLowerCase().includes(q) || 
          u.email.toLowerCase().includes(q)
        );
      }

      // 3. Status filter
      if (this.state.userStatusFilter) {
        filtered = filtered.filter(u => u.status === this.state.userStatusFilter);
      }

      // Renders main directory view
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.userManagement({
        searchQuery: this.state.userSearchQuery || "",
        roleFilter: this.state.userRoleFilter || "",
        statusFilter: this.state.userStatusFilter || "",
        selectedIds: this.state.userSelectedIds || [],
        sortKey: this.state.userSortKey || "createdDate",
        sortOrder: this.state.userSortOrder || "desc",
        activeTab: this.state.userActiveTab || "all",
        userList: filtered
      });

      // Mount drawer profile overlay if active
      if (this.state.userDetailsId) {
        const record = this.state.userList.find(u => u.appNumber === this.state.userDetailsId);
        const logs = this.state.activityLogs[this.state.userDetailsId] || [];
        if (record) {
          document.getElementById("user-profile-mount").innerHTML = window.Pages.renderUserProfileDrawer({
            user: record, logs, activeTab: this.state.userProfileTab || "personal"
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2r. If we are on the role & permission management page
    if (this.state.activeView === "role-mgt") {
      const unreadCount = this.state.notifications.filter(n => !n.read).length;
      
      const menuItems = this.getAdminMenuItems();

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: unreadCount,
        username: "Learnova Admin",
        userRole: "System Administrator"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Filter based on active states
      let filtered = [...this.state.roleList];
      if (this.state.roleSearchQuery) {
        const q = this.state.roleSearchQuery.toLowerCase();
        filtered = filtered.filter(r => r.roleName.toLowerCase().includes(q));
      }
      if (this.state.roleStatusFilter) {
        filtered = filtered.filter(r => r.status === this.state.roleStatusFilter);
      }

      // Mount the roles contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.rolePermissionManagement({
        searchQuery: this.state.roleSearchQuery || "",
        searchUser: this.state.roleSearchUser || "",
        statusFilter: this.state.roleStatusFilter || "",
        roleTypeFilter: this.state.roleTypeFilter || "",
        sortBy: this.state.roleSortBy || "name",
        selectedIds: this.state.roleSelectedIds || [],
        roleList: this.state.roleList || [],
        pendingApprovals: this.state.rbacPendingApprovals || [],
        auditLogs: this.state.rbacAuditLogs || [],
        activeSection: this.state.rbacSection || "roles"
      });

      // Mount details profile drawer overlay if active
      if (this.state.roleDetailsId) {
        const record = this.state.roleList.find(r => r.roleName === this.state.roleDetailsId);
        if (record) {
          const assigned = this.state.userList.filter(u => u.role === record.roleName || (record.roleName === "Super Administrator" && u.role === "Administrators"));
          document.getElementById("rbac-details-drawer-mount").innerHTML = window.Pages.renderRBACDetailsDrawer({
            role: record,
            assignedUsers: assigned,
            activeTab: this.state.roleProfileTab || "permissions"
          });
        }
      }

      window.Helpers.refreshIcons();
      return;
    }

    // 2f. If we are on any franchise portal dashboard pages
    if (this.state.activeView === "franchise-dashboard" || this.state.activeView.startsWith("franchise-dash-")) {
      const menuItems = [
        { id: "fra-dash", title: "Dashboard", icon: "layout-dashboard", view: "franchise-dashboard" },
        { id: "fra-students", title: "Students", icon: "graduation-cap", view: "franchise-dash-students" },
        { id: "fra-trainers", title: "Trainers", icon: "users", view: "franchise-dash-trainers" },
        { id: "fra-courses", title: "Courses", icon: "book-open", view: "franchise-dash-courses" },
        { id: "fra-payments", title: "Payments", icon: "credit-card", view: "franchise-dash-payments" },
        { id: "fra-rev", title: "Revenue", icon: "indian-rupee", view: "franchise-dash-revenue" },
        { id: "fra-docs", title: "Documents", icon: "folder", view: "franchise-dash-documents" },
        { id: "fra-reports", title: "Reports", icon: "file-text", view: "franchise-dash-reports" },
        { id: "fra-support", title: "Support", icon: "life-buoy", view: "franchise-dash-support" },
        { id: "fra-notify", title: "Notifications", icon: "bell", view: "franchise-dash-notifications" },
        { id: "fra-profile", title: "Profile", icon: "user", view: "franchise-dash-profile" },
        { id: "fra-settings", title: "Settings", icon: "settings", view: "franchise-dash-settings" }
      ];

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: this.state.franchiseAnnouncements.length,
        username: "Adyar Center",
        userRole: "Franchise Partner"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the franchise dashboard contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.franchiseDashboard({
        currentTab: this.state.franchiseDashboardTab || "dashboard",
        franchiseStudents: this.state.franchiseStudents || [],
        franchiseTrainers: this.state.franchiseTrainers || [],
        franchiseInvoices: this.state.franchiseInvoices || [],
        franchisePayouts: this.state.franchisePayouts || [],
        franchiseAnnouncements: this.state.franchiseAnnouncements || [],
        currentFranchise: {
          name: "Adyar Center",
          ownerName: "Ganesh Raman",
          email: "adyar.center@learnova.com",
          mobile: "9876543209",
          city: "Chennai",
          code: "FR-ADYAR-001"
        }
      });

      window.Helpers.refreshIcons();
      return;
    }

    // 2t. If we are on any trainer portal dashboard pages
    if (this.state.activeView === "trainer-dashboard" || this.state.activeView.startsWith("trainer-dash-")) {
      const menuItems = [
        { id: "tr-dash", title: "Dashboard", icon: "layout-dashboard", view: "trainer-dashboard" },
        { id: "tr-courses", title: "My Courses", icon: "book-open", view: "trainer-dash-courses" },
        { id: "tr-students", title: "Students", icon: "graduation-cap", view: "trainer-dash-students" },
        { id: "tr-attendance", title: "Attendance", icon: "activity", view: "trainer-dash-attendance" },
        { id: "tr-asg", title: "Assignments", icon: "clipboard", view: "trainer-dash-assignments" },
        { id: "tr-materials", title: "Study Materials", icon: "folder", view: "trainer-dash-materials" },
        { id: "tr-schedule", title: "Schedule", icon: "calendar", view: "trainer-dash-schedule" },
        { id: "tr-live", title: "Live Classes", icon: "video", view: "trainer-dash-live" },
        { id: "tr-certs", title: "Certificates", icon: "award", view: "trainer-dash-certificates" },
        { id: "tr-downloads", title: "Downloads", icon: "download", view: "trainer-dash-downloads" },
        { id: "tr-notify", title: "Notifications", icon: "bell", view: "trainer-dash-notifications" },
        { id: "tr-support", title: "Support", icon: "life-buoy", view: "trainer-dash-support" },
        { id: "tr-profile", title: "Profile", icon: "user", view: "trainer-dash-profile" }
      ];

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: 1, // Mock notifications count
        username: "Anil Mehta",
        userRole: "Class Mentor"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the trainer dashboard contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.trainerDashboard({
        currentTab: this.state.trainerDashboardTab || "dashboard",
        trainerStudents: this.state.trainerStudents || [],
        trainerCourses: this.state.trainerCourses || [],
        trainerAssignments: this.state.trainerAssignments || [],
        trainerLiveSessions: this.state.trainerLiveSessions || [],
        trainerAttendanceLogs: this.state.trainerAttendanceLogs || [],
        currentTrainer: {
          name: "Anil Mehta",
          email: "anil.mehta@learnova.com",
          qualifications: "M.Tech in VR/AR Gaming Development",
          experience: "6 Years"
        }
      });

      window.Helpers.refreshIcons();
      return;
    }

    // 2a. If we are on any accounts portal dashboard pages
    if (this.state.activeView === "accounts-dashboard" || this.state.activeView.startsWith("accounts-dash-")) {
      const menuItems = [
        { id: "acc-dash", title: "Dashboard", icon: "layout-dashboard", view: "accounts-dashboard" },
        { id: "acc-pay", title: "Payments", icon: "credit-card", view: "accounts-dash-payments" },
        { id: "acc-inv", title: "Invoices", icon: "file-text", view: "accounts-dash-invoices" },
        { id: "acc-rec", title: "Receipts", icon: "file-check", view: "accounts-dash-receipts" },
        { id: "acc-ref", title: "Refunds", icon: "refresh-cw", view: "accounts-dash-refunds" },
        { id: "acc-rev", title: "Revenue", icon: "indian-rupee", view: "accounts-dash-revenue" },
        { id: "acc-exp", title: "Expenses", icon: "arrow-down-circle", view: "accounts-dash-expenses" },
        { id: "acc-share", title: "Revenue Sharing", icon: "users", view: "accounts-dash-sharing" },
        { id: "acc-fin", title: "Financial Reports", icon: "pie-chart", view: "accounts-dash-reports" },
        { id: "acc-tax", title: "Tax Reports", icon: "percent", view: "accounts-dash-tax" },
        { id: "acc-notify", title: "Notifications", icon: "bell", view: "accounts-dash-notifications" },
        { id: "acc-support", title: "Support", icon: "life-buoy", view: "accounts-dash-support" },
        { id: "acc-profile", title: "Profile", icon: "user", view: "accounts-dash-profile" }
      ];

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: 1, // Mock count
        username: "Finance Officer",
        userRole: "Accounts Manager"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the accounts dashboard contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.accountsDashboard({
        currentTab: this.state.accountsDashboardTab || "dashboard",
        accountsPayments: this.state.accountsPayments || [],
        accountsInvoices: this.state.accountsInvoices || [],
        accountsRefunds: this.state.accountsRefunds || [],
        accountsExpenses: this.state.accountsExpenses || [],
        accountsSettlements: this.state.accountsSettlements || [],
        currentAccountsManager: {
          name: "Amit Sen",
          email: "amit.sen@learnova.com",
          accountNo: "9120100449382",
          ifsc: "UTIB0000084"
        }
      });

      window.Helpers.refreshIcons();
      return;
    }

    // 2se. If we are on any support portal dashboard pages
    if (this.state.activeView === "support-executive-dashboard" || this.state.activeView.startsWith("support-dash-")) {
      const menuItems = [
        { id: "se-dash", title: "Dashboard", icon: "layout-dashboard", view: "support-executive-dashboard" },
        { id: "se-queue", title: "Ticket Queue", icon: "life-buoy", view: "support-dash-queue" },
        { id: "se-assigned", title: "Assigned Tickets", icon: "user-check", view: "support-dash-assigned" },
        { id: "se-live", title: "Live Conversations", icon: "message-square", view: "support-dash-live" },
        { id: "se-kb", title: "Knowledge Base", icon: "book-open", view: "support-dash-kb" },
        { id: "se-faqs", title: "FAQs", icon: "help-circle", view: "support-dash-faqs" },
        { id: "se-esc", title: "Escalations", icon: "alert-triangle", view: "support-dash-escalations" },
        { id: "se-sla", title: "SLA Monitor", icon: "clock", view: "support-dash-sla" },
        { id: "se-history", title: "Resolution History", icon: "history", view: "support-dash-history" },
        { id: "se-reports", title: "Reports", icon: "pie-chart", view: "support-dash-reports" },
        { id: "se-notify", title: "Notifications", icon: "bell", view: "support-dash-notifications" },
        { id: "se-profile", title: "Profile", icon: "user", view: "support-dash-profile" }
      ];

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: 1, // Mock count
        username: "Help Officer",
        userRole: "Support Executive"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the support dashboard contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.supportExecutiveDashboard({
        currentTab: this.state.supportDashboardTab || "dashboard",
        supportTickets: this.state.ticketList || [],
        supportFAQs: this.state.supportFAQs || [],
        supportKB: this.state.supportKB || [],
        supportLiveChat: this.state.supportLiveChat || [],
        currentSupportExecutive: {
          name: "Vikram Sen",
          email: "vikram.sen@learnova.com"
        }
      });

      window.Helpers.refreshIcons();
      return;
    }

    // 2s. If we are on any student dashboard pages
    if (this.state.activeView === "student-dashboard" || this.state.activeView.startsWith("student-")) {
      const menuItems = [
        { id: "std-dash", title: "Dashboard", icon: "layout-dashboard", view: "student-dashboard" },
        { id: "std-prog", title: "Programs", icon: "book-open", view: "student-programs" },
        { id: "std-pay", title: "Payments", icon: "indian-rupee", view: "student-payments" },
        { id: "std-certs", title: "Certificates", icon: "award", view: "student-certificates" },
        { id: "std-att", title: "Attendance", icon: "calendar", view: "student-attendance" },
        { id: "std-profile", title: "Profile", icon: "user", view: "student-profile" },
        { id: "std-settings", title: "Settings", icon: "settings", view: "student-settings" }
      ];

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: this.state.studentNotifications.length,
        username: "Rohan Shinde",
        userRole: "Student (Level 2)"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the student dashboard tab contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.studentDashboard({
        currentTab: this.state.studentDashboardTab || "dashboard",
        studentCourses: this.state.studentCourses || [],
        studentAssignments: this.state.studentAssignments || [],
        studentCertificates: this.state.studentCertificates || [],
        studentPayments: this.state.studentPayments || [],
        studentTickets: this.state.studentTickets || [],
        studentDownloads: this.state.studentDownloads || [],
        studentNotifications: this.state.studentNotifications || [],
        currentStudent: {
          name: "Rohan Shinde",
          email: "rohan.shinde@learnova.com",
          mobile: "9876543202",
          batch: "weekday-evening",
          date: "2026-06-25",
          course: "Full Stack VR/AR Development with Unity"
        }
      });

      window.Helpers.refreshIcons();
      return;
    }

    // 2p. If we are on any channel partner dashboard pages
    if (this.state.activeView === "channel-partner-dashboard" || this.state.activeView.startsWith("partner-")) {
      const menuItems = [
        { id: "ptn-dash", title: "Dashboard", icon: "layout-dashboard", view: "channel-partner-dashboard" },
        { id: "ptn-leads", title: "My Leads", icon: "users", view: "partner-leads" },
        { id: "ptn-add-lead", title: "Add Lead", icon: "user-plus", view: "partner-add-lead" },
        { id: "ptn-commission", title: "Commission Report", icon: "credit-card", view: "partner-commission" },
        { id: "ptn-perf", title: "Performance", icon: "activity", view: "partner-performance" },
        { id: "ptn-docs", title: "Documents", icon: "folder", view: "partner-documents" },
        { id: "ptn-downloads", title: "Downloads", icon: "download", view: "partner-downloads" },
        { id: "ptn-support", title: "Support", icon: "life-buoy", view: "partner-support" },
        { id: "ptn-notify", title: "Notifications", icon: "bell", view: "partner-notifications" },
        { id: "ptn-profile", title: "Profile", icon: "user", view: "partner-profile" }
      ];

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: this.state.partnerNotifications.length,
        username: "Suresh Pillai",
        userRole: "Channel Partner"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the partner dashboard tab contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.channelPartnerDashboard({
        currentTab: this.state.partnerDashboardTab || "dashboard",
        partnerLeads: this.state.partnerLeads || [],
        partnerCommission: {
          bankName: "Axis Bank",
          accountNo: "9120100229384",
          payeeName: "Suresh Pillai"
        },
        partnerPerformance: {
          rate: "40%",
          top: "AR/VR Tech Stack"
        },
        partnerDocuments: [
          { name: "Brand Brochure Guidelines.pdf", fileType: "PDF" }
        ],
        partnerDownloads: this.state.partnerDownloads || [],
        partnerTickets: this.state.partnerTickets || [],
        partnerNotifications: this.state.partnerNotifications || [],
        currentPartner: {
          name: "Suresh Pillai",
          ownerName: "Suresh Pillai",
          email: "suresh@marketing.demo",
          mobile: "9876543266",
          region: "West Zone",
          code: "CP-2026-004"
        }
      });

      window.Helpers.refreshIcons();
      return;
    }

    // 2i. If we are on any investor dashboard pages
    if (this.state.activeView === "investor-dashboard" || this.state.activeView.startsWith("investor-dash-")) {
      const menuItems = [
        { id: "inv-dash", title: "Dashboard", icon: "layout-dashboard", view: "investor-dashboard" },
        { id: "inv-investments", title: "My Investments", icon: "trending-up", view: "investor-dash-investments" },
        { id: "inv-rev", title: "Revenue Sharing", icon: "indian-rupee", view: "investor-dash-revenue" },
        { id: "inv-with", title: "Withdrawals", icon: "credit-card", view: "investor-dash-withdrawals" },
        { id: "inv-reports", title: "Reports", icon: "file-text", view: "investor-dash-reports" },
        { id: "inv-docs", title: "Documents", icon: "folder", view: "investor-dash-documents" },
        { id: "inv-notify", title: "Notifications", icon: "bell", view: "investor-dash-notifications" },
        { id: "inv-support", title: "Support", icon: "life-buoy", view: "investor-dash-support" },
        { id: "inv-profile", title: "Profile", icon: "user", view: "investor-dash-profile" }
      ];

      const sidebarHtml = window.Components.sidebar({
        menuItems,
        collapsed: this.state.sidebarCollapsed,
        activeView: this.state.activeView
      });

      const headerHtml = window.Components.header({
        notificationsCount: this.state.investorDashboardNotifications.length,
        username: "Subbu Swamy",
        userRole: "Investor"
      });

      const footerHtml = window.Components.footer();

      // Compile into dashboardShell container
      document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
        sidebarHtml,
        headerHtml,
        contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
        footerHtml
      });

      // Mount the investor dashboard tab contents
      document.getElementById("sandbox-preview-root").innerHTML = window.Pages.investorDashboard({
        currentTab: this.state.investorDashboardTab || "dashboard",
        investorInvestments: this.state.investorDashboardInvestments || [],
        investorWithdrawals: this.state.investorDashboardWithdrawals || [],
        investorReports: this.state.investorDashboardReports || [],
        investorDocuments: this.state.investorDashboardDocuments || [],
        investorTickets: this.state.investorDashboardTickets || [],
        investorNotifications: this.state.investorDashboardNotifications || [],
        currentInvestor: {
          name: "Subbu Swamy",
          ownerName: "Subbu Swamy",
          email: "subbu.swamy@capital.demo",
          mobile: "9876543277",
          investorType: "Strategic Bondholder",
          code: "INV-2026-009"
        }
      });

      window.Helpers.refreshIcons();
      return;
    }

    // 3. If we are on a role-specific dashboard placeholder route
    if (this.state.activeView.endsWith("-dashboard")) {
      const roleId = this.state.activeView.replace("-dashboard", "");
      const navbarHtml = `
        <nav class="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between select-none">
          <a href="javascript:UI.navigateTo('landing')" class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
              <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
            </div>
            <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Learnova</span>
          </a>
          <div class="flex items-center gap-3">
            <button onclick="UI.toggleThemeDirect()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              <span class="dark:hidden">${window.Helpers.icon("moon", "w-4.5 h-4.5")}</span>
              <span class="hidden dark:inline">${window.Helpers.icon("sun", "w-4.5 h-4.5")}</span>
            </button>
            ${window.Components.button({ variant: "outline", size: "sm", label: "Logout", onclick: "UI.logout()" })}
          </div>
        </nav>
      `;
      const contentHtml = window.Pages.dashboardStub(roleId, this.state.currentUser || {});
      const footerHtml = `
        <footer class="py-6 px-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 text-center text-xs text-slate-400">
          <div>&copy; 2026 Learnova Franchise Hub. Secure Session.</div>
        </footer>
      `;
      document.getElementById("app-root").innerHTML = window.Layouts.publicShell({
        navbarHtml,
        contentHtml,
        footerHtml
      });
      window.Helpers.refreshIcons();
      return;
    }

    const unreadCount = this.state.notifications.filter(n => !n.read).length;
    
    // Generate inner components HTML based on active logged-in user context
    let menuItems = [];
    let userName = "Learnova Admin";
    let roleName = "System Administrator";
    let isStudent = false;

    if (this.state.currentUser) {
      userName = this.state.currentUser.name;
      roleName = this.state.currentUser.role;
      const roleLower = roleName.toLowerCase();
      
      if (roleLower.includes("student")) {
        isStudent = true;
        menuItems = [
          { id: "std-dash", title: "Dashboard", icon: "layout-dashboard", view: "student-dashboard" },
          { id: "std-prog", title: "Programs", icon: "book-open", view: "student-programs" },
          { id: "std-pay", title: "Payments", icon: "indian-rupee", view: "student-payments" },
          { id: "std-certs", title: "Certificates", icon: "award", view: "student-certificates" },
          { id: "std-att", title: "Attendance", icon: "calendar", view: "student-attendance" },
          { id: "std-profile", title: "Profile", icon: "user", view: "student-profile" },
          { id: "std-settings", title: "Settings", icon: "settings", view: "student-settings" }
        ];
      } else if (roleLower.includes("franchise")) {
        menuItems = [
          { id: "fra-dash", title: "Dashboard", icon: "layout-dashboard", view: "franchise-dashboard" },
          { id: "fra-students", title: "Students", icon: "graduation-cap", view: "franchise-dash-students" },
          { id: "fra-payments", title: "Payments", icon: "credit-card", view: "franchise-dash-payments" },
          { id: "fra-leads", title: "Leads", icon: "users", view: "franchise-dash-leads" },
          { id: "fra-agreements", title: "Agreements", icon: "file-text", view: "franchise-dash-agreements" },
          { id: "fra-support", title: "Support", icon: "life-buoy", view: "franchise-dash-support" },
          { id: "fra-notifications", title: "Notifications", icon: "bell", view: "franchise-dash-notifications" },
          { id: "fra-profile", title: "Profile", icon: "user", view: "franchise-dash-profile" }
        ];
      } else if (roleLower.includes("partner") || roleLower.includes("channel")) {
        menuItems = [
          { id: "ptn-dash", title: "Dashboard", icon: "layout-dashboard", view: "channel-partner-dashboard" },
          { id: "ptn-leads", title: "My Leads", icon: "users", view: "partner-leads" },
          { id: "ptn-add-lead", title: "Add Lead", icon: "user-plus", view: "partner-add-lead" },
          { id: "ptn-commission", title: "Commission Report", icon: "credit-card", view: "partner-commission" },
          { id: "ptn-perf", title: "Performance", icon: "activity", view: "partner-performance" },
          { id: "ptn-docs", title: "Documents", icon: "folder", view: "partner-documents" },
          { id: "ptn-downloads", title: "Downloads", icon: "download", view: "partner-downloads" },
          { id: "ptn-support", title: "Support", icon: "life-buoy", view: "partner-support" },
          { id: "ptn-notify", title: "Notifications", icon: "bell", view: "partner-notifications" },
          { id: "ptn-profile", title: "Profile", icon: "user", view: "partner-profile" }
        ];
      } else if (roleLower.includes("investor")) {
        menuItems = [
          { id: "inv-dash", title: "Dashboard", icon: "layout-dashboard", view: "investor-dashboard" },
          { id: "inv-setup", title: "Setup Status", icon: "git-branch", view: "investor-dash-setup" },
          { id: "inv-allocations", title: "Allocations", icon: "trending-up", view: "investor-dash-allocations" },
          { id: "inv-returns", title: "Returns Share", icon: "indian-rupee", view: "investor-dash-returns" },
          { id: "inv-docs", title: "Documents", icon: "folder", view: "investor-dash-documents" },
          { id: "inv-support", title: "Support Desk", icon: "life-buoy", view: "investor-dash-support" },
          { id: "inv-notify", title: "Notifications", icon: "bell", view: "investor-dash-notifications" },
          { id: "inv-profile", title: "Profile Info", icon: "user", view: "investor-dash-profile" }
        ];
      } else if (roleLower.includes("branch")) {
        menuItems = [
          { id: "brn-dash", title: "Dashboard", icon: "layout-dashboard", view: "branch-dashboard" },
          { id: "brn-staff", title: "Staff Directory", icon: "users", view: "branch-dash-staff" },
          { id: "brn-classes", title: "Class Schedules", icon: "calendar", view: "branch-dash-classes" },
          { id: "brn-payments", title: "Fee Ledger", icon: "indian-rupee", view: "branch-dash-payments" }
        ];
      } else if (roleLower.includes("staff")) {
        menuItems = [
          { id: "stf-dash", title: "Dashboard", icon: "layout-dashboard", view: "staff-dashboard" },
          { id: "stf-students", title: "Student Roster", icon: "graduation-cap", view: "staff-dash-students" },
          { id: "stf-attendance", title: "Attendance Sheet", icon: "check-square", view: "staff-dash-attendance" },
          { id: "stf-records", title: "Class Logs", icon: "file-text", view: "staff-dash-records" }
        ];
      } else if (roleLower.includes("parent")) {
        menuItems = [
          { id: "prn-dash", title: "Dashboard", icon: "layout-dashboard", view: "parent-dashboard" },
          { id: "prn-students", title: "My Children", icon: "users", view: "parent-dash-students" },
          { id: "prn-payments", title: "Fee Invoices", icon: "credit-card", view: "parent-dash-payments" },
          { id: "prn-reports", title: "Academic Reports", icon: "award", view: "parent-dash-reports" }
        ];
      } else {
        menuItems = this.getAdminMenuItems();
      }
    } else {
      menuItems = this.getAdminMenuItems();
    }

    const sidebarHtml = window.Components.sidebar({
      menuItems,
      collapsed: this.state.sidebarCollapsed,
      activeView: this.state.activeView
    });

    const headerHtml = window.Components.header({
      notificationsCount: isStudent ? (this.state.studentNotifications || []).length : unreadCount,
      username: userName,
      userRole: roleName
    });

    const footerHtml = window.Components.footer();

    // Compile into root container
    document.getElementById("app-root").innerHTML = window.Layouts.dashboardShell({
      sidebarHtml,
      headerHtml,
      contentHtml: `<div id="sandbox-preview-root" class="flex flex-col gap-6"></div>`,
      footerHtml
    });

    // Render realistic placeholder/tab screens for missing routes if empty
    const sandboxRoot = document.getElementById("sandbox-preview-root");
    if (sandboxRoot && sandboxRoot.innerHTML === "") {
      if (isStudent) {
        sandboxRoot.innerHTML = window.Pages.studentDashboard({
          currentTab: this.state.studentDashboardTab || "dashboard",
          studentCourses: this.state.studentCourses || [],
          studentAssignments: this.state.studentAssignments || [],
          studentCertificates: this.state.studentCertificates || [],
          studentPayments: this.state.studentPayments || [],
          studentTickets: this.state.studentTickets || [],
          studentDownloads: this.state.studentDownloads || [],
          studentNotifications: this.state.studentNotifications || [],
          currentStudent: {
            name: userName,
            email: this.state.currentUser.email,
            mobile: "9876543202",
            batch: "weekday-evening",
            date: "2026-06-25",
            course: "Full Stack VR/AR Development with Unity"
          }
        });
      } else {
        sandboxRoot.innerHTML = this.renderRealisticPlaceholderView(this.state.activeView);
      }
    }

    window.Helpers.refreshIcons();
  },

  renderAppShell: function() {
    this._renderAppShellInternal();
    this.bindLayoutEvents();
  },

  renderRealisticPlaceholderView: function(viewId) {
    const capitalized = viewId.charAt(0).toUpperCase() + viewId.slice(1);
    
    if (viewId === "courses") {
      return `
        <div class="flex flex-col gap-6 text-left animate-fadeIn">
          <div>
            <h1 class="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Academic Courses Workspace</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Manage corporate syllabus plans, trainer assignments, and course registries.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            ${window.Components.kpiCard({ title: "Syllabus Modules", value: "14 Active", growth: "SaaS curriculum", icon: "book-open", positive: true })}
            ${window.Components.kpiCard({ title: "Enrolled Cohorts", value: "3,892 Students", growth: "Active enrollment", icon: "users", positive: true })}
            ${window.Components.kpiCard({ title: "Certified Learners", value: "1,032 Graduated", growth: "Certification rate", icon: "award", positive: true })}
          </div>
          ${window.Components.card({
            title: "Available Course Curriculum List",
            body: `
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left text-slate-650 dark:text-slate-350">
                  <thead>
                    <tr class="border-b border-slate-100 dark:border-slate-850 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                      <th class="py-2.5 px-3">Course Code</th>
                      <th class="py-2.5 px-3">Title</th>
                      <th class="py-2.5 px-3">Assigned Trainer</th>
                      <th class="py-2.5 px-3">Level</th>
                      <th class="py-2.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="border-b border-slate-100 dark:border-slate-850/50 hover:bg-slate-50/50 font-semibold">
                      <td class="py-3 px-3 font-mono">CRS-VR-01</td>
                      <td class="py-3 px-3">VR Development & SDK basics</td>
                      <td class="py-3 px-3">Anil Mehta</td>
                      <td class="py-3 px-3">Intermediate</td>
                      <td class="py-3 px-3 text-right">${window.Components.button({ variant: "outline", size: "xs", label: "View Details", onclick: "UI.showToast('Loading syllabus info...', 'info')" })}</td>
                    </tr>
                    <tr class="border-b border-slate-100 dark:border-slate-850/50 hover:bg-slate-50/50 font-semibold">
                      <td class="py-3 px-3 font-mono">CRS-AR-02</td>
                      <td class="py-3 px-3">AR Unity SDK Integration</td>
                      <td class="py-3 px-3">Anil Mehta</td>
                      <td class="py-3 px-3">Advanced</td>
                      <td class="py-3 px-3 text-right">${window.Components.button({ variant: "outline", size: "xs", label: "View Details", onclick: "UI.showToast('Loading syllabus info...', 'info')" })}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            `
          })}
        </div>
      `;
    }

    if (viewId === "agreements") {
      return `
        <div class="flex flex-col gap-6 text-left animate-fadeIn">
          <div>
            <h1 class="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Franchise Agreements Ledger</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Review active legal deeds, center compliance agreements, and renewal terms.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            ${window.Components.kpiCard({ title: "Active Deeds", value: "34 Centers", growth: "Enforced compliance", icon: "file-text", positive: true })}
            ${window.Components.kpiCard({ title: "Pending Renewal", value: "4 Agreements", growth: "30-day window", icon: "clock", positive: false })}
            ${window.Components.kpiCard({ title: "Escalated Audits", value: "0 Breaches", growth: "Zero liability", icon: "check-circle", positive: true })}
          </div>
          ${window.Components.card({
            title: "Active Legal Agreements Index",
            body: `
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left text-slate-650 dark:text-slate-350">
                  <thead>
                    <tr class="border-b border-slate-100 dark:border-slate-850 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                      <th class="py-2.5 px-3">Agreement ID</th>
                      <th class="py-2.5 px-3">Center Location</th>
                      <th class="py-2.5 px-3">Execution Date</th>
                      <th class="py-2.5 px-3">Status</th>
                      <th class="py-2.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="border-b border-slate-100 dark:border-slate-850/50 hover:bg-slate-50/50 font-semibold">
                      <td class="py-3 px-3 font-mono">AGR-2026-CHN</td>
                      <td class="py-3 px-3">Chennai South Center</td>
                      <td class="py-3 px-3">2026-01-10</td>
                      <td class="py-3 px-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500">Active</span></td>
                      <td class="py-3 px-3 text-right">${window.Components.button({ variant: "outline", size: "xs", label: "Download PDF", onclick: "UI.showToast('Deed download simulated.', 'success')" })}</td>
                    </tr>
                    <tr class="border-b border-slate-100 dark:border-slate-850/50 hover:bg-slate-50/50 font-semibold">
                      <td class="py-3 px-3 font-mono">AGR-2026-BLR</td>
                      <td class="py-3 px-3">Bangalore Indiranagar</td>
                      <td class="py-3 px-3">2026-03-15</td>
                      <td class="py-3 px-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500">Active</span></td>
                      <td class="py-3 px-3 text-right">${window.Components.button({ variant: "outline", size: "xs", label: "Download PDF", onclick: "UI.showToast('Deed download simulated.', 'success')" })}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            `
          })}
        </div>
      `;
    }

    return `
      <div class="flex flex-col gap-6 text-left animate-fadeIn">
        <div>
          <h1 class="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">${capitalized} Console</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Manage ${viewId} operations and review systemic metrics.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          ${window.Components.kpiCard({ title: `Total ${capitalized}`, value: "18 Records", growth: "CRM logs", icon: "activity", positive: true })}
          ${window.Components.kpiCard({ title: `Pending Audit`, value: "0 Requests", growth: "Compliance cleared", icon: "check-circle", positive: true })}
          ${window.Components.kpiCard({ title: `Last Synced`, value: "Just Now", growth: "Realtime REST sync", icon: "clock", positive: true })}
        </div>
        ${window.Components.card({
          title: `${capitalized} Roster Database`,
          body: `
            <div class="p-6 text-center text-slate-400 font-semibold text-xs">
              Mock record logs synced successfully with EspoCRM tables. No pending conflicts.
            </div>
          `
        })}
      </div>
    `;
  },

  // 3. Bind Layout UI Click listeners
  bindLayoutEvents: function() {
    // Desktop Sidebar Toggle Collapse
    const deskToggle = document.getElementById("desktop-sidebar-toggle");
    if (deskToggle && !deskToggle._hasClickListener) {
      deskToggle.addEventListener("click", () => {
        this.state.sidebarCollapsed = !this.state.sidebarCollapsed;
        this.renderAppShell();
        this.navigateTo(this.state.activeView);
        
        // Rotate Chevron Icon
        const icon = deskToggle.querySelector("svg");
        if (icon) {
          if (this.state.sidebarCollapsed) icon.classList.add("rotate-180");
          else icon.classList.remove("rotate-180");
        }
      });
      deskToggle._hasClickListener = true;
    }

    // Mobile Hamburger Toggle Drawer Menu
    const mobToggle = document.getElementById("mobile-hamburger-btn");
    if (mobToggle && !mobToggle._hasClickListener) {
      mobToggle.addEventListener("click", () => this.toggleMobileSidebar(true));
      mobToggle._hasClickListener = true;
    }
    
    // Close Mobile Sidebar Button
    const mobClose = document.getElementById("mobile-sidebar-close-btn");
    if (mobClose && !mobClose._hasClickListener) {
      mobClose.addEventListener("click", () => this.toggleMobileSidebar(false));
      mobClose._hasClickListener = true;
    }

    // Theme Mode Toggle button
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn && !themeBtn._hasClickListener) {
      themeBtn.addEventListener("click", () => {
        this.toggleThemeDirect();
      });
      themeBtn._hasClickListener = true;
    }

    // Toggle Dropdown panels
    const bellBtn = document.getElementById("notification-bell-btn");
    if (bellBtn && !bellBtn._hasClickListener) {
      bellBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.toggleNotificationDropdown();
      });
      bellBtn._hasClickListener = true;
    }

    const profileBtn = document.getElementById("user-profile-badge");
    if (profileBtn && !profileBtn._hasClickListener) {
      profileBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.toggleProfileDropdown();
      });
      profileBtn._hasClickListener = true;
    }

    // Click outside dropdowns dismissal
    if (!window.UI._hasDocumentClickListener) {
      document.addEventListener("click", (e) => {
        const bellBtn = document.getElementById("notification-bell-btn");
        const profileBtn = document.getElementById("user-profile-badge");
        const notiMenu = document.getElementById("notification-dropdown-menu");
        const profMenu = document.getElementById("profile-dropdown-menu");

        if (
          (notiMenu && !notiMenu.contains(e.target) && bellBtn && !bellBtn.contains(e.target)) ||
          (profMenu && !profMenu.contains(e.target) && profileBtn && !profileBtn.contains(e.target))
        ) {
          this.closeAllDropdowns();
        }
      });
      window.UI._hasDocumentClickListener = true;
    }
  },

  // 4. Navigation Coordinator (Renders Sandbox component catalog)
  navigateTo: function(viewId) {
    console.log(`[Learnova Hub] Navigating to: ${viewId}`);

    // Auth Guard: Prevent access to protected dashboard pages if not logged in
    const publicViews = ["landing", "about", "courses", "franchise", "contact", "login-portal", "student-registration", "student-status", "franchise-application", "franchise-status", "channel-partner-registration", "channel-partner-status", "investor-registration", "investor-status", "sandbox"];
    if (!publicViews.includes(viewId) && !this.state.currentUser) {
      console.warn("[Auth Guard] Unauthenticated access blocked. Redirecting to login.");
      this.showToast("Authentication required. Please select your portal.", "error");
      viewId = "login-portal";
    }

    // RBAC Security Route Guard
    if (this.state.currentUser) {
      const userRole = this.state.currentUser.role.toLowerCase();
      let roleKey = "";
      if (userRole.includes("admin")) roleKey = "admin";
      else if (userRole.includes("franchise")) roleKey = "franchise";
      else if (userRole.includes("student")) roleKey = "student";
      else if (userRole.includes("partner") || userRole.includes("channel")) roleKey = "partner";
      else if (userRole.includes("investor")) roleKey = "investor";

      const allowedViews = this.state.rolePermissions[roleKey] || [];
      if (!publicViews.includes(viewId) && !allowedViews.includes(viewId) && !viewId.startsWith("student-") && !viewId.startsWith("partner-") && !viewId.startsWith("investor-dash-") && !viewId.startsWith("franchise-dash-")) {
        console.warn(`[RBAC Guard] Access Denied: User role ${this.state.currentUser.role} is not permitted to access ${viewId}`);
        this.showToast("Access Denied (403): Insufficient permissions to view this module.", "error");
        return;
      }
    }

    this.state.activeView = viewId;
    this.toggleMobileSidebar(false);

    // Student tab setting mapping
    if (viewId === "student-dashboard") {
      this.state.studentDashboardTab = "dashboard";
    } else if (viewId.startsWith("student-")) {
      this.state.studentDashboardTab = viewId.replace("student-", "");
    }

    // Partner tab setting mapping
    if (viewId === "channel-partner-dashboard") {
      this.state.partnerDashboardTab = "dashboard";
    } else if (viewId.startsWith("partner-")) {
      this.state.partnerDashboardTab = viewId.replace("partner-", "");
    }

    // Investor tab setting mapping
    if (viewId === "investor-dashboard") {
      this.state.investorDashboardTab = "dashboard";
    } else if (viewId.startsWith("investor-dash-")) {
      this.state.investorDashboardTab = viewId.replace("investor-dash-", "");
    }

    // Franchise tab setting mapping
    if (viewId === "franchise-dashboard") {
      this.state.franchiseDashboardTab = "dashboard";
    } else if (viewId.startsWith("franchise-dash-")) {
      this.state.franchiseDashboardTab = viewId.replace("franchise-dash-", "");
    }

    // Trainer tab setting mapping
    if (viewId === "trainer-dashboard") {
      this.state.trainerDashboardTab = "dashboard";
    } else if (viewId.startsWith("trainer-dash-")) {
      this.state.trainerDashboardTab = viewId.replace("trainer-dash-", "");
    }

    // Accounts tab setting mapping
    if (viewId === "accounts-dashboard") {
      this.state.accountsDashboardTab = "dashboard";
    } else if (viewId.startsWith("accounts-dash-")) {
      this.state.accountsDashboardTab = viewId.replace("accounts-dash-", "");
    }

    // Support tab setting mapping
    if (viewId === "support-executive-dashboard") {
      this.state.supportDashboardTab = "dashboard";
    } else if (viewId.startsWith("support-dash-")) {
      this.state.supportDashboardTab = viewId.replace("support-dash-", "");
    }

    // Reset sub-page states on navigation
    if (viewId === "student-registration") {
      this.state.studentRegStep = "form";
      this.state.studentRegData = null;
    } else if (viewId === "student-status") {
      this.state.studentStatusResult = null;
    } else if (viewId === "franchise-application") {
      this.state.franchiseRegStep = "form";
      this.state.franchiseRegData = null;
    } else if (viewId === "franchise-status") {
      this.state.franchiseStatusResult = null;
    } else if (viewId === "channel-partner-registration") {
      this.state.partnerRegStep = "form";
      this.state.partnerRegData = null;
    } else if (viewId === "channel-partner-status") {
      this.state.partnerStatusResult = null;
    } else if (viewId === "investor-registration") {
      this.state.investorRegStep = "form";
      this.state.investorRegData = null;
    } else if (viewId === "investor-status") {
      this.state.investorStatusResult = null;
    } else if (viewId === "admin-approval-engine") {
      this.state.approvalTab = "students";
      this.state.approvalSearchQuery = "";
      this.state.approvalStatusFilter = "";
      this.state.approvalSelectedIds = [];
      this.state.approvalDetailsId = null;
      this.state.approvalDetailsTab = "students";
    }

    // Render layout shell wrapper
    this.renderAppShell();
    this.bindLayoutEvents();

    // Renders Breadcrumbs
    this.renderBreadcrumbs(viewId);

    // Renders custom workspaces if inside dashboard layout
    if (viewId === "sandbox") {
      this.renderDesignSystemSandbox();
    } else if (!["landing", "login-portal", "student-registration", "student-status", "franchise-application", "franchise-status", "channel-partner-registration", "channel-partner-status", "investor-registration", "investor-status", "admin-approval-engine", "admin-dashboard", "franchise-partners", "investors-management", "channel-partners-management", "lead-management", "document-management", "payments", "revenue-sharing", "training", "support-tickets", "reports", "notifications-mgt", "users", "role-mgt"].includes(viewId) && !viewId.startsWith("student-") && !viewId.startsWith("partner-") && !viewId.startsWith("investor-dash-") && !viewId.startsWith("franchise-dash-") && !viewId.startsWith("trainer-dash-") && !viewId.startsWith("accounts-dash-") && !viewId.startsWith("support-dash-") && !viewId.endsWith("-dashboard")) {
      document.getElementById("view-content-container").innerHTML = `
        <div class="glass-card p-8 text-center flex flex-col items-center justify-center gap-3">
          <div class="text-blue-500">${window.Helpers.icon("code", "w-10 h-10")}</div>
          <h2 class="text-lg font-bold text-slate-800 dark:text-slate-100">Module View: ${viewId}</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 max-w-sm">This is a layout placeholder shell for the <b>${viewId}</b> module. Business logic, data grids, and CRUD forms will be implemented in the next module instructions.</p>
          ${window.Components.button({ variant: "outline", size: "sm", label: "Back to Design System Playground", onclick: "UI.navigateTo('sandbox')" })}
        </div>
      `;
    }
    window.Helpers.refreshIcons();
  },

  // 5. Render Breadcrumbs dynamically
  renderBreadcrumbs: function(viewId) {
    const breadcrumbsContainer = document.getElementById("breadcrumbs-container");
    if (!breadcrumbsContainer) return;

    let paths = [];
    if (this.state.currentUser) {
      paths.push({ label: "Dashboard", icon: "layout-dashboard", view: "dashboard" });
    } else {
      paths.push({ label: "Home", icon: "home", view: "landing" });
    }
    
    if (viewId.endsWith("-dashboard")) {
      breadcrumbsContainer.innerHTML = window.Components.breadcrumb(paths);
      return;
    }

    if (viewId === "sandbox") {
      paths.push({ label: "Design System Playbooks", icon: "book-open" });
    } else if (viewId.includes("-")) {
      const parts = viewId.split("-");
      let firstLabel = parts[0];
      let secondLabel = parts[1];
      if (parts.length > 2) {
        firstLabel = parts[0];
        secondLabel = parts[2];
      }
      
      const label1 = firstLabel.charAt(0).toUpperCase() + firstLabel.slice(1);
      const label2 = secondLabel.charAt(0).toUpperCase() + secondLabel.slice(1);
      
      paths.push({ label: label1, view: firstLabel });
      paths.push({ label: label2 });
    } else {
      const label = viewId.charAt(0).toUpperCase() + viewId.slice(1);
      paths.push({ label: label });
    }

    breadcrumbsContainer.innerHTML = window.Components.breadcrumb(paths);
  },

  // 6. Theme overlay application
  applyTheme: function(theme) {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark-mode");
      root.classList.add("dark"); // Tailwind dark selector
    } else {
      root.classList.remove("dark-mode");
      root.classList.remove("dark");
    }
  },

  // 7. Toggle mobile off-canvas drawer
  toggleMobileSidebar: function(open) {
    const sidebar = document.querySelector("aside.sidebar-container");
    const backdrop = document.getElementById("mobile-sidebar-backdrop");
    
    if (!sidebar || !backdrop) return;

    if (open) {
      sidebar.style.transform = "translateX(0)";
      backdrop.classList.remove("hidden");
      setTimeout(() => {
        backdrop.classList.remove("opacity-0");
        backdrop.classList.add("opacity-100");
      }, 10);
    } else {
      sidebar.style.transform = "";
      backdrop.classList.remove("opacity-100");
      backdrop.classList.add("opacity-0");
      setTimeout(() => {
        backdrop.classList.add("hidden");
      }, 300);
    }
  },

  // 8. Toggles submenus inside Sidebar nav
  toggleSidebarSubmenu: function(e, id) {
    e.preventDefault();
    const submenu = document.getElementById(`submenu-${id}`);
    const chevron = e.currentTarget.querySelector("svg:last-child");
    
    if (!submenu) return;

    if (submenu.classList.contains("hidden")) {
      submenu.classList.remove("hidden");
      submenu.classList.add("flex");
      if (chevron) chevron.classList.remove("rotate-180");
    } else {
      submenu.classList.remove("flex");
      submenu.classList.add("hidden");
      if (chevron) chevron.classList.add("rotate-180");
    }
  },

  // 9. Dropdown toggles
  toggleNotificationDropdown: function() {
    const portal = document.getElementById("global-overlay-portal");
    if (!portal) return;

    const existingNoti = document.getElementById("notification-dropdown-menu");
    const existingProf = document.getElementById("profile-dropdown-menu");
    if (existingProf) existingProf.remove();

    if (existingNoti) {
      existingNoti.remove();
      return;
    }

    const menu = document.createElement("div");
    menu.id = "notification-dropdown-menu";
    menu.className = "absolute mt-2 notification-dropdown-panel rounded-xl dropdown-animate pointer-events-auto";
    
    const isStudentLower = this.state.currentUser && this.state.currentUser.role.toLowerCase().includes("student");
    const notifications = isStudentLower ? (this.state.studentNotifications || []) : (this.state.notifications || []);
    menu.innerHTML = window.Components.notificationDropdown(notifications);
    portal.appendChild(menu);

    const trigger = document.getElementById("notification-bell-btn");
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      menu.style.position = "fixed";
      menu.style.top = `${rect.bottom + 8}px`;
      menu.style.left = "auto";
      menu.style.right = `${window.innerWidth - rect.right}px`;
    }

    window.Helpers.refreshIcons();
  },

  toggleProfileDropdown: function() {
    const portal = document.getElementById("global-overlay-portal");
    if (!portal) return;

    const existingNoti = document.getElementById("notification-dropdown-menu");
    const existingProf = document.getElementById("profile-dropdown-menu");
    if (existingNoti) existingNoti.remove();

    if (existingProf) {
      existingProf.remove();
      return;
    }

    const menu = document.createElement("div");
    menu.id = "profile-dropdown-menu";
    menu.className = "absolute mt-2 profile-dropdown-panel rounded-xl dropdown-animate pointer-events-auto";
    menu.innerHTML = window.Components.profileDropdown();
    portal.appendChild(menu);

    const trigger = document.getElementById("user-profile-badge");
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      menu.style.position = "fixed";
      menu.style.top = `${rect.bottom + 8}px`;
      menu.style.left = "auto";
      menu.style.right = `${window.innerWidth - rect.right}px`;
    }

    window.Helpers.refreshIcons();
  },

  closeAllDropdowns: function() {
    const noti = document.getElementById("notification-dropdown-menu");
    const prof = document.getElementById("profile-dropdown-menu");
    if (noti) noti.remove();
    if (prof) prof.remove();
  },

  clearUnreadNotifications: function() {
    this.state.notifications.forEach(n => n.read = true);
    this.showToast("All system log alerts marked as read.", "success");
    this.renderAppShell();
    this.bindLayoutEvents();
  },

  // 10. Toasts & Confirmation Box triggers
  showToast: function(message, type) {
    window.Components.toast(message, type);
  },

  confirm: function(title, desc, callback) {
    window.Components.confirmDialog({
      title,
      desc,
      onConfirm: callback
    });
  },

  // 11. Modal controllers
  showModal: function(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove("hidden");
    m.classList.add("flex");
    setTimeout(() => {
      m.classList.remove("opacity-0");
      m.querySelector("div").classList.remove("scale-95");
    }, 10);
  },

  closeModal: function(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add("opacity-0");
    m.querySelector("div").classList.add("scale-95");
    setTimeout(() => {
      m.classList.remove("flex");
      m.classList.add("hidden");
    }, 300);
  },

  // 12. Drawer controllers
  showDrawer: function(id) {
    const d = document.getElementById(id);
    if (!d) return;
    d.classList.remove("hidden");
    setTimeout(() => {
      d.classList.remove("opacity-0");
      d.querySelector("div").classList.remove("translate-x-full", "-translate-x-full");
    }, 10);
  },

  closeDrawer: function(id) {
    const d = document.getElementById(id);
    if (!d) return;
    d.classList.add("opacity-0");
    d.querySelector("div").classList.add("translate-x-full");
    setTimeout(() => {
      d.classList.add("hidden");
    }, 300);
  },

  toggleAccordion: function(e, id) {
    const content = document.getElementById(`content-${id}`);
    const chevron = e.currentTarget.querySelector("svg:last-child");
    
    if (!content) return;

    if (content.classList.contains("hidden")) {
      content.classList.remove("hidden");
      if (chevron) chevron.classList.remove("rotate-180");
    } else {
      content.classList.add("hidden");
      if (chevron) chevron.classList.add("rotate-180");
    }
  },

  // 13. File Select Callback Mock
  handleFileSelect: function(e) {
    const file = e.target.files[0];
    if (!file) return;
    this.showToast(`Simulated connection: uploading ${file.name}...`, "info");
    
    window.API.uploadDocument(file).then(res => {
      this.showToast(`Upload complete: document URL saved to EspoCRM payload.`, "success");
    });
  },

  // 14. Render Design System Components Catalog Sandbox
  renderDesignSystemSandbox: function() {
    const container = document.getElementById("view-content-container");
    
    // KPI metrics cards preview row
    const kpiCardsHtml = this.state.dashboardData.kpiCards.slice(0, 4).map(kpi => {
      return window.Components.kpiCard({
        title: kpi.title,
        value: kpi.value,
        growth: kpi.growth,
        icon: kpi.icon,
        positive: kpi.positive
      });
    }).join("");

    // Accordion contents preview
    const accordionHtml = window.Components.accordion({
      items: [
        { title: "EspoCRM REST API v1 Connection Schema", content: "To map forms to the backend: POST requests should be made directly to <code>https://crm.learnova-stem.com/api/v1/Lead</code> containing JSON payloads matching WordPress field mappings." },
        { title: "WordPress Theme Integration Shortcodes", content: "Use the shortcode <code>[learnova_franchise_hub view=\"dashboard\"]</code> to embed this frontend view onto any custom WordPress dashboard pages." },
        { title: "Zonal Security & Access Control Criteria", content: "Endpoints require OAuth2 client authentication tokens passed inside the HTTP <code>Authorization: Bearer [token]</code> header." }
      ]
    });

    // Reusable Modal Component setup
    const demoModal = window.Components.modal({
      id: "demo-modal",
      title: "Interactive Modal Dialog Overlay",
      body: `
        <p>This is a reusable modal wrapper styled with high-end glassmorphic borders and a clean backdrop-filter blur overlay.</p>
        ${window.Components.textInput({ label: "Franchise Partner Name", id: "modal-input-name", placeholder: "e.g. Chennai Anna Nagar Branch", icon: "briefcase" })}
        ${window.Components.select({ label: "Territory Zonal Status", id: "modal-input-status", options: [{value: "active", label: "Active"}, {value: "pending", label: "Pending Verification"}] })}
      `,
      footer: `
        ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "UI.closeModal('demo-modal')" })}
        ${window.Components.button({ variant: "primary", size: "sm", label: "Save in CRM", onclick: "UI.showToast('Simulated CRM Database save success.', 'success'); UI.closeModal('demo-modal')" })}
      `
    });

    // Reusable Slide-over Drawer Component setup
    const demoDrawer = window.Components.drawer({
      id: "demo-drawer",
      title: "Manage Franchise Zonal Entity",
      body: `
        <div class="flex flex-col gap-4">
          <p class="text-xs text-slate-500 dark:text-slate-400">Sliders are used to update detailed metadata parameters without taking the user out of the grid context.</p>
          ${window.Components.textInput({ label: "Corporate Owner Full Name", id: "dr-input-owner", placeholder: "e.g. Subramanian K.", icon: "user" })}
          ${window.Components.textInput({ label: "Contact Phone Number", id: "dr-input-phone", placeholder: "+91 98765 43210", icon: "phone" })}
          ${window.Components.textInput({ label: "Registered Email", id: "dr-input-email", placeholder: "chennai@learnova.demo", icon: "mail" })}
        </div>
      `,
      footer: `
        ${window.Components.button({ variant: "outline", size: "sm", label: "Discard Changes", onclick: "UI.closeDrawer('demo-drawer')" })}
        ${window.Components.button({ variant: "secondary", size: "sm", label: "Update and Sync", onclick: "UI.showToast('CRM sync triggers successfully.', 'success'); UI.closeDrawer('demo-drawer')" })}
      `
    });

    // Reusable Table mock data setup
    const mockCols = [
      { key: "invoiceNum", label: "Invoice Code", sortable: true },
      { key: "franchisee", label: "Franchise Academy" },
      { key: "amount", label: "Due Value" },
      { key: "date", label: "Billing Date" },
      { key: "status", label: "Payment Status" }
    ];
    const mockRows = [
      { id: "p-1", invoiceNum: "INV-2026-001", franchisee: "Learnova Chennai South (K.R. Puram)", amount: "₹4,50,000", date: "2026-06-01", status: "Paid" },
      { id: "p-2", invoiceNum: "INV-2026-002", franchisee: "Coimbatore Peelamedu Branch", amount: "₹42,000", date: "2026-06-05", status: "Paid" },
      { id: "p-3", invoiceNum: "INV-2026-003", franchisee: "Bangalore Indiranagar Branch", amount: "₹42,000", date: "2026-06-10", status: "Pending" }
    ];
    const mockActions = [
      { label: "View Invoice Details", icon: "eye", onclick: "UI.showToast('Viewing invoice detail frame...', 'info')" },
      { label: "Download MFA PDF Record", icon: "download", onclick: "UI.showToast('MFA download simulated.', 'success')" }
    ];

    const demoTableHtml = window.Components.table({
      columns: mockCols,
      rows: mockRows,
      actions: mockActions,
      currentPage: 1,
      totalPages: 1,
      totalItems: 3,
      onPageChange: "UI.handleDemoPageChange"
    });

    // Compile into dashboard preview root
    container.innerHTML = `
      <!-- 1. KPI cards block -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${kpiCardsHtml}
      </div>

      <!-- 2. Reusable Layout Widgets Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Tab 1: Interactive Overlays Sandbox -->
        ${window.Components.card({
          title: "Overlays & Dynamic Interaction triggers",
          body: `
            <div class="flex flex-col gap-4">
              <p class="text-xs text-slate-500 dark:text-slate-400">Trigger dialog confirmations, slide drawers, floating toasts, loading skeleton states, and modal windows.</p>
              <div class="flex flex-wrap gap-2.5">
                ${window.Components.button({ variant: "primary", size: "sm", label: "Open Modal Dialog", onclick: "UI.showModal('demo-modal')" })}
                ${window.Components.button({ variant: "secondary", size: "sm", label: "Open Slide Drawer", onclick: "UI.showDrawer('demo-drawer')" })}
                ${window.Components.button({ variant: "danger", size: "sm", label: "Trigger Confirm Dialog", onclick: "UI.confirm('Delete Franchise Zone', 'Are you sure you want to delete Madurai center database? This action syncs immediately with EspoCRM.', () => UI.showToast('Zone deleted from CRM.', 'error'))" })}
                ${window.Components.button({ variant: "outline", size: "sm", label: "Success Toast", onclick: "UI.showToast('Notification sync verified!', 'success')" })}
                ${window.Components.button({ variant: "outline", size: "sm", label: "Warning Toast", onclick: "UI.showToast('EspoCRM REST sync delayed.', 'warning')" })}
              </div>
            </div>
          `
        })}

        <!-- Tab 2: Theme Forms Sandbox -->
        ${window.Components.card({
          title: "Reusable form controls (Design System)",
          body: `
            <div class="flex flex-col gap-4">
              ${window.Components.textInput({ label: "Text Input field", id: "demo-txt", placeholder: "Enter lead source name...", icon: "globe" })}
              ${window.Components.select({ label: "Dropdown Selector Option", id: "demo-sel", options: [{value: "opt1", label: "WordPress Frontend"}, {value: "opt2", label: "EspoCRM REST API Sync"}] })}
              <div class="flex flex-col gap-2 mt-1">
                <span class="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Switches & Selects</span>
                <div class="flex flex-wrap gap-4 mt-1">
                  ${window.Components.checkbox({ label: "Interactive Checkbox", id: "demo-chk", checked: true })}
                  ${window.Components.toggle({ label: "Premium Toggle Switch", id: "demo-tgl", checked: true })}
                </div>
              </div>
            </div>
          `
        })}

        <!-- Tab 3: Accordion and Document upload -->
        ${window.Components.card({
          title: "Accordion & File Upload component",
          body: `
            <div class="flex flex-col gap-4">
              ${accordionHtml}
              ${window.Components.fileUpload({ id: "demo-upload-file" })}
            </div>
          `
        })}
      </div>

      <!-- 3. Tables & Loading States Showcase -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Table container Card -->
        ${window.Components.card({
          title: "Reusable Data Table Component",
          headerActions: window.Components.button({ variant: "primary", size: "sm", label: "Export to CSV", icon: "download", onclick: "UI.showToast('Exporting data sheets...', 'info')" }),
          body: demoTableHtml
        })}

        <!-- Skeletons loader state Card -->
        ${window.Components.card({
          title: "Skeleton Loading & Empty/Error States Showcase",
          body: `
            <div class="flex flex-col gap-4">
              <span class="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Simulated loading skeletons shimmer</span>
              <div class="flex flex-col gap-3">
                ${window.Components.skeleton("text")}
                ${window.Components.skeleton("text")}
                <div class="grid grid-cols-2 gap-4">
                  ${window.Components.skeleton("card")}
                  ${window.Components.skeleton("card")}
                </div>
              </div>
            </div>
          `
        })}
      </div>

      <!-- 4. SVG Charts Showcase -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        ${window.Components.card({ body: window.Components.chartPlaceholder({ type: "line", title: "Royalty Collection Overviews (Line Chart)" }) })}
        ${window.Components.card({ body: window.Components.chartPlaceholder({ type: "bar", title: "Regional Student Admissions Metrics (Bar Chart)" }) })}
        ${window.Components.card({ body: window.Components.chartPlaceholder({ type: "area", title: "Enquiry pipeline progression value (Area Chart)" }) })}
        ${window.Components.card({ body: window.Components.chartPlaceholder({ type: "pie", title: "Zonal Center Distribution share (Pie Chart)" }) })}
      </div>

      <!-- Modals and Drawer Root placeholders -->
      ${demoModal}
      ${demoDrawer}
    `;

    // Make sure confirm modal wrapper is in the DOM
    if (!document.getElementById("confirm-modal-overlay")) {
      const confirmContainer = document.createElement("div");
      confirmContainer.id = "confirm-modal-overlay";
      document.body.appendChild(confirmContainer);
    }
  },

  handleDemoPageChange: function(pageNum) {
    this.showToast(`Loading page number ${pageNum} details from API cache...`, "info");
  },



  handleRoleLoginSubmit: function(e) {
    e.preventDefault();
    const email = document.getElementById("role-login-email").value.trim().toLowerCase();
    const password = document.getElementById("role-login-password").value.trim();

    // 1. Validations
    if (!email || !password) {
      this.showToast("Email address and password parameters are required.", "error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.showToast("Please enter a valid corporate email format.", "error");
      return;
    }

    // Role-Detection Logic from Email address
    let detectedRole = "";
    if (email.includes("admin")) detectedRole = "admin";
    else if (email.includes("franchise")) detectedRole = "franchise";
    else if (email.includes("branch")) detectedRole = "branch";
    else if (email.includes("staff")) detectedRole = "staff";
    else if (email.includes("student")) detectedRole = "student";
    else if (email.includes("parent")) detectedRole = "parent";
    else if (email.includes("investor")) detectedRole = "investor";
    else if (email.includes("channel")) detectedRole = "partner";
    else {
      detectedRole = "student";
    }

    // 2. Loading State
    const submitBtn = document.getElementById("role-login-submit-btn");
    const spinner = document.getElementById("role-form-loader-spinner");
    const emailInput = document.getElementById("role-login-email");
    const passInput = document.getElementById("role-login-password");
    
    submitBtn.disabled = true;
    emailInput.disabled = true;
    passInput.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    // 3. API Call Selector
    let loginPromise;
    if (detectedRole === "admin") loginPromise = window.API.loginAdmin(email, password);
    else if (detectedRole === "franchise") loginPromise = window.API.loginFranchise(email, password);
    else if (detectedRole === "student") loginPromise = window.API.loginStudent(email, password);
    else if (detectedRole === "partner") loginPromise = window.API.loginPartner(email, password);
    else if (detectedRole === "investor") loginPromise = window.API.loginInvestor(email, password);
    else if (detectedRole === "branch") loginPromise = window.API.loginBranch(email, password);
    else if (detectedRole === "staff") loginPromise = window.API.loginStaff(email, password);
    else if (detectedRole === "parent") loginPromise = window.API.loginParent(email, password);
    else loginPromise = Promise.reject({ message: "Unknown role mapping" });

    loginPromise.then(res => {
      submitBtn.disabled = false;
      emailInput.disabled = false;
      passInput.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.state.currentUser = res.user;
        this.showToast(`Authenticated successfully as ${res.user.name}!`, "success");
        
        // Reset active login role selection state
        this.state.activeLoginRole = null;
        
        // Redirect dynamically to the correct dashboard via central router
        window.location.hash = "#/dashboard";
      } else {
        this.showToast(res.message || "Failed to authenticate partner session.", "error");
      }
    }).catch(err => {
      submitBtn.disabled = false;
      emailInput.disabled = false;
      passInput.disabled = false;
      if (spinner) spinner.classList.add("hidden");
      this.showToast(err.message || "EspoCRM server pipeline communication failed.", "error");
    });
  },

  handleContactSubmit: function(e) {
    e.preventDefault();
    const name = document.getElementById("lead-name").value;
    const email = document.getElementById("lead-email").value;
    const phone = document.getElementById("lead-phone").value;
    const program = document.getElementById("lead-program").value;
    const message = document.getElementById("lead-message").value;

    const submitBtn = document.getElementById("lead-submit-btn");
    const spinner = document.getElementById("form-loader-spinner");
    
    submitBtn.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    window.API.submitLead({ name, email, phone, program, message }).then(res => {
      submitBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.showToast(`Inquiry logged in CRM! Lead ID: ${res.id}`, "success");
        document.getElementById("landing-lead-form").reset();
      } else {
        this.showToast("Failed to register lead in database.", "error");
      }
    });
  },

  toggleThemeDirect: function() {
    const newTheme = this.state.themeMode === "light" ? "dark" : "light";
    this.state.themeMode = newTheme;
    window.Helpers.storage.set("learnova-theme", newTheme);
    this.applyTheme(newTheme);
    this.renderAppShell();
  },

  toggleMobileNavbar: function(open) {
    const drawer = document.getElementById("mobile-navbar-drawer");
    if (!drawer) return;
    
    const panel = drawer.querySelector("div");
    if (open) {
      drawer.classList.remove("hidden");
      drawer.classList.add("flex");
      setTimeout(() => {
        drawer.classList.remove("opacity-0");
        panel.classList.remove("translate-x-full");
      }, 10);
    } else {
      drawer.classList.add("opacity-0");
      panel.classList.add("translate-x-full");
      setTimeout(() => {
        drawer.classList.remove("flex");
        drawer.classList.add("hidden");
      }, 300);
    }
  },

  handleStudentRegisterSubmit: function(e) {
    e.preventDefault();
    const name = document.getElementById("std-reg-name").value.trim();
    const phone = document.getElementById("std-reg-phone").value.trim();
    const email = document.getElementById("std-reg-email").value.trim();
    const dob = document.getElementById("std-reg-dob").value;
    const gender = document.getElementById("std-reg-gender").value;
    const course = document.getElementById("std-reg-course").value;
    const batch = document.getElementById("std-reg-batch").value;
    const mode = document.querySelector('input[name="std-reg-mode"]:checked').value;
    const address = document.getElementById("std-reg-address").value.trim();
    const city = document.getElementById("std-reg-city").value.trim();
    const state = document.getElementById("std-reg-state").value.trim();
    const pincode = document.getElementById("std-reg-pincode").value.trim();

    // 1. Validations
    if (!name || !phone || !email || !dob || !gender || !course || !batch || !mode || !address || !city || !state || !pincode) {
      this.showToast("All text, selection and scheduling fields are required.", "error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.showToast("Please enter a valid student email address format.", "error");
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      this.showToast("Please enter a valid 10-digit Indian mobile number.", "error");
      return;
    }

    // 2. Loading State
    const submitBtn = document.getElementById("std-reg-submit-btn");
    const spinner = document.getElementById("reg-form-loader-spinner");
    submitBtn.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    // 3. API Dispatch
    window.API.registerStudent({
      name, phone, email, dob, gender, course, batch, mode, address, city, state, pincode
    }).then(res => {
      submitBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.showToast("Application compiled successfully!", "success");
        this.state.studentRegData = res;
        this.state.studentRegStep = "success";
        this.renderAppShell();
      } else {
        this.showToast("Failed to compile registration sheet.", "error");
      }
    }).catch(err => {
      submitBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");
      this.showToast(err.message || "Connection timeout.", "error");
    });
  },

  handleStudentStatusCheck: function(e) {
    e.preventDefault();
    const query = document.getElementById("status-query-ref").value.trim();

    if (!query) {
      this.showToast("Please provide your registration ID or registered email.", "error");
      return;
    }

    const searchBtn = document.getElementById("status-search-btn");
    const spinner = document.getElementById("status-search-loader");

    searchBtn.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    window.API.checkStudentStatus(query).then(res => {
      searchBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.showToast("Record retrieved successfully.", "success");
        this.state.studentStatusResult = res;
        this.renderAppShell();
      } else {
        this.showToast("No record matching criteria found in EspoCRM database.", "error");
      }
    }).catch(err => {
      searchBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");
      this.showToast(err.message || "Connection timeout.", "error");
    });
  },

  handleFranchiseRegisterSubmit: function(e) {
    e.preventDefault();
    const name = document.getElementById("fran-reg-name").value.trim();
    const company = document.getElementById("fran-reg-company").value.trim();
    const email = document.getElementById("fran-reg-email").value.trim();
    const phone = document.getElementById("fran-reg-phone").value.trim();
    const exp = document.getElementById("fran-reg-exp").value.trim();
    const model = document.getElementById("fran-reg-model").value;
    const exist = document.getElementById("fran-reg-exist").value.trim();
    const invest = document.getElementById("fran-reg-invest").value;
    const count = document.getElementById("fran-reg-count").value;
    const targetCity = document.getElementById("fran-reg-target-city").value.trim();
    const targetState = document.getElementById("fran-reg-target-state").value.trim();
    const address = document.getElementById("fran-reg-address").value.trim();
    const city = document.getElementById("fran-reg-city").value.trim();
    const state = document.getElementById("fran-reg-state").value.trim();
    const pincode = document.getElementById("fran-reg-pincode").value.trim();

    // 1. Validations
    if (!name || !email || !phone || !exp || !model || !invest || !count || !targetCity || !targetState || !address || !city || !state || !pincode) {
      this.showToast("All text, selection, investment, and location fields are required.", "error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.showToast("Please enter a valid corporate email address.", "error");
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      this.showToast("Please enter a valid 10-digit Indian phone number.", "error");
      return;
    }

    const countNum = parseInt(count);
    if (isNaN(countNum) || countNum <= 0) {
      this.showToast("Proposed centers count must be a positive number.", "error");
      return;
    }

    // 2. Loading State
    const submitBtn = document.getElementById("fran-reg-submit-btn");
    const spinner = document.getElementById("fran-form-loader-spinner");
    submitBtn.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    // 3. API Dispatch
    window.API.registerFranchise({
      name, company, email, phone, exp, model, exist, invest, count, targetCity, targetState, address, city, state, pincode
    }).then(res => {
      submitBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.showToast("Franchise request submitted successfully!", "success");
        this.state.franchiseRegData = res;
        this.state.franchiseRegStep = "success";
        this.renderAppShell();
      } else {
        this.showToast("Failed to register franchise request.", "error");
      }
    }).catch(err => {
      submitBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");
      this.showToast(err.message || "Connection timeout.", "error");
    });
  },

  handleFranchiseStatusCheck: function(e) {
    e.preventDefault();
    const query = document.getElementById("fran-status-query-ref").value.trim();

    if (!query) {
      this.showToast("Please provide your application number or corporate email.", "error");
      return;
    }

    const searchBtn = document.getElementById("fran-status-search-btn");
    const spinner = document.getElementById("fran-status-search-loader");

    searchBtn.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    window.API.checkFranchiseStatus(query).then(res => {
      searchBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.showToast("Record retrieved successfully.", "success");
        this.state.franchiseStatusResult = res;
        this.renderAppShell();
      } else {
        this.showToast("No application matching criteria found in CRM database.", "error");
      }
    }).catch(err => {
      searchBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");
      this.showToast(err.message || "Connection timeout.", "error");
    });
  },

  handlePartnerRegisterSubmit: function(e) {
    e.preventDefault();
    const name = document.getElementById("prt-reg-name").value.trim();
    const phone = document.getElementById("prt-reg-phone").value.trim();
    const email = document.getElementById("prt-reg-email").value.trim();
    const dob = document.getElementById("prt-reg-dob").value;
    const company = document.getElementById("prt-reg-company").value.trim();
    const occupation = document.getElementById("prt-reg-occupation").value.trim();
    const exp = document.getElementById("prt-reg-exp").value.trim();
    const region = document.getElementById("prt-reg-region").value.trim();
    const address = document.getElementById("prt-reg-address").value.trim();
    const city = document.getElementById("prt-reg-city").value.trim();
    const state = document.getElementById("prt-reg-state").value.trim();
    const pincode = document.getElementById("prt-reg-pincode").value.trim();
    const refExp = document.getElementById("prt-reg-ref-exp").value;
    const sales = document.getElementById("prt-reg-sales").value;
    const network = document.getElementById("prt-reg-network").value;
    const why = document.getElementById("prt-reg-why").value.trim();

    // 1. Validations
    if (!name || !phone || !email || !dob || !occupation || !exp || !region || !address || !city || !state || !pincode || !refExp || !sales || !network || !why) {
      this.showToast("All text, selection, address, and strategy fields are required.", "error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.showToast("Please enter a valid partner email address format.", "error");
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      this.showToast("Please enter a valid 10-digit Indian phone number.", "error");
      return;
    }

    // 2. Loading State
    const submitBtn = document.getElementById("prt-reg-submit-btn");
    const spinner = document.getElementById("prt-form-loader-spinner");
    submitBtn.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    // 3. API Dispatch
    window.API.registerChannelPartner({
      name, phone, email, dob, company, occupation, exp, region, address, city, state, pincode, refExp, sales, network, why
    }).then(res => {
      submitBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.showToast("Partner registration submitted successfully!", "success");
        this.state.partnerRegData = res;
        this.state.partnerRegStep = "success";
        this.renderAppShell();
      } else {
        this.showToast("Failed to submit partner registration.", "error");
      }
    }).catch(err => {
      submitBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");
      this.showToast(err.message || "Connection timeout.", "error");
    });
  },

  handlePartnerStatusCheck: function(e) {
    e.preventDefault();
    const query = document.getElementById("prt-status-query-ref").value.trim();

    if (!query) {
      this.showToast("Please provide your application number or corporate email.", "error");
      return;
    }

    const searchBtn = document.getElementById("prt-status-search-btn");
    const spinner = document.getElementById("prt-status-search-loader");

    searchBtn.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    window.API.checkChannelPartnerStatus(query).then(res => {
      searchBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.showToast("Record retrieved successfully.", "success");
        this.state.partnerStatusResult = res;
        this.renderAppShell();
      } else {
        this.showToast("No partner matching criteria found in CRM database.", "error");
      }
    }).catch(err => {
      searchBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");
      this.showToast(err.message || "Connection timeout.", "error");
    });
  },

  handleInvestorRegisterSubmit: function(e) {
    e.preventDefault();
    const name = document.getElementById("inv-reg-name").value.trim();
    const phone = document.getElementById("inv-reg-phone").value.trim();
    const email = document.getElementById("inv-reg-email").value.trim();
    const dob = document.getElementById("inv-reg-dob").value;
    const occupation = document.getElementById("inv-reg-occupation").value.trim();
    const amount = document.getElementById("inv-reg-amount").value;
    const type = document.getElementById("inv-reg-type").value;
    const purpose = document.getElementById("inv-reg-purpose").value.trim();
    const model = document.getElementById("inv-reg-model").value.trim();
    const pan = document.getElementById("inv-reg-pan").value.trim();
    const aadhaar = document.getElementById("inv-reg-aadhaar").value.trim();
    const address = document.getElementById("inv-reg-address").value.trim();
    const city = document.getElementById("inv-reg-city").value.trim();
    const state = document.getElementById("inv-reg-state").value.trim();
    const pincode = document.getElementById("inv-reg-pincode").value.trim();

    // 1. Validations
    if (!name || !phone || !email || !dob || !occupation || !amount || !type || !purpose || !model || !pan || !aadhaar || !address || !city || !state || !pincode) {
      this.showToast("All text, selection, verification and address fields are required.", "error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.showToast("Please enter a valid investor email address format.", "error");
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      this.showToast("Please enter a valid 10-digit Indian phone number.", "error");
      return;
    }

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(pan.toUpperCase())) {
      this.showToast("Please enter a valid 10-character Indian PAN number.", "error");
      return;
    }

    const aadhaarRegex = /^\d{12}$/;
    if (!aadhaarRegex.test(aadhaar)) {
      this.showToast("Please enter a valid 12-digit Indian Aadhaar number.", "error");
      return;
    }

    // 2. Loading State
    const submitBtn = document.getElementById("inv-reg-submit-btn");
    const spinner = document.getElementById("inv-form-loader-spinner");
    submitBtn.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    // 3. API Dispatch
    window.API.registerInvestor({
      name, phone, email, dob, occupation, amount, type, purpose, model, pan, aadhaar, address, city, state, pincode
    }).then(res => {
      submitBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.showToast("Investor registration submitted successfully!", "success");
        this.state.investorRegData = res;
        this.state.investorRegStep = "success";
        this.renderAppShell();
      } else {
        this.showToast("Failed to submit investor registration.", "error");
      }
    }).catch(err => {
      submitBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");
      this.showToast(err.message || "Connection timeout.", "error");
    });
  },

  handleInvestorStatusCheck: function(e) {
    e.preventDefault();
    const query = document.getElementById("inv-status-query-ref").value.trim();

    if (!query) {
      this.showToast("Please provide your application number or registered email.", "error");
      return;
    }

    const searchBtn = document.getElementById("inv-status-search-btn");
    const spinner = document.getElementById("inv-status-search-loader");

    searchBtn.disabled = true;
    if (spinner) spinner.classList.remove("hidden");

    window.API.checkInvestorStatus(query).then(res => {
      searchBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");

      if (res.success) {
        this.showToast("Record retrieved successfully.", "success");
        this.state.investorStatusResult = res;
        this.renderAppShell();
      } else {
        this.showToast("No investor matching criteria found in CRM database.", "error");
      }
    }).catch(err => {
      searchBtn.disabled = false;
      if (spinner) spinner.classList.add("hidden");
      this.showToast(err.message || "Connection timeout.", "error");
    });
  },

  // 18. Admin Approval Engine Control Workspace Helpers
  setApprovalTab: function(tabId) {
    this.state.approvalTab = tabId;
    this.state.approvalSelectedIds = [];
    this.renderAppShell();
  },

  handleApprovalSearch: function(val) {
    this.state.approvalSearchQuery = val;
    this.state.approvalSelectedIds = [];
    this.renderAppShell();
  },

  handleApprovalStatusFilter: function(val) {
    this.state.approvalStatusFilter = val;
    this.state.approvalSelectedIds = [];
    this.renderAppShell();
  },

  toggleBulkSelect: function(appNumber) {
    const idx = this.state.approvalSelectedIds.indexOf(appNumber);
    if (idx === -1) {
      this.state.approvalSelectedIds.push(appNumber);
    } else {
      this.state.approvalSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleBulkSelectAll: function() {
    const tab = this.state.approvalTab;
    const dataList = this.state.approvalQueues[tab] || [];
    const query = this.state.approvalSearchQuery || "";
    const filter = this.state.approvalStatusFilter || "";

    const filtered = dataList.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.email.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = filter === "" || item.status.toLowerCase() === filter.toLowerCase();
      return matchesSearch && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.approvalSelectedIds.includes(id));

    if (allChecked) {
      this.state.approvalSelectedIds = this.state.approvalSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.approvalSelectedIds.includes(id)) {
          this.state.approvalSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewApprovalDetails: function(appNumber, tab) {
    this.state.approvalDetailsId = appNumber;
    this.state.approvalDetailsTab = tab;
    this.renderAppShell();
  },

  dismissApprovalDetailsModal: function() {
    this.state.approvalDetailsId = null;
    this.renderAppShell();
  },

  downloadApprovalDocuments: function(appNumber, tab) {
    window.API.downloadDocuments(appNumber, tab).then(res => {
      this.showToast(res.message, "success");
    });
  },

  triggerApprovalAction: function(action, appNumber, tab) {
    const logTrace = (id, act, remark) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) {
        this.state.activityLogs[id] = [];
      }
      this.state.activityLogs[id].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remark
      });
    };

    const records = this.state.approvalQueues[tab] || [];
    const item = records.find(r => r.appNumber === appNumber);
    if (!item) return;

    if (action === "approve") {
      this.showConfirmationDialog({
        title: `Approve ${tab.slice(0, -1)} application?`,
        message: `Verify onboarding details and register ${item.name} inside EspoCRM database.`,
        onConfirm: () => {
          window.API.approveApplication(appNumber, tab).then(() => {
            item.status = "Approved";
            logTrace(appNumber, "Approved", "Portfolio audited and territory safeguards cleared.");
            this.showToast(`${appNumber} status transitioned to Approved.`, "success");
            this.renderAppShell();
          });
        }
      });
    } else if (action === "activate") {
      this.showConfirmationDialog({
        title: `Activate ${tab.slice(0, -1)} account?`,
        message: `Reinstate permissions for ${item.name} (${appNumber}).`,
        onConfirm: () => {
          window.API.activateApplication(appNumber, tab).then(() => {
            item.status = "Approved";
            logTrace(appNumber, "Activated", "Re-verification checks cleared. Account active.");
            this.showToast(`${appNumber} status transitioned to Active.`, "success");
            this.renderAppShell();
          });
        }
      });
    } else if (action === "reject") {
      const mount = document.getElementById("confirm-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Reject Application ${appNumber}?</h3>
            <div class="flex flex-col gap-3">
              ${window.Components.select({
                id: "reject-reason-select",
                label: "Rejection Main Reason",
                options: [
                  { value: "docs-mismatch", label: "Verification Documents Mismatch" },
                  { value: "zoning-conflict", label: "Active Regional Zoning Safeguard Conflict" },
                  { value: "insufficient-liquidity", label: "Insufficient Capital Liquidity Proof" },
                  { value: "other", label: "Other Discrepancies" }
                ],
                required: true
              })}
              ${window.Components.textInput({ id: "reject-comments-input", label: "Admin Comment Details", placeholder: "e.g. GST certificate mismatch on company details...", required: true })}
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('confirm-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "danger", size: "sm", label: "Reject application", onclick: `UI.submitRejectAction('${appNumber}', '${tab}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "suspend") {
      const mount = document.getElementById("confirm-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Suspend Account ${appNumber}?</h3>
            <div class="flex flex-col gap-3">
              ${window.Components.textInput({ id: "suspend-reason-input", label: "Suspension Reason / Clause", placeholder: "e.g. Inactivity / Breach of agreement...", required: true })}
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('confirm-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "danger", size: "sm", label: "Suspend application", onclick: `UI.submitSuspendAction('${appNumber}', '${tab}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "request-info") {
      const mount = document.getElementById("confirm-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Request Information for ${appNumber}?</h3>
            <div class="flex flex-col gap-3">
              ${window.Components.textInput({ id: "request-info-input", label: "Details Requested", placeholder: "e.g. Please upload clear copy of net worth statement...", required: true })}
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('confirm-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Request", onclick: `UI.submitRequestInfoAction('${appNumber}', '${tab}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    }
  },

  submitRejectAction: function(appNumber, tab) {
    const reason = document.getElementById("reject-reason-select").value;
    const comment = document.getElementById("reject-comments-input").value.trim();
    if (!reason || !comment) {
      this.showToast("All reject fields are required.", "error");
      return;
    }

    const records = this.state.approvalQueues[tab] || [];
    const item = records.find(r => r.appNumber === appNumber);
    if (!item) return;

    window.API.rejectApplication(appNumber, tab, reason, comment).then(() => {
      item.status = "Rejected";
      
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[appNumber]) this.state.activityLogs[appNumber] = [];
      this.state.activityLogs[appNumber].push({
        date: nowStr,
        action: "Rejected",
        admin: "Learnova Admin",
        remarks: `Rejection Code: ${reason}. comments: ${comment}`
      });

      document.getElementById("confirm-modal-mount").innerHTML = "";
      this.showToast(`${appNumber} status transitioned to Rejected.`, "error");
      this.renderAppShell();
    });
  },

  submitSuspendAction: function(appNumber, tab) {
    const reason = document.getElementById("suspend-reason-input").value.trim();
    if (!reason) {
      this.showToast("Suspension reason details are required.", "error");
      return;
    }

    const records = this.state.approvalQueues[tab] || [];
    const item = records.find(r => r.appNumber === appNumber);
    if (!item) return;

    window.API.suspendApplication(appNumber, tab, reason).then(() => {
      item.status = "Suspended";
      
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[appNumber]) this.state.activityLogs[appNumber] = [];
      this.state.activityLogs[appNumber].push({
        date: nowStr,
        action: "Suspended",
        admin: "Learnova Admin",
        remarks: `Clause reason: ${reason}`
      });

      document.getElementById("confirm-modal-mount").innerHTML = "";
      this.showToast(`${appNumber} status transitioned to Suspended.`, "warning");
      this.renderAppShell();
    });
  },

  submitRequestInfoAction: function(appNumber, tab) {
    const remarks = document.getElementById("request-info-input").value.trim();
    if (!remarks) {
      this.showToast("Information request details are required.", "error");
      return;
    }

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!this.state.activityLogs[appNumber]) this.state.activityLogs[appNumber] = [];
    this.state.activityLogs[appNumber].push({
      date: nowStr,
      action: "Info Requested",
      admin: "Learnova Admin",
      remarks: remarks
    });

    document.getElementById("confirm-modal-mount").innerHTML = "";
    this.showToast("More information requested from applicant.", "success");
    this.renderAppShell();
  },

  handleBulkAction: function(action, tab) {
    const ids = this.state.approvalSelectedIds || [];
    if (ids.length === 0) return;

    this.showConfirmationDialog({
      title: `Bulk ${action} selected applications?`,
      message: `Apply status modification to ${ids.length} selected items in ${tab} queue.`,
      onConfirm: () => {
        const records = this.state.approvalQueues[tab] || [];
        const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
        
        ids.forEach(id => {
          const item = records.find(r => r.appNumber === id);
          if (item) {
            if (action === "approve") {
              item.status = "Approved";
              if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
              this.state.activityLogs[id].push({
                date: nowStr,
                action: "Approved",
                admin: "Learnova Admin",
                remarks: "Bulk approval transaction processed."
              });
            } else if (action === "reject") {
              item.status = "Rejected";
              if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
              this.state.activityLogs[id].push({
                date: nowStr,
                action: "Rejected",
                admin: "Learnova Admin",
                remarks: "Bulk rejection transaction processed."
              });
            } else if (action === "suspend") {
              item.status = "Suspended";
              if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
              this.state.activityLogs[id].push({
                date: nowStr,
                action: "Suspended",
                admin: "Learnova Admin",
                remarks: "Bulk suspension transaction processed."
              });
            }
          }
        });

        this.state.approvalSelectedIds = [];
        this.showToast(`Bulk ${action} processed successfully.`, "success");
        this.renderAppShell();
      }
    });
  },

  // 19. Student Management Workspace Action Handlers
  handleStudentSearch: function(val) {
    this.state.studentSearchQuery = val;
    this.state.studentSelectedIds = [];
    this.renderAppShell();
  },

  handleStudentCourseFilter: function(val) {
    this.state.studentCourseFilter = val;
    this.state.studentSelectedIds = [];
    this.renderAppShell();
  },

  handleStudentBatchFilter: function(val) {
    this.state.studentBatchFilter = val;
    this.state.studentSelectedIds = [];
    this.renderAppShell();
  },

  handleStudentStatusFilter: function(val) {
    this.state.studentStatusFilter = val;
    this.state.studentSelectedIds = [];
    this.renderAppShell();
  },

  toggleStudentSelect: function(id) {
    const idx = this.state.studentSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.studentSelectedIds.push(id);
    } else {
      this.state.studentSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleStudentSelectAll: function() {
    const list = this.state.studentList || [];
    const query = this.state.studentSearchQuery || "";
    const course = this.state.studentCourseFilter || "";
    const batch = this.state.studentBatchFilter || "";
    const status = this.state.studentStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.email.toLowerCase().includes(query.toLowerCase());
      const matchesCourse = course === "" || item.course.toLowerCase() === course.toLowerCase();
      const matchesBatch = batch === "" || item.batch.toLowerCase() === batch.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesCourse && matchesBatch && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.studentSelectedIds.includes(id));

    if (allChecked) {
      this.state.studentSelectedIds = this.state.studentSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.studentSelectedIds.includes(id)) {
          this.state.studentSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewStudentProfile: function(id) {
    this.state.studentDetailsId = id;
    this.renderAppShell();
  },

  dismissStudentProfileDrawer: function() {
    this.state.studentDetailsId = null;
    this.renderAppShell();
  },

  handleStudentExport: function(format) {
    const ids = this.state.studentSelectedIds;
    window.API.exportStudents(format, ids).then(res => {
      this.showToast(res.message, "success");
    });
  },

  triggerStudentAction: function(action, id) {
    const logTrace = (sid, act, remark) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[sid]) this.state.activityLogs[sid] = [];
      this.state.activityLogs[sid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remark
      });
    };

    const student = this.state.studentList.find(s => s.appNumber === id);
    if (!student) return;

    if (action === "activate") {
      student.status = "Active";
      logTrace(id, "Activated", "Admin activated student account permissions.");
      this.showToast(`Student ${id} is now Active.`, "success");
      this.renderAppShell();
    } else if (action === "deactivate") {
      student.status = "Inactive";
      logTrace(id, "Deactivated", "Admin deactivated student enrollment permissions.");
      this.showToast(`Student ${id} is now Inactive.`, "warning");
      this.renderAppShell();
    } else if (action === "suspend") {
      student.status = "Suspended";
      logTrace(id, "Suspended", "Student suspended due to administrative review.");
      this.showToast(`Student ${id} is now Suspended.`, "error");
      this.renderAppShell();
    } else if (action === "delete") {
      this.showConfirmationDialog({
        title: `Delete Student ${id}?`,
        message: `Permanently delete ${student.name} from roster registers. (Mock operation)`,
        onConfirm: () => {
          this.state.studentList = this.state.studentList.filter(s => s.appNumber !== id);
          this.state.studentSelectedIds = this.state.studentSelectedIds.filter(sid => sid !== id);
          this.showToast(`Student ${id} deleted successfully.`, "success");
          this.renderAppShell();
        }
      });
    } else if (action === "course") {
      const mount = document.getElementById("student-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Assign Course to ${student.name}</h3>
            <div class="flex flex-col gap-3">
              ${window.Components.select({
                id: "assign-course-select",
                label: "Select Course Track",
                options: [
                  { value: "VR STEM Science Lab", label: "VR STEM Science Lab" },
                  { value: "AI & Neural Networks", label: "AI & Neural Networks" },
                  { value: "Robotics & Hardware", label: "Robotics & Hardware" }
                ],
                value: student.course
              })}
              ${window.Components.textInput({ id: "assign-trainer-input", label: "Assign Trainer (Placeholder)", placeholder: "e.g. Dr. K. Raghavan", required: true })}
              ${window.Components.textInput({ id: "assign-duration-input", label: "Duration", placeholder: "e.g. 6 Months", required: true })}
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('student-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Assign Course", onclick: `UI.submitStudentCourseAssignment('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "batch") {
      const mount = document.getElementById("student-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Assign Batch to ${student.name}</h3>
            <div class="flex flex-col gap-3">
              ${window.Components.select({
                id: "assign-batch-select",
                label: "Select Batch",
                options: [
                  { value: "weekday-evening", label: "Weekday Evening" },
                  { value: "weekday-morning", label: "Weekday Morning" },
                  { value: "weekend-afternoon", label: "Weekend Afternoon" }
                ],
                value: student.batch
              })}
              ${window.Components.textInput({ id: "assign-batch-timing", label: "Timing Range", placeholder: "e.g. 18:00 - 20:00 IST", required: true })}
              ${window.Components.select({
                id: "assign-batch-mode",
                label: "Class Mode",
                options: [
                  { value: "online", label: "Online" },
                  { value: "offline", label: "Offline" },
                  { value: "hybrid", label: "Hybrid" }
                ],
                value: student.mode
              })}
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('student-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Assign Batch", onclick: `UI.submitStudentBatchAssignment('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    }
  },

  submitStudentCourseAssignment: function(id) {
    const course = document.getElementById("assign-course-select").value;
    const trainer = document.getElementById("assign-trainer-input").value.trim();
    const duration = document.getElementById("assign-duration-input").value.trim();

    if (!course || !trainer || !duration) {
      this.showToast("All course assignment fields are required.", "error");
      return;
    }

    const student = this.state.studentList.find(s => s.appNumber === id);
    if (!student) return;

    window.API.assignCourse(id, { course, trainer, duration }).then(() => {
      student.course = course;
      student.trainer = trainer;

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Course Assigned",
        admin: "Learnova Admin",
        remarks: `Course: ${course}. Trainer: ${trainer}. Duration: ${duration}`
      });

      document.getElementById("student-modal-mount").innerHTML = "";
      this.showToast("Course assigned successfully.", "success");
      this.renderAppShell();
    });
  },

  submitStudentBatchAssignment: function(id) {
    const batch = document.getElementById("assign-batch-select").value;
    const timing = document.getElementById("assign-batch-timing").value.trim();
    const mode = document.getElementById("assign-batch-mode").value;

    if (!batch || !timing || !mode) {
      this.showToast("All batch assignment fields are required.", "error");
      return;
    }

    const student = this.state.studentList.find(s => s.appNumber === id);
    if (!student) return;

    window.API.assignBatch(id, { batch, timing, mode }).then(() => {
      student.batch = batch;
      student.mode = mode;

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Batch Assigned",
        admin: "Learnova Admin",
        remarks: `Batch ID: ${batch}. Timing: ${timing}. Mode: ${mode}`
      });

      document.getElementById("student-modal-mount").innerHTML = "";
      this.showToast("Batch assigned successfully.", "success");
      this.renderAppShell();
    });
  },

  handleStudentBulkAction: function(action) {
    const ids = this.state.studentSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "activate") {
      this.showConfirmationDialog({
        title: "Bulk Activate Selected?",
        message: `Toggle status to Active for ${ids.length} selected students.`,
        onConfirm: () => {
          ids.forEach(sid => {
            const student = this.state.studentList.find(s => s.appNumber === sid);
            if (student) student.status = "Active";
          });
          this.state.studentSelectedIds = [];
          this.showToast("Selected student profiles activated.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "deactivate") {
      this.showConfirmationDialog({
        title: "Bulk Deactivate Selected?",
        message: `Toggle status to Inactive for ${ids.length} selected students.`,
        onConfirm: () => {
          ids.forEach(sid => {
            const student = this.state.studentList.find(s => s.appNumber === sid);
            if (student) student.status = "Inactive";
          });
          this.state.studentSelectedIds = [];
          this.showToast("Selected student profiles deactivated.", "warning");
          this.renderAppShell();
        }
      });
    } else if (action === "course") {
      const mount = document.getElementById("student-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Bulk Assign Course</h3>
            <div class="flex flex-col gap-3">
              ${window.Components.select({
                id: "bulk-course-select",
                label: "Select Course Track",
                options: [
                  { value: "VR STEM Science Lab", label: "VR STEM Science Lab" },
                  { value: "AI & Neural Networks", label: "AI & Neural Networks" },
                  { value: "Robotics & Hardware", label: "Robotics & Hardware" }
                ]
              })}
              ${window.Components.textInput({ id: "bulk-trainer-input", label: "Trainer Name", placeholder: "e.g. Dr. Raghavan", required: true })}
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('student-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Bulk Assign", onclick: "UI.submitStudentBulkCourse()" })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "batch") {
      const mount = document.getElementById("student-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Bulk Assign Batch</h3>
            <div class="flex flex-col gap-3">
              ${window.Components.select({
                id: "bulk-batch-select",
                label: "Select Batch",
                options: [
                  { value: "weekday-evening", label: "Weekday Evening" },
                  { value: "weekday-morning", label: "Weekday Morning" },
                  { value: "weekend-afternoon", label: "Weekend Afternoon" }
                ]
              })}
              ${window.Components.select({
                id: "bulk-batch-mode",
                label: "Mode",
                options: [
                  { value: "online", label: "Online" },
                  { value: "offline", label: "Offline" },
                  { value: "hybrid", label: "Hybrid" }
                ]
              })}
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('student-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Bulk Assign", onclick: "UI.submitStudentBulkBatch()" })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    }
  },

  submitStudentBulkCourse: function() {
    const course = document.getElementById("bulk-course-select").value;
    const trainer = document.getElementById("bulk-trainer-input").value.trim();
    if (!course || !trainer) {
      this.showToast("All bulk course fields are required.", "error");
      return;
    }

    const ids = this.state.studentSelectedIds || [];
    ids.forEach(sid => {
      const student = this.state.studentList.find(s => s.appNumber === sid);
      if (student) {
        student.course = course;
        student.trainer = trainer;
      }
    });

    this.state.studentSelectedIds = [];
    document.getElementById("student-modal-mount").innerHTML = "";
    this.showToast("Bulk course assignment completed successfully.", "success");
    this.renderAppShell();
  },

  submitStudentBulkBatch: function() {
    const batch = document.getElementById("bulk-batch-select").value;
    const mode = document.getElementById("bulk-batch-mode").value;
    if (!batch || !mode) {
      this.showToast("All bulk batch fields are required.", "error");
      return;
    }

    const ids = this.state.studentSelectedIds || [];
    ids.forEach(sid => {
      const student = this.state.studentList.find(s => s.appNumber === sid);
      if (student) {
        student.batch = batch;
        student.mode = mode;
      }
    });

    this.state.studentSelectedIds = [];
    document.getElementById("student-modal-mount").innerHTML = "";
    this.showToast("Bulk batch assignment completed successfully.", "success");
    this.renderAppShell();
  },

  editStudentProfile: function(id) {
    const student = this.state.studentList.find(s => s.appNumber === id);
    if (!student) return;

    const mount = document.getElementById("student-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Edit Student ${id}</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "edit-std-name", label: "Full Name", value: student.name, required: true })}
            ${window.Components.textInput({ id: "edit-std-mobile", label: "Mobile", value: student.mobile, required: true })}
            ${window.Components.textInput({ id: "edit-std-email", label: "Email", value: student.email, required: true })}
            ${window.Components.textInput({ id: "edit-std-dob", label: "Date of Birth", value: student.dob, type: "date", required: true })}
            ${window.Components.textInput({ id: "edit-std-address", label: "Address", value: student.address || "", required: true })}
            ${window.Components.textInput({ id: "edit-std-city", label: "City", value: student.city || "", required: true })}
            ${window.Components.textInput({ id: "edit-std-state", label: "State", value: student.state || "", required: true })}
            ${window.Components.textInput({ id: "edit-std-pincode", label: "Pincode", value: student.pincode || "", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('student-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Changes", onclick: `UI.submitStudentEdit('${id}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitStudentEdit: function(id) {
    const name = document.getElementById("edit-std-name").value.trim();
    const mobile = document.getElementById("edit-std-mobile").value.trim();
    const email = document.getElementById("edit-std-email").value.trim();
    const dob = document.getElementById("edit-std-dob").value;
    const address = document.getElementById("edit-std-address").value.trim();
    const city = document.getElementById("edit-std-city").value.trim();
    const state = document.getElementById("edit-std-state").value.trim();
    const pincode = document.getElementById("edit-std-pincode").value.trim();

    if (!name || !mobile || !email || !dob || !address || !city || !state || !pincode) {
      this.showToast("All text and location fields are required.", "error");
      return;
    }

    const student = this.state.studentList.find(s => s.appNumber === id);
    if (!student) return;

    window.API.updateStudent(id, { name, mobile, email, dob, address, city, state, pincode }).then(res => {
      if (!res || res.success === false) {
        this.showToast(res?.message || "Unable to update student record.", "error");
        return;
      }

      this.reloadBackendList('studentList', window.API.getStudents).then(() => {
        const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
        if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
        this.state.activityLogs[id].push({
          date: nowStr,
          action: "Edit Profile",
          admin: "Learnova Admin",
          remarks: "Student profile records updated."
        });

        document.getElementById("student-modal-mount").innerHTML = "";
        this.showToast("Student profile updated successfully.", "success");
        this.renderAppShell();
      });
    }).catch(err => {
      this.showToast(err?.message || "Unable to update student record.", "error");
    });
  },

  // 20. Franchise Lifecycle Management Workspace Action Handlers
  handleFranchiseSearch: function(val) {
    this.state.franchiseSearchQuery = val;
    this.state.franchiseSelectedIds = [];
    this.renderAppShell();
  },

  handleFranchiseTypeFilter: function(val) {
    this.state.franchiseTypeFilter = val;
    this.state.franchiseSelectedIds = [];
    this.renderAppShell();
  },

  handleFranchiseAgreementFilter: function(val) {
    this.state.franchiseAgreementFilter = val;
    this.state.franchiseSelectedIds = [];
    this.renderAppShell();
  },

  handleFranchiseStatusFilter: function(val) {
    this.state.franchiseStatusFilter = val;
    this.state.franchiseSelectedIds = [];
    this.renderAppShell();
  },

  toggleFranchiseSelect: function(id) {
    const idx = this.state.franchiseSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.franchiseSelectedIds.push(id);
    } else {
      this.state.franchiseSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleFranchiseSelectAll: function() {
    const list = this.state.franchiseList || [];
    const query = this.state.franchiseSearchQuery || "";
    const type = this.state.franchiseTypeFilter || "";
    const agreement = this.state.franchiseAgreementFilter || "";
    const status = this.state.franchiseStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.ownerName.toLowerCase().includes(query.toLowerCase());
      const matchesType = type === "" || item.model.toLowerCase() === type.toLowerCase();
      const matchesAgreement = agreement === "" || item.agreementStatus.toLowerCase() === agreement.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesType && matchesAgreement && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.franchiseSelectedIds.includes(id));

    if (allChecked) {
      this.state.franchiseSelectedIds = this.state.franchiseSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.franchiseSelectedIds.includes(id)) {
          this.state.franchiseSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewFranchiseProfile: function(id) {
    this.state.franchiseDetailsId = id;
    this.state.franchiseProfileTab = "profile";
    this.renderAppShell();
  },

  setFranchiseProfileTab: function(id, tabId) {
    this.state.franchiseDetailsId = id;
    this.state.franchiseProfileTab = tabId;
    this.renderAppShell();
  },

  dismissFranchiseProfileDrawer: function() {
    this.state.franchiseDetailsId = null;
    this.renderAppShell();
  },

  downloadFranchiseDocuments: function(id) {
    window.API.getFranchiseDocuments(id).then(res => {
      this.showToast(`Documents archive compiled for ${id}. Files: ${res.files.join(", ")}`, "success");
    });
  },

  handleFranchiseExport: function(format) {
    const ids = this.state.franchiseSelectedIds;
    window.API.exportFranchises(format, ids).then(res => {
      this.showToast(res.message, "success");
    });
  },

  triggerFranchiseAction: function(action, id) {
    const logTrace = (fid, act, remark) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remark
      });
    };

    const partner = this.state.franchiseList.find(f => f.appNumber === id);
    if (!partner) return;

    if (action === "activate") {
      partner.status = "Active";
      logTrace(id, "Activated", "Admin activated franchise center operations.");
      this.showToast(`Franchisee ${id} is now Active.`, "success");
      this.renderAppShell();
    } else if (action === "deactivate") {
      partner.status = "Inactive";
      logTrace(id, "Deactivated", "Admin deactivated franchise center operations.");
      this.showToast(`Franchisee ${id} is now Inactive.`, "warning");
      this.renderAppShell();
    } else if (action === "suspend") {
      partner.status = "Suspended";
      logTrace(id, "Suspended", "Franchise center suspended due to royalty payment default.");
      this.showToast(`Franchisee ${id} is now Suspended.`, "error");
      this.renderAppShell();
    } else if (action === "revenue") {
      this.viewFranchiseProfile(id);
      this.setFranchiseProfileTab(id, "billing");
    } else if (action === "renew") {
      const mount = document.getElementById("franchise-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Renew Agreement ${id}</h3>
            <div class="flex flex-col gap-3">
              ${window.Components.textInput({ id: "renew-agreement-date", label: "Agreement Date", type: "date", required: true })}
              ${window.Components.textInput({ id: "renew-agreement-expiry", label: "Agreement Expiry", type: "date", required: true })}
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('franchise-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Confirm Renewal", onclick: `UI.submitFranchiseRenewal('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    }
  },

  submitFranchiseRenewal: function(id) {
    const agreeDate = document.getElementById("renew-agreement-date").value;
    const expiryDate = document.getElementById("renew-agreement-expiry").value;

    if (!agreeDate || !expiryDate) {
      this.showToast("Renewal agreement and expiry dates are required.", "error");
      return;
    }

    const partner = this.state.franchiseList.find(f => f.appNumber === id);
    if (!partner) return;

    partner.agreementStatus = "Active";
    partner.status = "Active";
    partner.expiry = expiryDate;

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
    this.state.activityLogs[id].push({
      date: nowStr,
      action: "Agreement Renewed",
      admin: "Learnova Admin",
      remarks: `Agreement renewed. New Expiry Date: ${expiryDate}`
    });

    document.getElementById("franchise-modal-mount").innerHTML = "";
    this.showToast(`Agreement for ${id} renewed successfully.`, "success");
    this.renderAppShell();
  },

  deactivateFranchiseCenter: function(pid, index) {
    const partner = this.state.franchiseList.find(f => f.appNumber === pid);
    if (!partner || !partner.centers || !partner.centers[index]) return;

    partner.centers[index].status = "Inactive";
    this.showToast("Zonal center deactivated.", "warning");
    this.renderAppShell();
  },

  triggerAddCenter: function(pid) {
    const mount = document.getElementById("franchise-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Add Center Location</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "add-ctr-name", label: "Center Name", placeholder: "e.g. VRX Science Hub South", required: true })}
            ${window.Components.textInput({ id: "add-ctr-location", label: "Address", placeholder: "e.g. 19 Ram Nagar Lane", required: true })}
            ${window.Components.textInput({ id: "add-ctr-capacity", label: "Student Capacity Limit", placeholder: "e.g. 35", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('franchise-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Add Location", onclick: `UI.submitAddCenter('${pid}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitAddCenter: function(pid) {
    const name = document.getElementById("add-ctr-name").value.trim();
    const location = document.getElementById("add-ctr-location").value.trim();
    const capacity = parseInt(document.getElementById("add-ctr-capacity").value) || 30;

    if (!name || !location) {
      this.showToast("Center name and address location coordinates are required.", "error");
      return;
    }

    const partner = this.state.franchiseList.find(f => f.appNumber === pid);
    if (!partner) return;

    if (!partner.centers) partner.centers = [];
    partner.centers.push({ name, location, capacity, status: "Active" });

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!this.state.activityLogs[pid]) this.state.activityLogs[pid] = [];
    this.state.activityLogs[pid].push({
      date: nowStr,
      action: "Center Added",
      admin: "Learnova Admin",
      remarks: `Registered center: ${name} at ${location}`
    });

    document.getElementById("franchise-modal-mount").innerHTML = "";
    this.showToast(`VRX center ${name} registered.`, "success");
    this.renderAppShell();
  },

  handleFranchiseBulkAction: function(action) {
    const ids = this.state.franchiseSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "activate") {
      this.showConfirmationDialog({
        title: "Bulk Activate Selected?",
        message: `Toggle status to Active for ${ids.length} selected franchisees.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const partner = this.state.franchiseList.find(f => f.appNumber === fid);
            if (partner) partner.status = "Active";
          });
          this.state.franchiseSelectedIds = [];
          this.showToast("Selected franchisee profiles activated.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "deactivate") {
      this.showConfirmationDialog({
        title: "Bulk Deactivate Selected?",
        message: `Toggle status to Inactive for ${ids.length} selected franchisees.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const partner = this.state.franchiseList.find(f => f.appNumber === fid);
            if (partner) partner.status = "Inactive";
          });
          this.state.franchiseSelectedIds = [];
          this.showToast("Selected franchisee profiles deactivated.", "warning");
          this.renderAppShell();
        }
      });
    } else if (action === "renew") {
      this.showConfirmationDialog({
        title: "Bulk Renew Selected Agreements?",
        message: `Renew active agreement parameters for ${ids.length} selected franchisees by 1 year.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const partner = this.state.franchiseList.find(f => f.appNumber === fid);
            if (partner) {
              partner.agreementStatus = "Active";
              partner.status = "Active";
            }
          });
          this.state.franchiseSelectedIds = [];
          this.showToast("Selected franchisee agreements renewed.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "notify") {
      this.showToast(`Bulk alerts notifications dispatched to ${ids.length} center partners.`, "success");
      this.state.franchiseSelectedIds = [];
      this.renderAppShell();
    }
  },

  // 21. Investor Management Workspace Action Handlers
  handleInvestorSearch: function(val) {
    this.state.investorSearchQuery = val;
    this.state.investorSelectedIds = [];
    this.renderAppShell();
  },

  handleInvestorTypeFilter: function(val) {
    this.state.investorTypeFilter = val;
    this.state.investorSelectedIds = [];
    this.renderAppShell();
  },

  handleInvestorBondFilter: function(val) {
    this.state.investorBondFilter = val;
    this.state.investorSelectedIds = [];
    this.renderAppShell();
  },

  handleInvestorStatusFilter: function(val) {
    this.state.investorStatusFilter = val;
    this.state.investorSelectedIds = [];
    this.renderAppShell();
  },

  toggleInvestorSelect: function(id) {
    const idx = this.state.investorSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.investorSelectedIds.push(id);
    } else {
      this.state.investorSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleInvestorSelectAll: function() {
    const list = this.state.investorList || [];
    const query = this.state.investorSearchQuery || "";
    const type = this.state.investorTypeFilter || "";
    const bond = this.state.investorBondFilter || "";
    const status = this.state.investorStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.email.toLowerCase().includes(query.toLowerCase());
      const matchesType = type === "" || item.investorType.toLowerCase() === type.toLowerCase();
      const matchesBond = bond === "" || item.bondStatus.toLowerCase() === bond.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesType && matchesBond && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.investorSelectedIds.includes(id));

    if (allChecked) {
      this.state.investorSelectedIds = this.state.investorSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.investorSelectedIds.includes(id)) {
          this.state.investorSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewInvestorProfile: function(id) {
    this.state.investorDetailsId = id;
    this.state.investorProfileTab = "profile";
    this.renderAppShell();
  },

  setInvestorProfileTab: function(id, tabId) {
    this.state.investorDetailsId = id;
    this.state.investorProfileTab = tabId;
    this.renderAppShell();
  },

  dismissInvestorProfileDrawer: function() {
    this.state.investorDetailsId = null;
    this.renderAppShell();
  },

  downloadInvestorDocuments: function(id) {
    window.API.getFranchiseDocuments(id).then(res => {
      this.showToast(`Documents archive compiled for ${id}. Files: Signed_Agreement.pdf, Investor_ID.pdf`, "success");
    });
  },

  handleInvestorExport: function(format) {
    const ids = this.state.investorSelectedIds;
    window.API.exportInvestors(format, ids).then(res => {
      this.showToast(res.message, "success");
    });
  },

  triggerInvestorAction: function(action, id) {
    const logTrace = (fid, act, remark) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remark
      });
    };

    const partner = this.state.investorList.find(f => f.appNumber === id);
    if (!partner) return;

    if (action === "activate") {
      partner.status = "Active";
      logTrace(id, "Activated", "Admin activated investor portfolio permissions.");
      this.showToast(`Investor ${id} is now Active.`, "success");
      this.renderAppShell();
    } else if (action === "deactivate") {
      partner.status = "Inactive";
      logTrace(id, "Deactivated", "Admin deactivated investor portfolio permissions.");
      this.showToast(`Investor ${id} is now Inactive.`, "warning");
      this.renderAppShell();
    } else if (action === "suspend") {
      partner.status = "Suspended";
      logTrace(id, "Suspended", "Investor portfolio suspended due to administrative review.");
      this.showToast(`Investor ${id} is now Suspended.`, "error");
      this.renderAppShell();
    } else if (action === "withdrawals") {
      this.viewInvestorProfile(id);
      this.setInvestorProfileTab(id, "withdrawals");
    }
  },

  processWithdrawalRequest: function(pid, index, act) {
    const partner = this.state.investorList.find(f => f.appNumber === pid);
    if (!partner || !partner.withdrawals || !partner.withdrawals[index]) return;

    const req = partner.withdrawals[index];
    const statusLabel = act === "approve" ? "Approved" : "Rejected";
    req.status = statusLabel;

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!this.state.activityLogs[pid]) this.state.activityLogs[pid] = [];
    this.state.activityLogs[pid].push({
      date: nowStr,
      action: `Withdrawal ${statusLabel}`,
      admin: "Learnova Admin",
      remarks: `Request ID: ${req.reqId}. Amount: ₹${req.amount.toLocaleString()} was ${statusLabel.toLowerCase()}.`
    });

    this.showToast(`Withdrawal request ${req.reqId} ${statusLabel.toLowerCase()}.`, act === "approve" ? "success" : "error");
    this.renderAppShell();
  },

  editInvestorProfile: function(id) {
    const partner = this.state.investorList.find(f => f.appNumber === id);
    if (!partner) return;

    const mount = document.getElementById("investor-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Edit Investor ${id}</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "edit-inv-name", label: "Full Name / Org", value: partner.name, required: true })}
            ${window.Components.textInput({ id: "edit-inv-mobile", label: "Mobile", value: partner.mobile, required: true })}
            ${window.Components.textInput({ id: "edit-inv-email", label: "Email", value: partner.email, required: true })}
            ${window.Components.textInput({ id: "edit-inv-address", label: "Address", value: partner.address || "", required: true })}
            ${window.Components.textInput({ id: "edit-inv-city", label: "City", value: partner.city || "", required: true })}
            ${window.Components.textInput({ id: "edit-inv-state", label: "State", value: partner.state || "", required: true })}
            ${window.Components.textInput({ id: "edit-inv-pincode", label: "Pincode", value: partner.pincode || "", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('investor-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Changes", onclick: `UI.submitInvestorEdit('${id}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitInvestorEdit: function(id) {
    const name = document.getElementById("edit-inv-name").value.trim();
    const mobile = document.getElementById("edit-inv-mobile").value.trim();
    const email = document.getElementById("edit-inv-email").value.trim();
    const address = document.getElementById("edit-inv-address").value.trim();
    const city = document.getElementById("edit-inv-city").value.trim();
    const state = document.getElementById("edit-inv-state").value.trim();
    const pincode = document.getElementById("edit-inv-pincode").value.trim();

    if (!name || !mobile || !email || !address || !city || !state || !pincode) {
      this.showToast("All text and location fields are required.", "error");
      return;
    }

    const partner = this.state.investorList.find(f => f.appNumber === id);
    if (!partner) return;

    window.API.updateInvestor(id, { name, mobile, email, address, city, state, pincode }).then(res => {
      if (!res || res.success === false) {
        this.showToast(res?.message || "Unable to update investor record.", "error");
        return;
      }

      this.reloadBackendList('investorList', window.API.getInvestors).then(() => {
        const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
        if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
        this.state.activityLogs[id].push({
          date: nowStr,
          action: "Edit Profile",
          admin: "Learnova Admin",
          remarks: "Investor profile records updated."
        });

        document.getElementById("investor-modal-mount").innerHTML = "";
        this.showToast("Investor profile updated successfully.", "success");
        this.renderAppShell();
      });
    }).catch(err => {
      this.showToast(err?.message || "Unable to update investor record.", "error");
    });
  },

  handleInvestorBulkAction: function(action) {
    const ids = this.state.investorSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "activate") {
      this.showConfirmationDialog({
        title: "Bulk Activate Selected?",
        message: `Toggle status to Active for ${ids.length} selected investors.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const partner = this.state.investorList.find(f => f.appNumber === fid);
            if (partner) partner.status = "Active";
          });
          this.state.investorSelectedIds = [];
          this.showToast("Selected investor profiles activated.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "deactivate") {
      this.showConfirmationDialog({
        title: "Bulk Deactivate Selected?",
        message: `Toggle status to Inactive for ${ids.length} selected investors.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const partner = this.state.investorList.find(f => f.appNumber === fid);
            if (partner) partner.status = "Inactive";
          });
          this.state.investorSelectedIds = [];
          this.showToast("Selected investor profiles deactivated.", "warning");
          this.renderAppShell();
        }
      });
    } else if (action === "export") {
      this.state.partnerSelectedIds = [];
      this.renderAppShell();
    }
  },

  handlePartnerExpFilter: function(val) {
    this.state.partnerExpFilter = val;
    this.state.partnerSelectedIds = [];
    this.renderAppShell();
  },

  handlePartnerStatusFilter: function(val) {
    this.state.partnerStatusFilter = val;
    this.state.partnerSelectedIds = [];
    this.renderAppShell();
  },

  togglePartnerSelect: function(id) {
    const idx = this.state.partnerSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.partnerSelectedIds.push(id);
    } else {
      this.state.partnerSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  togglePartnerSelectAll: function() {
    const list = this.state.partnerList || [];
    const query = this.state.partnerSearchQuery || "";
    const exp = this.state.partnerExpFilter || "";
    const status = this.state.partnerStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.email.toLowerCase().includes(query.toLowerCase());
      const matchesExp = exp === "" || item.experience.toString() === exp;
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesExp && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.partnerSelectedIds.includes(id));

    if (allChecked) {
      this.state.partnerSelectedIds = this.state.partnerSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.partnerSelectedIds.includes(id)) {
          this.state.partnerSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewPartnerProfile: function(id) {
    this.state.partnerDetailsId = id;
    this.state.partnerProfileTab = "profile";
    this.renderAppShell();
  },

  setPartnerProfileTab: function(id, tabId) {
    this.state.partnerDetailsId = id;
    this.state.partnerProfileTab = tabId;
    this.renderAppShell();
  },

  dismissPartnerProfileDrawer: function() {
    this.state.partnerDetailsId = null;
    this.renderAppShell();
  },

  downloadPartnerDocuments: function(id) {
    window.API.getFranchiseDocuments(id).then(res => {
      this.showToast(`Documents archive compiled for ${id}. Files: Govt_ID.pdf, Partner_Contract.pdf`, "success");
    });
  },

  handlePartnerExport: function(format) {
    const ids = this.state.partnerSelectedIds;
    window.API.exportPartners(format, ids).then(res => {
      this.showToast(res.message, "success");
    });
  },

  triggerPartnerAction: function(action, id) {
    const logTrace = (fid, act, remark) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remark
      });
    };

    const partner = this.state.partnerList.find(f => f.appNumber === id);
    if (!partner) return;

    if (action === "activate") {
      partner.status = "Active";
      logTrace(id, "Activated", "Admin activated partner affiliate permissions.");
      this.showToast(`Partner ${id} is now Active.`, "success");
      this.renderAppShell();
    } else if (action === "deactivate") {
      partner.status = "Inactive";
      logTrace(id, "Deactivated", "Admin deactivated partner affiliate permissions.");
      this.showToast(`Partner ${id} is now Inactive.`, "warning");
      this.renderAppShell();
    } else if (action === "suspend") {
      partner.status = "Suspended";
      logTrace(id, "Suspended", "Partner suspended due to administrative review.");
      this.showToast(`Partner ${id} is now Suspended.`, "error");
      this.renderAppShell();
    } else if (action === "approve-commission") {
      this.showConfirmationDialog({
        title: `Approve Commission Payout for ${partner.name}?`,
        message: `Disburse pending commission balance of ₹${partner.pendingCommission.toLocaleString()} to partner account.`,
        onConfirm: () => {
          logTrace(id, "Commission Approved", `Disbursed pending commission of ₹${partner.pendingCommission.toLocaleString()}`);
          partner.pendingCommission = 0;
          this.showToast("Commission payout approved successfully.", "success");
          this.renderAppShell();
        }
      });
    }
  },

  editPartnerProfile: function(id) {
    const partner = this.state.partnerList.find(f => f.appNumber === id);
    if (!partner) return;

    const mount = document.getElementById("partner-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Edit Partner ${id}</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "edit-ptn-name", label: "Full Name / Org", value: partner.name, required: true })}
            ${window.Components.textInput({ id: "edit-ptn-mobile", label: "Mobile", value: partner.mobile, required: true })}
            ${window.Components.textInput({ id: "edit-ptn-email", label: "Email", value: partner.email, required: true })}
            ${window.Components.textInput({ id: "edit-ptn-address", label: "Address", value: partner.address || "", required: true })}
            ${window.Components.textInput({ id: "edit-ptn-city", label: "City", value: partner.city || "", required: true })}
            ${window.Components.textInput({ id: "edit-ptn-state", label: "State", value: partner.state || "", required: true })}
            ${window.Components.textInput({ id: "edit-ptn-pincode", label: "Pincode", value: partner.pincode || "", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('partner-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Changes", onclick: `UI.submitPartnerEdit('${id}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitPartnerEdit: function(id) {
    const name = document.getElementById("edit-ptn-name").value.trim();
    const mobile = document.getElementById("edit-ptn-mobile").value.trim();
    const email = document.getElementById("edit-ptn-email").value.trim();
    const address = document.getElementById("edit-ptn-address").value.trim();
    const city = document.getElementById("edit-ptn-city").value.trim();
    const state = document.getElementById("edit-ptn-state").value.trim();
    const pincode = document.getElementById("edit-ptn-pincode").value.trim();

    if (!name || !mobile || !email || !address || !city || !state || !pincode) {
      this.showToast("All text and location fields are required.", "error");
      return;
    }

    const partner = this.state.partnerList.find(f => f.appNumber === id);
    if (!partner) return;

    window.API.updatePartner(id, { name, mobile, email, address, city, state, pincode }).then(res => {
      if (!res || res.success === false) {
        this.showToast(res?.message || "Unable to update partner record.", "error");
        return;
      }

      this.reloadBackendList('partnerList', window.API.getPartners).then(() => {
        const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
        if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
        this.state.activityLogs[id].push({
          date: nowStr,
          action: "Edit Profile",
          admin: "Learnova Admin",
          remarks: "Partner profile records updated."
        });

        document.getElementById("partner-modal-mount").innerHTML = "";
        this.showToast("Partner profile updated successfully.", "success");
        this.renderAppShell();
      });
    }).catch(err => {
      this.showToast(err?.message || "Unable to update partner record.", "error");
    });
  },

  handlePartnerBulkAction: function(action) {
    const ids = this.state.partnerSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "activate") {
      this.showConfirmationDialog({
        title: "Bulk Activate Selected?",
        message: `Toggle status to Active for ${ids.length} selected partners.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const partner = this.state.partnerList.find(f => f.appNumber === fid);
            if (partner) partner.status = "Active";
          });
          this.state.partnerSelectedIds = [];
          this.showToast("Selected partner profiles activated.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "deactivate") {
      this.showConfirmationDialog({
        title: "Bulk Deactivate Selected?",
        message: `Toggle status to Inactive for ${ids.length} selected partners.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const partner = this.state.partnerList.find(f => f.appNumber === fid);
            if (partner) partner.status = "Inactive";
          });
          this.state.partnerSelectedIds = [];
          this.showToast("Selected partner profiles deactivated.", "warning");
          this.renderAppShell();
        }
      });
    } else if (action === "approve-commission") {
      this.showConfirmationDialog({
        title: "Bulk Approve Pending Commissions?",
        message: `Disburse pending commissions to ${ids.length} selected partners.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const partner = this.state.partnerList.find(f => f.appNumber === fid);
            if (partner) partner.pendingCommission = 0;
          });
          this.state.partnerSelectedIds = [];
          this.showToast("Selected partner pending commissions approved and paid.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "export") {
      window.API.exportPartners("csv", ids).then(res => {
        this.showToast(res.message, "success");
        this.state.partnerSelectedIds = [];
        this.renderAppShell();
      });
    }
  },

  // 24. Lead Management Workspace Action Handlers
  handleLeadSearch: function(val) {
    this.state.leadSearchQuery = val;
    this.state.leadSelectedIds = [];
    this.renderAppShell();
  },

  handleLeadSourceFilter: function(val) {
    this.state.leadSourceFilter = val;
    this.state.leadSelectedIds = [];
    this.renderAppShell();
  },

  handleLeadPriorityFilter: function(val) {
    this.state.leadPriorityFilter = val;
    this.state.leadSelectedIds = [];
    this.renderAppShell();
  },

  handleLeadStatusFilter: function(val) {
    this.state.leadStatusFilter = val;
    this.state.leadSelectedIds = [];
    this.renderAppShell();
  },

  toggleLeadSelect: function(id) {
    const idx = this.state.leadSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.leadSelectedIds.push(id);
    } else {
      this.state.leadSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleLeadSelectAll: function() {
    const list = this.state.leadList || [];
    const query = this.state.leadSearchQuery || "";
    const source = this.state.leadSourceFilter || "";
    const priority = this.state.leadPriorityFilter || "";
    const status = this.state.leadStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.email.toLowerCase().includes(query.toLowerCase());
      const matchesSource = source === "" || item.source.toLowerCase() === source.toLowerCase();
      const matchesPriority = priority === "" || item.priority.toLowerCase() === priority.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesSource && matchesPriority && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.leadSelectedIds.includes(id));

    if (allChecked) {
      this.state.leadSelectedIds = this.state.leadSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.leadSelectedIds.includes(id)) {
          this.state.leadSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewLeadProfile: function(id) {
    this.state.leadDetailsId = id;
    this.state.leadProfileTab = "details";
    this.renderAppShell();
  },

  setLeadProfileTab: function(id, tabId) {
    this.state.leadDetailsId = id;
    this.state.leadProfileTab = tabId;
    this.renderAppShell();
  },

  setLeadActiveTab: function(tabId) {
    this.state.leadActiveTab = tabId;
    this.state.leadSelectedIds = [];
    this.renderAppShell();
  },

  dismissLeadProfileDrawer: function() {
    this.state.leadDetailsId = null;
    this.renderAppShell();
  },

  handleLeadExport: function(format) {
    const ids = this.state.leadSelectedIds;
    window.API.exportLeads(format, ids).then(res => {
      this.showToast(res.message, "success");
    });
  },

  triggerLeadAction: function(action, id) {
    const logTrace = (fid, act, remark) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remark
      });
    };

    const lead = this.state.leadList.find(f => f.appNumber === id);
    if (!lead) return;

    if (action === "assign") {
      const mount = document.getElementById("lead-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Assign Rep for Lead ${id}</h3>
            ${window.Components.select({
              id: "assign-rep-select",
              options: [
                { value: "Ramesh Sharma", label: "Ramesh Sharma" },
                { value: "Anil Mehta", label: "Anil Mehta" },
                { value: "Vikram Sen", label: "Vikram Sen" }
              ],
              value: lead.assignedTo || "Ramesh Sharma"
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('lead-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Confirm Assign", onclick: `UI.submitLeadAssign('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "status") {
      const mount = document.getElementById("lead-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Update Status for Lead ${id}</h3>
            ${window.Components.select({
              id: "update-status-select",
              options: [
                { value: "New", label: "New Opportunity" },
                { value: "Contacted", label: "Contacted" },
                { value: "Qualified", label: "Qualified" },
                { value: "Demo Scheduled", label: "Demo Scheduled" },
                { value: "Negotiation", label: "Negotiation" },
                { value: "Converted", label: "Converted" },
                { value: "Lost", label: "Lost Opportunity" }
              ],
              value: lead.status
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('lead-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Update Status", onclick: `UI.submitLeadStatus('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "convert-student") {
      this.showConfirmationDialog({
        title: `Convert Lead ${lead.name} to Student?`,
        message: `This will mark the lead as Converted and create a new Approved Student record.`,
        onConfirm: () => {
          lead.status = "Converted";
          logTrace(id, "Converted", "Lead successfully converted to Student.");
          const newStudent = {
            appNumber: `STD-2026-00${this.state.studentList.length + 1}`,
            name: lead.name,
            mobile: lead.mobile,
            email: lead.email,
            course: "Full Stack Development",
            batch: "Morning Batch A",
            date: new Date().toISOString().slice(0, 10),
            status: "Approved"
          };
          this.state.studentList.push(newStudent);
          this.showToast(`Lead successfully converted to Student ID: ${newStudent.appNumber}`, "success");
          this.dismissLeadProfileDrawer();
          this.renderAppShell();
        }
      });
    } else if (action === "convert-franchise") {
      this.showConfirmationDialog({
        title: `Convert Lead ${lead.name} to Franchise?`,
        message: `This will mark the lead as Converted and create a new Approved Franchise Center Partner record.`,
        onConfirm: () => {
          lead.status = "Converted";
          logTrace(id, "Converted", "Lead successfully converted to Franchise Partner.");
          const newFranchise = {
            appNumber: `APP-2026-00${this.state.franchiseList.length + 1}`,
            name: lead.name,
            ownerName: lead.name,
            email: lead.email,
            mobile: lead.mobile,
            date: new Date().toISOString().slice(0, 10),
            status: "Active",
            model: "FOFO",
            revenue: 120000,
            address: "Main Business Block",
            city: "Pune",
            state: "Maharashtra",
            pincode: "411001",
            code: `FRAN-PUN-00${this.state.franchiseList.length + 1}`,
            agreementStatus: "Active",
            expiry: "2029-06-01",
            centers: []
          };
          this.state.franchiseList.push(newFranchise);
          this.showToast(`Lead successfully converted to Franchise ID: ${newFranchise.appNumber}`, "success");
          this.dismissLeadProfileDrawer();
          this.renderAppShell();
        }
      });
    } else if (action === "convert-investor") {
      this.showConfirmationDialog({
        title: `Convert Lead ${lead.name} to Investor?`,
        message: `This will mark the lead as Converted and create a new Approved Capital Investor record.`,
        onConfirm: () => {
          lead.status = "Converted";
          logTrace(id, "Converted", "Lead successfully converted to Capital Investor.");
          const newInvestor = {
            appNumber: `APP-2026-00${this.state.investorList.length + 1}`,
            name: lead.name,
            ownerName: lead.name,
            email: lead.email,
            mobile: lead.mobile,
            date: new Date().toISOString().slice(0, 10),
            status: "Active",
            investorType: "Individual",
            amount: 5000000,
            monthlyShare: 25000,
            bondStatus: "Active",
            address: "Capital Mansion",
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400001",
            withdrawals: []
          };
          this.state.investorList.push(newInvestor);
          this.showToast(`Lead successfully converted to Investor ID: ${newInvestor.appNumber}`, "success");
          this.dismissLeadProfileDrawer();
          this.renderAppShell();
        }
      });
    } else if (action === "convert-partner") {
      this.showConfirmationDialog({
        title: `Convert Lead ${lead.name} to Channel Partner?`,
        message: `This will mark the lead as Converted and create a new Approved Channel Partner record.`,
        onConfirm: () => {
          lead.status = "Converted";
          logTrace(id, "Converted", "Lead successfully converted to Channel Partner.");
          const newPartner = {
            appNumber: `APP-2026-00${this.state.partnerList.length + 1}`,
            name: lead.name,
            ownerName: lead.name,
            email: lead.email,
            mobile: lead.mobile,
            date: new Date().toISOString().slice(0, 10),
            status: "Active",
            experience: 5,
            totalLeads: 0,
            convertedLeads: 0,
            commission: 0,
            pendingCommission: 0,
            address: "Zonal Agencies Complex",
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560001",
            region: "South Zone",
            leadsList: []
          };
          this.state.partnerList.push(newPartner);
          this.showToast(`Lead successfully converted to Partner ID: ${newPartner.appNumber}`, "success");
          this.dismissLeadProfileDrawer();
          this.renderAppShell();
        }
      });
    } else if (action === "lost") {
      lead.status = "Lost";
      logTrace(id, "Marked Lost", "Lead marked as Lost Opportunity.");
      this.showToast(`Lead ${id} marked as Lost.`, "warning");
      this.renderAppShell();
    } else if (action === "delete") {
      this.showConfirmationDialog({
        title: "Delete Lead?",
        message: `Are you sure you want to permanently delete lead ${lead.name}?`,
        onConfirm: () => {
          this.state.leadList = this.state.leadList.filter(l => l.appNumber !== id);
          this.showToast(`Lead ${lead.name} deleted.`, "error");
          this.dismissLeadProfileDrawer();
          this.renderAppShell();
        }
      });
    }
  },

  submitLeadAssign: function(id) {
    const rep = document.getElementById("assign-rep-select").value;
    const lead = this.state.leadList.find(f => f.appNumber === id);
    if (!lead) return;

    window.API.assignLead(id, rep).then(() => {
      lead.assignedTo = rep;
      
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Assign Representative",
        admin: "Learnova Admin",
        remarks: `Assigned lead representative to: ${rep}`
      });

      document.getElementById("lead-modal-mount").innerHTML = "";
      this.showToast(`Lead ${id} assigned to ${rep}.`, "success");
      this.renderAppShell();
    });
  },

  submitLeadStatus: function(id) {
    const status = document.getElementById("update-status-select").value;
    const lead = this.state.leadList.find(f => f.appNumber === id);
    if (!lead) return;

    window.API.changeLeadStatus(id, status).then(() => {
      lead.status = status;
      
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Status Update",
        admin: "Learnova Admin",
        remarks: `Lead pipeline status shifted to: ${status}`
      });

      document.getElementById("lead-modal-mount").innerHTML = "";
      this.showToast(`Lead status updated to ${status}.`, "success");
      this.renderAppShell();
    });
  },

  submitAddLeadNote: function(id) {
    const input = document.getElementById("add-lead-note-input");
    const comment = input.value.trim();
    if (!comment) return;

    const lead = this.state.leadList.find(f => f.appNumber === id);
    if (!lead) return;

    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10);
    const timeStr = now.toTimeString().slice(0, 5);

    if (!lead.notesList) lead.notesList = [];
    lead.notesList.push({
      date: dateStr,
      time: timeStr,
      author: "Learnova Admin",
      comment: comment
    });

    const nowStr = now.toISOString().slice(0, 16).replace("T", " ");
    if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
    this.state.activityLogs[id].push({
      date: nowStr,
      action: "Note Added",
      admin: "Learnova Admin",
      remarks: `Representative logged follow-up notes details.`
    });

    input.value = "";
    this.showToast("Lead notes comments updated.", "success");
    this.renderAppShell();
  },

  triggerAddLead: function() {
    const mount = document.getElementById("lead-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Add Manual Lead</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "add-lead-name", label: "Full Name / Org", placeholder: "e.g. Ramesh Pillai", required: true })}
            ${window.Components.textInput({ id: "add-lead-mobile", label: "Mobile", placeholder: "e.g. 9876543210", required: true })}
            ${window.Components.textInput({ id: "add-lead-email", label: "Email", placeholder: "e.g. ramesh@marketing.demo", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead Source</label>
              ${window.Components.select({
                id: "add-lead-source",
                options: [
                  { value: "Website", label: "Website Enquiries" },
                  { value: "WhatsApp", label: "WhatsApp Chat" },
                  { value: "Phone Call", label: "Phone Call" },
                  { value: "Walk-in", label: "Walk-in Lead" },
                  { value: "Manual Entry", label: "Manual Entry" }
                ],
                value: "Manual Entry"
              })}
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Priority</label>
              ${window.Components.select({
                id: "add-lead-priority",
                options: [
                  { value: "Low", label: "Low Priority" },
                  { value: "Medium", label: "Medium Priority" },
                  { value: "High", label: "High Priority" },
                  { value: "Urgent", label: "Urgent Priority" }
                ],
                value: "Medium"
              })}
            </div>
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('lead-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Lead", onclick: "UI.submitAddLead()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitAddLead: function() {
    const name = document.getElementById("add-lead-name").value.trim();
    const mobile = document.getElementById("add-lead-mobile").value.trim();
    const email = document.getElementById("add-lead-email").value.trim();
    const source = document.getElementById("add-lead-source").value;
    const priority = document.getElementById("add-lead-priority").value;

    if (!name || !mobile || !email) {
      this.showToast("All text input fields are required.", "error");
      return;
    }

    const newLeadId = `APP-2026-0${this.state.leadList.length + 20}`;
    const newLead = {
      appNumber: newLeadId,
      name,
      mobile,
      email,
      source,
      priority,
      status: "New",
      assignedTo: "Ramesh Sharma",
      followupDate: new Date().toISOString().slice(0, 10),
      createdDate: new Date().toISOString().slice(0, 10),
      notesList: []
    };

    window.API.createLead(newLead).then(() => {
      this.state.leadList.push(newLead);
      
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[newLeadId]) this.state.activityLogs[newLeadId] = [];
      this.state.activityLogs[newLeadId].push({
        date: nowStr,
        action: "Created Lead",
        admin: "Learnova Admin",
        remarks: "Manual lead added successfully to pipeline."
      });

      document.getElementById("lead-modal-mount").innerHTML = "";
      this.showToast(`Manual lead ${newLeadId} registered.`, "success");
      this.renderAppShell();
    });
  },

  editLeadProfile: function(id) {
    const lead = this.state.leadList.find(f => f.appNumber === id);
    if (!lead) return;

    const mount = document.getElementById("lead-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Edit Lead ${id}</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "edit-lead-name", label: "Full Name / Org", value: lead.name, required: true })}
            ${window.Components.textInput({ id: "edit-lead-mobile", label: "Mobile", value: lead.mobile, required: true })}
            ${window.Components.textInput({ id: "edit-lead-email", label: "Email", value: lead.email, required: true })}
            ${window.Components.textInput({ id: "edit-lead-followup", label: "Follow-up Date", value: lead.followupDate || "", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('lead-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Changes", onclick: `UI.submitLeadEdit('${id}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitLeadEdit: function(id) {
    const name = document.getElementById("edit-lead-name").value.trim();
    const mobile = document.getElementById("edit-lead-mobile").value.trim();
    const email = document.getElementById("edit-lead-email").value.trim();
    const followup = document.getElementById("edit-lead-followup").value.trim();

    if (!name || !mobile || !email || !followup) {
      this.showToast("All text input fields are required.", "error");
      return;
    }

    const lead = this.state.leadList.find(f => f.appNumber === id);
    if (!lead) return;

    window.API.updateLead(id, { name, mobile, email, followup }).then(() => {
      lead.name = name;
      lead.mobile = mobile;
      lead.email = email;
      lead.followupDate = followup;

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Edit Lead Details",
        admin: "Learnova Admin",
        remarks: "Lead contact profile updated."
      });

      document.getElementById("lead-modal-mount").innerHTML = "";
      this.showToast("Lead details updated successfully.", "success");
      this.renderAppShell();
    });
  },

  handleLeadBulkAction: function(action) {
    const ids = this.state.leadSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "assign") {
      const mount = document.getElementById("lead-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Bulk Assign Representative</h3>
            ${window.Components.select({
              id: "bulk-assign-rep-select",
              options: [
                { value: "Ramesh Sharma", label: "Ramesh Sharma" },
                { value: "Anil Mehta", label: "Anil Mehta" },
                { value: "Vikram Sen", label: "Vikram Sen" }
              ],
              value: "Ramesh Sharma"
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('lead-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Confirm Assign", onclick: `UI.submitLeadBulkAssign()` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "status") {
      const mount = document.getElementById("lead-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Bulk Update Lead Status</h3>
            ${window.Components.select({
              id: "bulk-update-status-select",
              options: [
                { value: "New", label: "New Opportunity" },
                { value: "Contacted", label: "Contacted" },
                { value: "Qualified", label: "Qualified" },
                { value: "Demo Scheduled", label: "Demo Scheduled" },
                { value: "Negotiation", label: "Negotiation" },
                { value: "Converted", label: "Converted" },
                { value: "Lost", label: "Lost Opportunity" }
              ],
              value: "Contacted"
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('lead-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Update Status", onclick: `UI.submitLeadBulkStatus()` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "delete") {
      this.showConfirmationDialog({
        title: "Bulk Delete Selected Leads?",
        message: `Are you sure you want to permanently delete the ${ids.length} selected leads?`,
        onConfirm: () => {
          this.state.leadList = this.state.leadList.filter(l => !ids.includes(l.appNumber));
          this.state.leadSelectedIds = [];
          this.showToast("Selected leads deleted.", "error");
          this.renderAppShell();
        }
      });
    } else if (action === "export") {
      window.API.exportLeads("csv", ids).then(res => {
        this.showToast(res.message, "success");
        this.state.leadSelectedIds = [];
        this.renderAppShell();
      });
    }
  },

  submitLeadBulkAssign: function() {
    const rep = document.getElementById("bulk-assign-rep-select").value;
    const ids = this.state.leadSelectedIds || [];

    ids.forEach(fid => {
      const lead = this.state.leadList.find(f => f.appNumber === fid);
      if (lead) lead.assignedTo = rep;
    });

    document.getElementById("lead-modal-mount").innerHTML = "";
    this.state.leadSelectedIds = [];
    this.showToast(`Selected leads assigned to ${rep}.`, "success");
    this.renderAppShell();
  },

  submitLeadBulkStatus: function() {
    const status = document.getElementById("bulk-update-status-select").value;
    const ids = this.state.leadSelectedIds || [];

    ids.forEach(fid => {
      const lead = this.state.leadList.find(f => f.appNumber === fid);
      if (lead) lead.status = status;
    });

    document.getElementById("lead-modal-mount").innerHTML = "";
    this.state.leadSelectedIds = [];
    this.showToast(`Selected leads status updated to ${status}.`, "success");
    this.renderAppShell();
  },

  // 24. Document Management Workspace Action Handlers
  handleDocSearch: function(val) {
    this.state.docSearchQuery = val;
    this.state.docSelectedIds = [];
    this.renderAppShell();
  },

  handleDocCatFilter: function(val) {
    this.state.docCatFilter = val;
    this.state.docSelectedIds = [];
    this.renderAppShell();
  },

  handleDocTypeFilter: function(val) {
    this.state.docTypeFilter = val;
    this.state.docSelectedIds = [];
    this.renderAppShell();
  },

  handleDocStatusFilter: function(val) {
    this.state.docStatusFilter = val;
    this.state.docSelectedIds = [];
    this.renderAppShell();
  },

  toggleDocSelect: function(id) {
    const idx = this.state.docSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.docSelectedIds.push(id);
    } else {
      this.state.docSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleDocSelectAll: function() {
    const list = this.state.documentList || [];
    const query = this.state.docSearchQuery || "";
    const cat = this.state.docCatFilter || "";
    const type = this.state.docTypeFilter || "";
    const status = this.state.docStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.relatedEntityName.toLowerCase().includes(query.toLowerCase());
      const matchesCat = cat === "" || item.category.toLowerCase() === cat.toLowerCase();
      const matchesType = type === "" || item.fileType.toLowerCase() === type.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesCat && matchesType && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.docSelectedIds.includes(id));

    if (allChecked) {
      this.state.docSelectedIds = this.state.docSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.docSelectedIds.includes(id)) {
          this.state.docSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewDocProfile: function(id) {
    this.state.docDetailsId = id;
    this.state.docProfileTab = "info";
    this.renderAppShell();
  },

  setDocProfileTab: function(id, tabId) {
    this.state.docDetailsId = id;
    this.state.docProfileTab = tabId;
    this.renderAppShell();
  },

  setDocActiveTab: function(tabId) {
    this.state.docActiveTab = tabId;
    this.state.docSelectedIds = [];
    this.renderAppShell();
  },

  dismissDocProfileDrawer: function() {
    this.state.docDetailsId = null;
    this.renderAppShell();
  },

  triggerDocAction: function(action, id) {
    const logTrace = (fid, act, remarks) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remarks
      });
    };

    const doc = this.state.documentList.find(f => f.appNumber === id);
    if (!doc) return;

    if (action === "download") {
      window.API.downloadDocument(id).then(() => {
        this.showToast(`Document ${doc.name} download compiled and triggered.`, "success");
      });
    } else if (action === "verify") {
      window.API.verifyDocument(id).then(() => {
        doc.status = "Verified";
        logTrace(id, "Verified", "Document marked as Verified in system registry.");
        this.showToast(`Document ${id} successfully Verified.`, "success");
        this.renderAppShell();
      });
    } else if (action === "reject") {
      window.API.rejectDocument(id).then(() => {
        doc.status = "Rejected";
        logTrace(id, "Rejected", "Document verification failed. Status Rejected.");
        this.showToast(`Document ${id} marked as Rejected.`, "error");
        this.renderAppShell();
      });
    } else if (action === "replace") {
      const mount = document.getElementById("doc-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('doc-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Replace Document ${id}</h3>
            ${window.Components.textInput({ id: "replace-doc-notes", label: "Version Notes", placeholder: "e.g. Uploaded revised scanned contract with notary stamps...", required: true })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('doc-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Confirm Replace", onclick: `UI.submitDocReplace('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "move") {
      const mount = document.getElementById("doc-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('doc-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Move Doc Category: ${id}</h3>
            ${window.Components.select({
              id: "move-doc-cat-select",
              options: [
                { value: "Agreements", label: "Agreements Contract" },
                { value: "Identity Proof", label: "Identity Proof KYC" },
                { value: "Certificates", label: "Training Certificates" },
                { value: "Invoices", label: "Billing Invoices" },
                { value: "Business Card", label: "Business Card" }
              ],
              value: doc.category
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('doc-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Move Folder", onclick: `UI.submitDocMove('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "delete") {
      this.showConfirmationDialog({
        title: "Delete Document?",
        message: `Are you sure you want to permanently delete document ${doc.name}?`,
        onConfirm: () => {
          this.state.documentList = this.state.documentList.filter(l => l.appNumber !== id);
          this.showToast(`Document ${doc.name} deleted.`, "error");
          this.dismissDocProfileDrawer();
          this.renderAppShell();
        }
      });
    }
  },

  submitDocReplace: function(id) {
    const notes = document.getElementById("replace-doc-notes").value.trim();
    if (!notes) {
      this.showToast("Replacement notes are required.", "error");
      return;
    }

    const doc = this.state.documentList.find(f => f.appNumber === id);
    if (!doc) return;

    window.API.replaceDocument(id, { notes }).then(() => {
      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10);
      
      if (!doc.versionHistory) doc.versionHistory = [];
      const nextVer = `V${doc.versionHistory.length + 2}`;
      doc.versionHistory.unshift({
        ver: nextVer,
        date: dateStr,
        author: "Learnova Admin",
        notes: notes
      });

      const nowStr = now.toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "File Replaced",
        admin: "Learnova Admin",
        remarks: `Replaced document. Version rolled to: ${nextVer}. Change notes: ${notes}`
      });

      document.getElementById("doc-modal-mount").innerHTML = "";
      this.showToast(`Document replaced successfully. version: ${nextVer}`, "success");
      this.renderAppShell();
    });
  },

  submitDocMove: function(id) {
    const cat = document.getElementById("move-doc-cat-select").value;
    const doc = this.state.documentList.find(f => f.appNumber === id);
    if (!doc) return;

    doc.category = cat;

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
    this.state.activityLogs[id].push({
      date: nowStr,
      action: "Category Move",
      admin: "Learnova Admin",
      remarks: `Moved document registry location to category: ${cat}`
    });

    document.getElementById("doc-modal-mount").innerHTML = "";
    this.showToast(`Document moved to ${cat}.`, "success");
    this.renderAppShell();
  },

  triggerUploadDoc: function() {
    const mount = document.getElementById("doc-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('doc-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Upload Document</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "upload-doc-name", label: "Document File Name", placeholder: "e.g. PAN_Verification_Proof.pdf", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Document Category</label>
              ${window.Components.select({
                id: "upload-doc-cat",
                options: [
                  { value: "Agreements", label: "Agreements Contract" },
                  { value: "Identity Proof", label: "Identity Proof KYC" },
                  { value: "Certificates", label: "Training Certificates" },
                  { value: "Invoices", label: "Billing Invoices" },
                  { value: "Business Card", label: "Business Card" }
                ],
                value: "Identity Proof"
              })}
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Format</label>
              ${window.Components.select({
                id: "upload-doc-type",
                options: [
                  { value: "PDF", label: "PDF Document" },
                  { value: "JPG", label: "JPG Image" },
                  { value: "PNG", label: "PNG Image" },
                  { value: "ZIP", label: "ZIP Archive" }
                ],
                value: "PDF"
              })}
            </div>
            ${window.Components.textInput({ id: "upload-doc-entity", label: "Linked Entity Name / ID", placeholder: "e.g. STD-2026-003 (Suresh Pillai)", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('doc-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Upload File", onclick: "UI.submitUploadDoc()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitUploadDoc: function() {
    const name = document.getElementById("upload-doc-name").value.trim();
    const cat = document.getElementById("upload-doc-cat").value;
    const type = document.getElementById("upload-doc-type").value;
    const entity = document.getElementById("upload-doc-entity").value.trim();

    if (!name || !entity) {
      this.showToast("All text input fields are required.", "error");
      return;
    }

    const newDocId = `DOC-2026-00${this.state.documentList.length + 1}`;
    const newDoc = {
      appNumber: newDocId,
      name,
      category: cat,
      relatedEntityName: entity,
      uploadedBy: "Learnova Admin",
      uploadDate: new Date().toISOString().slice(0, 10),
      status: "Pending",
      fileType: type,
      versionHistory: [
        { ver: "V1", date: new Date().toISOString().slice(0, 10), author: "Learnova Admin", notes: "Initial file upload." }
      ]
    };

    window.API.uploadDocument(newDoc).then(() => {
      this.state.documentList.push(newDoc);

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[newDocId]) this.state.activityLogs[newDocId] = [];
      this.state.activityLogs[newDocId].push({
        date: nowStr,
        action: "Uploaded File",
        admin: "Learnova Admin",
        remarks: `File successfully registered in category: ${cat}. Linked entity: ${entity}`
      });

      document.getElementById("doc-modal-mount").innerHTML = "";
      this.showToast(`Manual document ${newDocId} uploaded.`, "success");
      this.renderAppShell();
    });
  },

  handleDocBulkAction: function(action) {
    const ids = this.state.docSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "verify") {
      this.showConfirmationDialog({
        title: "Bulk Verify Selected Documents?",
        message: `Verify ${ids.length} selected document formats in system registry.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const doc = this.state.documentList.find(f => f.appNumber === fid);
            if (doc) doc.status = "Verified";
          });
          this.state.docSelectedIds = [];
          this.showToast("Selected documents verified.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "reject") {
      this.showConfirmationDialog({
        title: "Bulk Reject Selected Documents?",
        message: `Reject ${ids.length} selected document formats in system registry.`,
        onConfirm: () => {
          ids.forEach(fid => {
            const doc = this.state.documentList.find(f => f.appNumber === fid);
            if (doc) doc.status = "Rejected";
          });
          this.state.docSelectedIds = [];
          this.showToast("Selected documents verification rejected.", "warning");
          this.renderAppShell();
        }
      });
    } else if (action === "move") {
      const mount = document.getElementById("doc-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('doc-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Bulk Move Doc Category</h3>
            ${window.Components.select({
              id: "bulk-move-doc-cat",
              options: [
                { value: "Agreements", label: "Agreements Contract" },
                { value: "Identity Proof", label: "Identity Proof KYC" },
                { value: "Certificates", label: "Training Certificates" },
                { value: "Invoices", label: "Billing Invoices" },
                { value: "Business Card", label: "Business Card" }
              ],
              value: "Identity Proof"
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('doc-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Move Selected", onclick: `UI.submitDocBulkMove()` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "download") {
      this.showToast(`Archive package compiled and download triggered for ${ids.length} files.`, "success");
      this.state.docSelectedIds = [];
      this.renderAppShell();
    } else if (action === "delete") {
      this.showConfirmationDialog({
        title: "Bulk Delete Selected Documents?",
        message: `Permanently delete the ${ids.length} selected documents?`,
        onConfirm: () => {
          this.state.documentList = this.state.documentList.filter(l => !ids.includes(l.appNumber));
          this.state.docSelectedIds = [];
          this.showToast("Selected documents deleted.", "error");
          this.renderAppShell();
        }
      });
    }
  },

  submitDocBulkMove: function() {
    const cat = document.getElementById("bulk-move-doc-cat").value;
    const ids = this.state.docSelectedIds || [];

    ids.forEach(fid => {
      const doc = this.state.documentList.find(f => f.appNumber === fid);
      if (doc) doc.category = cat;
    });

    document.getElementById("doc-modal-mount").innerHTML = "";
    this.state.docSelectedIds = [];
    this.showToast(`Selected documents moved to category: ${cat}.`, "success");
    this.renderAppShell();
  },

  // 25. Payment Management Workspace Action Handlers
  handlePaySearch: function(val) {
    this.state.paySearchQuery = val;
    this.state.paySelectedIds = [];
    this.renderAppShell();
  },

  handlePayCatFilter: function(val) {
    this.state.payCatFilter = val;
    this.state.paySelectedIds = [];
    this.renderAppShell();
  },

  handlePayMethodFilter: function(val) {
    this.state.payMethodFilter = val;
    this.state.paySelectedIds = [];
    this.renderAppShell();
  },

  handlePayStatusFilter: function(val) {
    this.state.payStatusFilter = val;
    this.state.paySelectedIds = [];
    this.renderAppShell();
  },

  togglePaySelect: function(id) {
    const idx = this.state.paySelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.paySelectedIds.push(id);
    } else {
      this.state.paySelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  togglePaySelectAll: function() {
    const list = this.state.paymentList || [];
    const query = this.state.paySearchQuery || "";
    const cat = this.state.payCatFilter || "";
    const method = this.state.payMethodFilter || "";
    const status = this.state.payStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.refNo.toLowerCase().includes(query.toLowerCase());
      const matchesCat = cat === "" || item.category.toLowerCase() === cat.toLowerCase();
      const matchesMethod = method === "" || item.method.toLowerCase() === method.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesCat && matchesMethod && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.paySelectedIds.includes(id));

    if (allChecked) {
      this.state.paySelectedIds = this.state.paySelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.paySelectedIds.includes(id)) {
          this.state.paySelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewPayProfile: function(id) {
    this.state.payDetailsId = id;
    this.state.payProfileTab = "details";
    this.renderAppShell();
  },

  setPayProfileTab: function(id, tabId) {
    this.state.payDetailsId = id;
    this.state.payProfileTab = tabId;
    this.renderAppShell();
  },

  setPayActiveTab: function(tabId) {
    this.state.payActiveTab = tabId;
    this.state.paySelectedIds = [];
    this.renderAppShell();
  },

  dismissPayProfileDrawer: function() {
    this.state.payDetailsId = null;
    this.renderAppShell();
  },

  triggerPayAction: function(action, id) {
    const logTrace = (fid, act, remarks) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remarks
      });
    };

    const pay = this.state.paymentList.find(f => f.appNumber === id);
    if (!pay) return;

    if (action === "download-receipt") {
      window.API.downloadReceipt(id).then(() => {
        this.showToast(`Receipt PDF download generated for ${pay.appNumber}.`, "success");
      });
    } else if (action === "generate-invoice") {
      window.API.generateInvoice(id).then(() => {
        this.showToast(`Tax Invoice PDF successfully compiled for ${pay.refNo}.`, "success");
      });
    } else if (action === "paid") {
      window.API.markPaymentPaid(id).then(() => {
        pay.status = "Paid";
        pay.paymentDate = new Date().toISOString().slice(0, 10);
        logTrace(id, "Mark Paid", "Payment marked as Paid in Ledger accounts.");
        this.showToast(`Transaction ${id} settled as Paid.`, "success");
        this.renderAppShell();
      });
    } else if (action === "pending") {
      pay.status = "Pending";
      logTrace(id, "Mark Pending", "Payment marked as Pending.");
      this.showToast(`Transaction ${id} reverted to Pending.`, "warning");
      this.renderAppShell();
    } else if (action === "refund") {
      this.showConfirmationDialog({
        title: "Refund Collection Payout?",
        message: `Are you sure you want to issue a full refund of ₹${pay.amount.toLocaleString()} for transaction ${id}? This action is mock-only but updates ledger records.`,
        onConfirm: () => {
          window.API.refundPayment(id).then(() => {
            pay.status = "Refunded";
            logTrace(id, "Refund Payout", `Reversed gross collection amount of ₹${pay.amount.toLocaleString()} back to payer.`);
            this.showToast(`Gross refund initiated for transaction ${id}.`, "error");
            this.renderAppShell();
          });
        }
      });
    } else if (action === "delete") {
      this.showConfirmationDialog({
        title: "Delete Payment Record?",
        message: `Are you sure you want to delete the payment record ${id} from ledger?`,
        onConfirm: () => {
          this.state.paymentList = this.state.paymentList.filter(l => l.appNumber !== id);
          this.showToast(`Payment ${id} deleted from Ledger.`, "error");
          this.dismissPayProfileDrawer();
          this.renderAppShell();
        }
      });
    }
  },

  triggerRecordPay: function() {
    const mount = document.getElementById("pay-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('pay-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Record Payment</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "record-pay-name", label: "Payer Full Name", placeholder: "e.g. Suresh Pillai", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment Category</label>
              ${window.Components.select({
                id: "record-pay-cat",
                options: [
                  { value: "Student Fees", label: "Student Tuition Fees" },
                  { value: "Franchise Fees", label: "Franchise Royalty Fees" },
                  { value: "Investor Transactions", label: "Investor Capital Funding" },
                  { value: "Revenue Sharing", label: "Revenue Sharing Payouts" },
                  { value: "Training Fees", label: "Training & Onboarding Fees" }
                ],
                value: "Student Fees"
              })}
            </div>
            ${window.Components.textInput({ id: "record-pay-amount", label: "Amount (INR)", placeholder: "e.g. 45000", type: "number", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment Method</label>
              ${window.Components.select({
                id: "record-pay-method",
                options: [
                  { value: "Cash", label: "Cash Collections" },
                  { value: "UPI", label: "UPI Instant Transfer" },
                  { value: "Bank Transfer", label: "Direct Bank Transfer" },
                  { value: "Cheque", label: "Cheque Clearing" }
                ],
                value: "Cash"
              })}
            </div>
            ${window.Components.textInput({ id: "record-pay-due", label: "Due Date", type: "date", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('pay-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Record Payment", onclick: "UI.submitRecordPay()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitRecordPay: function() {
    const name = document.getElementById("record-pay-name").value.trim();
    const cat = document.getElementById("record-pay-cat").value;
    const amountStr = document.getElementById("record-pay-amount").value.trim();
    const method = document.getElementById("record-pay-method").value;
    const due = document.getElementById("record-pay-due").value;

    if (!name || !amountStr || !due) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) {
      this.showToast("Please enter a valid positive amount.", "error");
      return;
    }

    const nextIdx = this.state.paymentList.length + 1;
    const newPayId = `PAY-2026-00${nextIdx}`;
    const newRefNo = `REF-2026-90${nextIdx}`;

    const newPay = {
      appNumber: newPayId,
      refNo: newRefNo,
      name,
      category: cat,
      amount,
      method,
      status: "Pending",
      paymentDate: new Date().toISOString().slice(0, 10),
      dueDate: due
    };

    window.API.createPayment(newPay).then(() => {
      this.state.paymentList.push(newPay);

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[newPayId]) this.state.activityLogs[newPayId] = [];
      this.state.activityLogs[newPayId].push({
        date: nowStr,
        action: "Logged Collection",
        admin: "Learnova Admin",
        remarks: `Logged pending payment reference from payee: ${name}. Category: ${cat}. Amount: ₹${amount.toLocaleString()}`
      });

      document.getElementById("pay-modal-mount").innerHTML = "";
      this.showToast(`Manual cash payment reference ${newPayId} logged.`, "success");
      this.renderAppShell();
    });
  },

  handlePayBulkAction: function(action) {
    const ids = this.state.paySelectedIds || [];
    if (ids.length === 0) return;

    if (action === "paid") {
      this.showConfirmationDialog({
        title: "Bulk Mark Paid Selected Payments?",
        message: `Mark the ${ids.length} selected transaction items as Paid in Ledger?`,
        onConfirm: () => {
          ids.forEach(fid => {
            const pay = this.state.paymentList.find(f => f.appNumber === fid);
            if (pay) {
              pay.status = "Paid";
              pay.paymentDate = new Date().toISOString().slice(0, 10);
            }
          });
          this.state.paySelectedIds = [];
          this.showToast("Selected payments settled as Paid.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "download") {
      this.showToast(`Archive package compiled and receipts download triggered for ${ids.length} payments.`, "success");
      this.state.paySelectedIds = [];
      this.renderAppShell();
    } else if (action === "invoice") {
      this.showToast(`Tax invoices PDFs batch compilation triggered for ${ids.length} transactions.`, "success");
      this.state.paySelectedIds = [];
      this.renderAppShell();
    } else if (action === "export") {
      this.showToast(`Financial ledger exports compiled for ${ids.length} items in CSV format.`, "success");
      this.state.paySelectedIds = [];
      this.renderAppShell();
    }
  },

  // 26. Revenue Sharing Workspace Action Handlers
  handleRevSearch: function(val) {
    this.state.revSearchQuery = val;
    this.state.revSelectedIds = [];
    this.renderAppShell();
  },

  handleRevSourceFilter: function(val) {
    this.state.revSourceFilter = val;
    this.state.revSelectedIds = [];
    this.renderAppShell();
  },

  handleRevStatusFilter: function(val) {
    this.state.revStatusFilter = val;
    this.state.revSelectedIds = [];
    this.renderAppShell();
  },

  toggleRevSelect: function(id) {
    const idx = this.state.revSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.revSelectedIds.push(id);
    } else {
      this.state.revSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleRevSelectAll: function() {
    const list = this.state.revenueSharingList || [];
    const query = this.state.revSearchQuery || "";
    const source = this.state.revSourceFilter || "";
    const status = this.state.revStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase());
      const matchesSource = source === "" || item.source.toLowerCase() === source.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesSource && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.revSelectedIds.includes(id));

    if (allChecked) {
      this.state.revSelectedIds = this.state.revSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.revSelectedIds.includes(id)) {
          this.state.revSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewRevProfile: function(id) {
    this.state.revDetailsId = id;
    this.state.revProfileTab = "info";
    this.renderAppShell();
  },

  setRevProfileTab: function(id, tabId) {
    this.state.revDetailsId = id;
    this.state.revProfileTab = tabId;
    this.renderAppShell();
  },

  setRevActiveTab: function(tabId) {
    this.state.revActiveTab = tabId;
    this.state.revSelectedIds = [];
    this.renderAppShell();
  },

  dismissRevProfileDrawer: function() {
    this.state.revDetailsId = null;
    this.renderAppShell();
  },

  triggerRevAction: function(action, id) {
    const logTrace = (fid, act, remarks) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remarks
      });
    };

    const record = this.state.revenueSharingList.find(f => f.appNumber === id);
    if (!record) return;

    if (action === "generate-statement") {
      window.API.generateRevenueStatement(id).then(() => {
        this.showToast(`Dividend Statement PDF generated for ${record.appNumber}.`, "success");
      });
    } else if (action === "approve") {
      window.API.approveSettlement(id).then(() => {
        record.status = "Processing";
        logTrace(id, "Approve Settlement", "Approved dividend distribution calculations. Settlement shifted to Processing.");
        this.showToast(`Settlement approved for processing for ${record.name}.`, "success");
        this.renderAppShell();
      });
    } else if (action === "paid") {
      window.API.markSettlementPaid(id).then(() => {
        record.status = "Paid";
        record.settlementDate = new Date().toISOString().slice(0, 10);
        logTrace(id, "Mark Paid", "Dividend payouts completed successfully. Bank settlement cleared.");
        this.showToast(`Dividend share of ₹${record.shareAmount.toLocaleString()} paid to ${record.name}.`, "success");
        this.renderAppShell();
      });
    } else if (action === "cancel") {
      record.status = "Cancelled";
      logTrace(id, "Cancel Share", "Settlement share distribution cancelled.");
      this.showToast(`Settlement cancelled for ${record.name}.`, "error");
      this.renderAppShell();
    } else if (action === "edit") {
      const mount = document.getElementById("rev-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('rev-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Edit Share % for ${record.name}</h3>
            ${window.Components.textInput({ id: "edit-rev-pct", label: "Equity Share Percentage (%)", placeholder: "e.g. 2.5", type: "number", value: record.sharePercentage.toString() })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('rev-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Save Share", onclick: `UI.submitRevEdit('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    }
  },

  submitRevEdit: function(id) {
    const pctStr = document.getElementById("edit-rev-pct").value.trim();
    if (!pctStr) {
      this.showToast("Equity percentage is required.", "error");
      return;
    }

    const pct = parseFloat(pctStr);
    if (isNaN(pct) || pct < 0 || pct > 100) {
      this.showToast("Please enter a valid share percentage (0-100).", "error");
      return;
    }

    const record = this.state.revenueSharingList.find(f => f.appNumber === id);
    if (!record) return;

    window.API.updateRevenueShare(id, { sharePercentage: pct }).then(() => {
      const oldPct = record.sharePercentage;
      record.sharePercentage = pct;
      record.shareAmount = Math.round(record.revenueGenerated * (pct / 100));

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Edit Share Percentage",
        admin: "Learnova Admin",
        remarks: `Updated equity share percentage from ${oldPct}% to ${pct}%. Recalculated Gross Payout: ₹${record.shareAmount.toLocaleString()}`
      });

      document.getElementById("rev-modal-mount").innerHTML = "";
      this.showToast("Share percentage updated successfully.", "success");
      this.renderAppShell();
    });
  },

  triggerRecalculateRev: function() {
    const mount = document.getElementById("rev-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('rev-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Recalculate Revenue Share</h3>
          <p class="text-xs text-slate-500">Recalculates all pending dividends shares allocations based on gross monthly revenue inputs.</p>
          ${window.Components.textInput({ id: "recalc-gross-revenue", label: "Gross Monthly Revenue (INR)", placeholder: "e.g. 1500000", type: "number", value: "1500000" })}
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('rev-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Run Calculations", onclick: "UI.submitRecalculateRev()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitRecalculateRev: function() {
    const grossStr = document.getElementById("recalc-gross-revenue").value.trim();
    if (!grossStr) {
      this.showToast("Gross monthly revenue amount is required.", "error");
      return;
    }

    const gross = parseFloat(grossStr);
    if (isNaN(gross) || gross <= 0) {
      this.showToast("Please enter a valid positive revenue amount.", "error");
      return;
    }

    window.API.calculateRevenueShare({ grossRevenue: gross }).then(() => {
      const list = this.state.revenueSharingList || [];
      list.forEach(record => {
        if (record.status === "Pending") {
          record.revenueGenerated = gross;
          record.shareAmount = Math.round(gross * (record.sharePercentage / 100));
        }
      });

      document.getElementById("rev-modal-mount").innerHTML = "";
      this.showToast("Revenue sharing dividends successfully recalculated.", "success");
      this.renderAppShell();
    });
  },

  handleRevBulkAction: function(action) {
    const ids = this.state.revSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "approve") {
      this.showConfirmationDialog({
        title: "Bulk Approve Selected Settlements?",
        message: `Approve the ${ids.length} selected settlements calculation for processing?`,
        onConfirm: () => {
          ids.forEach(fid => {
            const record = this.state.revenueSharingList.find(f => f.appNumber === fid);
            if (record && record.status === "Pending") record.status = "Processing";
          });
          this.state.revSelectedIds = [];
          this.showToast("Selected settlements approved.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "paid") {
      this.showConfirmationDialog({
        title: "Bulk Settle Selected Payouts?",
        message: `Mark the ${ids.length} selected processing payouts as Paid?`,
        onConfirm: () => {
          ids.forEach(fid => {
            const record = this.state.revenueSharingList.find(f => f.appNumber === fid);
            if (record && record.status === "Processing") {
              record.status = "Paid";
              record.settlementDate = new Date().toISOString().slice(0, 10);
            }
          });
          this.state.revSelectedIds = [];
          this.showToast("Selected settlements paid.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "statements") {
      this.showToast(`Statements batch compilation triggered for ${ids.length} investors dividends.`, "success");
      this.state.revSelectedIds = [];
      this.renderAppShell();
    } else if (action === "export") {
      window.API.exportRevenueSharing("csv", ids).then(res => {
        this.showToast(res.message, "success");
        this.state.revSelectedIds = [];
        this.renderAppShell();
      });
    }
  },

  // 27. Training Management Workspace Action Handlers
  handleCourseSearch: function(val) {
    this.state.courseSearchQuery = val;
    this.state.courseSelectedIds = [];
    this.renderAppShell();
  },

  handleCourseAudienceFilter: function(val) {
    this.state.courseAudienceFilter = val;
    this.state.courseSelectedIds = [];
    this.renderAppShell();
  },

  handleCourseTrainerFilter: function(val) {
    this.state.courseTrainerFilter = val;
    this.state.courseSelectedIds = [];
    this.renderAppShell();
  },

  handleCourseStatusFilter: function(val) {
    this.state.courseStatusFilter = val;
    this.state.courseSelectedIds = [];
    this.renderAppShell();
  },

  toggleCourseSelect: function(id) {
    const idx = this.state.courseSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.courseSelectedIds.push(id);
    } else {
      this.state.courseSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleCourseSelectAll: function() {
    const list = this.state.courseList || [];
    const query = this.state.courseSearchQuery || "";
    const audience = this.state.courseAudienceFilter || "";
    const trainer = this.state.courseTrainerFilter || "";
    const status = this.state.courseStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.trainer.toLowerCase().includes(query.toLowerCase());
      const matchesAudience = audience === "" || item.targetAudience.toLowerCase() === audience.toLowerCase();
      const matchesTrainer = trainer === "" || item.trainer.toLowerCase() === trainer.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesAudience && matchesTrainer && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.courseSelectedIds.includes(id));

    if (allChecked) {
      this.state.courseSelectedIds = this.state.courseSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.courseSelectedIds.includes(id)) {
          this.state.courseSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewCourseProfile: function(id) {
    this.state.courseDetailsId = id;
    this.state.courseProfileTab = "info";
    this.renderAppShell();
  },

  setCourseProfileTab: function(id, tabId) {
    this.state.courseDetailsId = id;
    this.state.courseProfileTab = tabId;
    this.renderAppShell();
  },

  setCourseActiveTab: function(tabId) {
    this.state.courseActiveTab = tabId;
    this.state.courseSelectedIds = [];
    this.renderAppShell();
  },

  dismissCourseProfileDrawer: function() {
    this.state.courseDetailsId = null;
    this.renderAppShell();
  },

  triggerCourseAction: function(action, id) {
    const logTrace = (fid, act, remarks) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remarks
      });
    };

    const course = this.state.courseList.find(f => f.appNumber === id);
    if (!course) return;

    if (action === "archive") {
      this.showConfirmationDialog({
        title: "Archive Course?",
        message: `Are you sure you want to archive the course: ${course.name}? It will no longer accept new student/franchisee enrollments.`,
        onConfirm: () => {
          course.status = "Archived";
          logTrace(id, "Archive Course", "Course status transitioned to Archived.");
          this.showToast(`Course ${course.name} archived.`, "warning");
          this.renderAppShell();
        }
      });
    } else if (action === "delete") {
      this.showConfirmationDialog({
        title: "Delete Course?",
        message: `Permanently delete the course: ${course.name}? This will clear all progress audits logs.`,
        onConfirm: () => {
          this.state.courseList = this.state.courseList.filter(l => l.appNumber !== id);
          this.showToast(`Course ${course.name} deleted.`, "error");
          this.dismissCourseProfileDrawer();
          this.renderAppShell();
        }
      });
    } else if (action === "assign-trainer") {
      const mount = document.getElementById("course-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('course-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Assign Trainer to ${id}</h3>
            ${window.Components.select({
              id: "assign-course-trainer-select",
              options: [
                { value: "Anil Mehta", label: "Anil Mehta" },
                { value: "Vikram Sen", label: "Vikram Sen" },
                { value: "Ramesh Sharma", label: "Ramesh Sharma" }
              ],
              value: course.trainer
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('course-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Confirm Assignment", onclick: `UI.submitCourseTrainerAssign('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "enroll") {
      const mount = document.getElementById("course-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('course-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Enroll Learners into ${id}</h3>
            ${window.Components.textInput({ id: "enroll-learners-names", label: "Learner Name(s)", placeholder: "e.g. Rohini Roy, Sanjay Sen...", required: true })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('course-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Enroll Learners", onclick: `UI.submitCourseEnroll('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "edit") {
      const mount = document.getElementById("course-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('course-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Edit Course ${id}</h3>
            <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
              ${window.Components.textInput({ id: "edit-course-name", label: "Course Name", value: course.name, required: true })}
              ${window.Components.textInput({ id: "edit-course-duration", label: "Duration", value: course.duration, required: true })}
              ${window.Components.textInput({ id: "edit-course-pre", label: "Prerequisites", value: course.prerequisites || "", required: true })}
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('course-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Save Changes", onclick: `UI.submitCourseEdit('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    }
  },

  submitCourseTrainerAssign: function(id) {
    const trainer = document.getElementById("assign-course-trainer-select").value;
    const course = this.state.courseList.find(f => f.appNumber === id);
    if (!course) return;

    window.API.assignTrainer(id, trainer).then(() => {
      const oldTrainer = course.trainer;
      course.trainer = trainer;

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Assign Trainer",
        admin: "Learnova Admin",
        remarks: `Reassigned course representative trainer from ${oldTrainer} to ${trainer}.`
      });

      document.getElementById("course-modal-mount").innerHTML = "";
      this.showToast(`Trainer ${trainer} assigned successfully.`, "success");
      this.renderAppShell();
    });
  },

  submitCourseEnroll: function(id) {
    const names = document.getElementById("enroll-learners-names").value.trim();
    if (!names) {
      this.showToast("Learner name is required.", "error");
      return;
    }

    const course = this.state.courseList.find(f => f.appNumber === id);
    if (!course) return;

    const learnersCount = names.split(",").length;

    window.API.enrollUsers(id, names.split(",")).then(() => {
      course.enrollments += learnersCount;

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Enroll Users",
        admin: "Learnova Admin",
        remarks: `Enrolled ${learnersCount} user(s) into course curriculum: ${names}`
      });

      document.getElementById("course-modal-mount").innerHTML = "";
      this.showToast(`Successfully enrolled ${learnersCount} learners.`, "success");
      this.renderAppShell();
    });
  },

  submitCourseEdit: function(id) {
    const name = document.getElementById("edit-course-name").value.trim();
    const duration = document.getElementById("edit-course-duration").value.trim();
    const pre = document.getElementById("edit-course-pre").value.trim();

    if (!name || !duration || !pre) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const course = this.state.courseList.find(f => f.appNumber === id);
    if (!course) return;

    window.API.updateCourse(id, { name, duration, prerequisites: pre }).then(res => {
      if (!res || res.success === false) {
        this.showToast(res?.message || "Unable to update course record.", "error");
        return;
      }

      this.reloadBackendList('courseList', window.API.getCourses).then(() => {
        const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
        if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
        this.state.activityLogs[id].push({
          date: nowStr,
          action: "Edit Course Metadata",
          admin: "Learnova Admin",
          remarks: `Updated course parameters. duration: ${duration}, prerequisites: ${pre}`
        });

        document.getElementById("course-modal-mount").innerHTML = "";
        this.showToast("Course metadata updated successfully.", "success");
        this.renderAppShell();
      });
    }).catch(err => {
      this.showToast(err?.message || "Unable to update course record.", "error");
    });
  },

  triggerCreateCourse: function() {
    const mount = document.getElementById("course-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('course-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Create LMS Course</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "create-course-name", label: "Course Name", placeholder: "e.g. VR Architecture Design", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Course Category</label>
              ${window.Components.select({
                id: "create-course-cat",
                options: [
                  { value: "Franchise Management", label: "Franchise Management" },
                  { value: "Sales CRM", label: "Sales CRM Tools" },
                  { value: "Technology", label: "Technology Paths" },
                  { value: "Marketing", label: "Affiliate Marketing" }
                ],
                value: "Technology"
              })}
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Audience</label>
              ${window.Components.select({
                id: "create-course-audience",
                options: [
                  { value: "Students", label: "Students only" },
                  { value: "Franchisees", label: "Franchisees center partners" },
                  { value: "Channel Partners", label: "Channel Partner affiliates" }
                ],
                value: "Students"
              })}
            </div>
            ${window.Components.textInput({ id: "create-course-duration", label: "Duration", placeholder: "e.g. 6 Weeks", required: true })}
            ${window.Components.textInput({ id: "create-course-desc", label: "Description", placeholder: "Brief training details description...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('course-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Create Course", onclick: "UI.submitCreateCourse()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitCreateCourse: function() {
    const name = document.getElementById("create-course-name").value.trim();
    const cat = document.getElementById("create-course-cat").value;
    const audience = document.getElementById("create-course-audience").value;
    const duration = document.getElementById("create-course-duration").value.trim();
    const desc = document.getElementById("create-course-desc").value.trim();

    if (!name || !duration || !desc) {
      this.showToast("All text input fields are required.", "error");
      return;
    }

    const nextIdx = this.state.courseList.length + 1;
    const newCourseId = `CRS-2026-00${nextIdx}`;

    const newCourse = {
      appNumber: newCourseId,
      name,
      category: cat,
      targetAudience: audience,
      trainer: "Anil Mehta", // Default trainer
      duration,
      status: "Draft",
      enrollments: 0,
      completionRate: 0,
      description: desc,
      prerequisites: "General Admission",
      difficulty: "Beginner"
    };

    window.API.createCourse(newCourse).then(res => {
      if (!res || res.success === false) {
        this.showToast(res?.message || "Unable to create course.", "error");
        return;
      }

      this.reloadBackendList('courseList', window.API.getCourses).then(() => {
        const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
        if (!this.state.activityLogs[newCourseId]) this.state.activityLogs[newCourseId] = [];
        this.state.activityLogs[newCourseId].push({
          date: nowStr,
          action: "Create Course",
          admin: "Learnova Admin",
          remarks: `Course registered in catalog as Draft. Category: ${cat}. Target Audience: ${audience}`
        });

        document.getElementById("course-modal-mount").innerHTML = "";
        this.showToast(`Course ${newCourseId} created successfully.`, "success");
        this.renderAppShell();
      });
    }).catch(err => {
      this.showToast(err?.message || "Unable to create course.", "error");
    });
  },

  handleCourseBulkAction: function(action) {
    const ids = this.state.courseSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "archive") {
      this.showConfirmationDialog({
        title: "Bulk Archive Selected Courses?",
        message: `Archive the ${ids.length} selected courses?`,
        onConfirm: () => {
          ids.forEach(fid => {
            const course = this.state.courseList.find(f => f.appNumber === fid);
            if (course) course.status = "Archived";
          });
          this.state.courseSelectedIds = [];
          this.showToast("Selected courses archived.", "warning");
          this.renderAppShell();
        }
      });
    } else if (action === "assign") {
      const mount = document.getElementById("course-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('course-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Bulk Assign Trainer</h3>
            ${window.Components.select({
              id: "bulk-course-trainer-select",
              options: [
                { value: "Anil Mehta", label: "Anil Mehta" },
                { value: "Vikram Sen", label: "Vikram Sen" },
                { value: "Ramesh Sharma", label: "Ramesh Sharma" }
              ],
              value: "Anil Mehta"
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('course-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Assign Selected", onclick: `UI.submitCourseBulkTrainer()` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "certificates") {
      this.showToast(`Batch credentials generation triggered for ${ids.length} course graduates.`, "success");
      this.state.courseSelectedIds = [];
      this.renderAppShell();
    } else if (action === "export") {
      this.showToast("Catalog exports compiled in Excel format.", "success");
      this.state.courseSelectedIds = [];
      this.renderAppShell();
    }
  },

  submitCourseBulkTrainer: function() {
    const trainer = document.getElementById("bulk-course-trainer-select").value;
    const ids = this.state.courseSelectedIds || [];

    ids.forEach(fid => {
      const course = this.state.courseList.find(f => f.appNumber === fid);
      if (course) course.trainer = trainer;
    });

    document.getElementById("course-modal-mount").innerHTML = "";
    this.state.courseSelectedIds = [];
    this.showToast(`Selected courses assigned to trainer: ${trainer}.`, "success");
    this.renderAppShell();
  },

  // 28. Support Ticket Management Workspace Action Handlers
  handleTicketSearch: function(val) {
    this.state.ticketSearchQuery = val;
    this.state.ticketSelectedIds = [];
    this.renderAppShell();
  },

  handleTicketStatusFilter: function(val) {
    this.state.ticketStatusFilter = val;
    this.state.ticketSelectedIds = [];
    this.renderAppShell();
  },

  handleTicketPriorityFilter: function(val) {
    this.state.ticketPriorityFilter = val;
    this.state.ticketSelectedIds = [];
    this.renderAppShell();
  },

  handleTicketCatFilter: function(val) {
    this.state.ticketCatFilter = val;
    this.state.ticketSelectedIds = [];
    this.renderAppShell();
  },

  handleTicketRoleFilter: function(val) {
    this.state.ticketRoleFilter = val;
    this.state.ticketSelectedIds = [];
    this.renderAppShell();
  },

  toggleTicketSelect: function(id) {
    const idx = this.state.ticketSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.ticketSelectedIds.push(id);
    } else {
      this.state.ticketSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleTicketSelectAll: function() {
    const list = this.state.ticketList || [];
    const query = this.state.ticketSearchQuery || "";
    const status = this.state.ticketStatusFilter || "";
    const priority = this.state.ticketPriorityFilter || "";
    const category = this.state.ticketCatFilter || "";
    const role = this.state.ticketRoleFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) || 
        item.requester.toLowerCase().includes(query.toLowerCase()) ||
        item.subject.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      const matchesPriority = priority === "" || item.priority.toLowerCase() === priority.toLowerCase();
      const matchesCat = category === "" || item.category.toLowerCase() === category.toLowerCase();
      const matchesRole = role === "" || item.role.toLowerCase() === role.toLowerCase();
      return matchesSearch && matchesStatus && matchesPriority && matchesCat && matchesRole;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.ticketSelectedIds.includes(id));

    if (allChecked) {
      this.state.ticketSelectedIds = this.state.ticketSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.ticketSelectedIds.includes(id)) {
          this.state.ticketSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewTicketProfile: function(id) {
    this.state.ticketDetailsId = id;
    this.state.ticketProfileTab = "info";
    this.renderAppShell();
  },

  setTicketProfileTab: function(id, tabId) {
    this.state.ticketDetailsId = id;
    this.state.ticketProfileTab = tabId;
    this.renderAppShell();
  },

  setTicketActiveTab: function(tabId) {
    this.state.ticketActiveTab = tabId;
    this.state.ticketSelectedIds = [];
    this.renderAppShell();
  },

  dismissTicketProfileDrawer: function() {
    this.state.ticketDetailsId = null;
    this.renderAppShell();
  },

  triggerTicketAction: function(action, id) {
    const logTrace = (fid, act, remarks) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remarks
      });
    };

    const ticket = this.state.ticketList.find(f => f.appNumber === id);
    if (!ticket) return;

    if (action === "close") {
      this.showConfirmationDialog({
        title: "Close Support Ticket?",
        message: `Mark the support ticket: ${ticket.appNumber} (${ticket.subject}) as Resolved and Closed?`,
        onConfirm: () => {
          ticket.status = "Closed";
          logTrace(id, "Close Ticket", "Support ticket resolved and shifted to Closed.");
          this.showToast(`Ticket ${ticket.appNumber} Closed.`, "success");
          this.renderAppShell();
        }
      });
    } else if (action === "reopen") {
      ticket.status = "Open";
      logTrace(id, "Reopen Ticket", "Reopened ticket. Assigned back to queues.");
      this.showToast(`Ticket ${ticket.appNumber} Reopened.`, "info");
      this.renderAppShell();
    } else if (action === "escalate") {
      ticket.priority = "Critical";
      logTrace(id, "Escalate Priority", "Escalated priority parameter to Critical SLA.");
      this.showToast(`Ticket ${ticket.appNumber} escalated to Critical.`, "error");
      this.renderAppShell();
    } else if (action === "waiting") {
      ticket.status = "Waiting for Response";
      logTrace(id, "Shift Status", "Status changed to Waiting for Response.");
      this.showToast("Status changed successfully.", "info");
      this.renderAppShell();
    } else if (action === "assign-staff") {
      const mount = document.getElementById("ticket-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('ticket-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Assign Ticket Staff</h3>
            ${window.Components.select({
              id: "assign-ticket-staff-select",
              options: [
                { value: "Anil Mehta", label: "Anil Mehta" },
                { value: "Vikram Sen", label: "Vikram Sen" },
                { value: "Ramesh Sharma", label: "Ramesh Sharma" }
              ],
              value: ticket.assignedTo || "Anil Mehta"
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('ticket-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Confirm Assign", onclick: `UI.submitTicketStaffAssign('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "status") {
      const mount = document.getElementById("ticket-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('ticket-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Change Ticket Status</h3>
            ${window.Components.select({
              id: "change-ticket-status-select",
              options: [
                { value: "Open", label: "Open" },
                { value: "Assigned", label: "Assigned" },
                { value: "In Progress", label: "In Progress" },
                { value: "Waiting for Response", label: "Waiting for Response" },
                { value: "Resolved", label: "Resolved" },
                { value: "Closed", label: "Closed" }
              ],
              value: ticket.status
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('ticket-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Update Status", onclick: `UI.submitTicketStatusChange('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "note") {
      const mount = document.getElementById("ticket-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('ticket-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Add Internal Note</h3>
            ${window.Components.textInput({ id: "add-ticket-note-text", label: "Internal Comment", placeholder: "e.g. Awaiting client transaction receipt screenshot...", required: true })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('ticket-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Save Note", onclick: `UI.submitTicketInternalNoteDirect('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    }
  },

  submitTicketStaffAssign: function(id) {
    const selector = document.getElementById("drawer-assign-staff-select") || document.getElementById("assign-ticket-staff-select");
    if (!selector) return;
    const staff = selector.value;
    const ticket = this.state.ticketList.find(f => f.appNumber === id);
    if (!ticket) return;

    window.API.assignTicket(id, staff).then(() => {
      const oldStaff = ticket.assignedTo;
      ticket.assignedTo = staff;
      ticket.status = "Assigned";

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Assign Staff",
        admin: "Learnova Admin",
        remarks: `Reassigned support staff representation from ${oldStaff || "Unassigned"} to ${staff}.`
      });

      const modal = document.getElementById("ticket-modal-mount");
      if (modal) modal.innerHTML = "";
      this.showToast(`Ticket assigned to ${staff}.`, "success");
      this.renderAppShell();
    });
  },

  submitTicketStatusChange: function(id) {
    const status = document.getElementById("change-ticket-status-select").value;
    const ticket = this.state.ticketList.find(f => f.appNumber === id);
    if (!ticket) return;

    window.API.changeTicketStatus(id, status).then(() => {
      const oldStatus = ticket.status;
      ticket.status = status;

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Change Status",
        admin: "Learnova Admin",
        remarks: `Manually changed support status parameters from ${oldStatus} to ${status}.`
      });

      document.getElementById("ticket-modal-mount").innerHTML = "";
      this.showToast(`Ticket status updated to ${status}.`, "success");
      this.renderAppShell();
    });
  },

  submitTicketInternalNote: function(id) {
    const input = document.getElementById("drawer-internal-note-input");
    if (!input) return;
    const val = input.value.trim();
    if (!val) {
      this.showToast("Note content cannot be empty.", "error");
      return;
    }

    const ticket = this.state.ticketList.find(f => f.appNumber === id);
    if (!ticket) return;

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!ticket.internalNotes) ticket.internalNotes = [];
    ticket.internalNotes.push({
      author: "Learnova Admin",
      date: nowStr,
      text: val
    });

    if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
    this.state.activityLogs[id].push({
      date: nowStr,
      action: "Add Note",
      admin: "Learnova Admin",
      remarks: `Added internal note: ${val}`
    });

    input.value = "";
    this.showToast("Internal note logged.", "success");
    this.renderAppShell();
  },

  submitTicketInternalNoteDirect: function(id) {
    const val = document.getElementById("add-ticket-note-text").value.trim();
    if (!val) {
      this.showToast("Note content is required.", "error");
      return;
    }

    const ticket = this.state.ticketList.find(f => f.appNumber === id);
    if (!ticket) return;

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!ticket.internalNotes) ticket.internalNotes = [];
    ticket.internalNotes.push({
      author: "Learnova Admin",
      date: nowStr,
      text: val
    });

    document.getElementById("ticket-modal-mount").innerHTML = "";
    this.showToast("Internal note logged.", "success");
    this.renderAppShell();
  },

  submitTicketChatReply: function(id) {
    const textarea = document.getElementById("drawer-chat-reply-textarea");
    if (!textarea) return;
    const text = textarea.value.trim();
    if (!text) {
      this.showToast("Response text cannot be empty.", "error");
      return;
    }

    const ticket = this.state.ticketList.find(f => f.appNumber === id);
    if (!ticket) return;

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!ticket.conversationsThread) ticket.conversationsThread = [];
    ticket.conversationsThread.push({
      sender: "System Administrator",
      time: nowStr,
      text
    });

    ticket.status = "Waiting for Response";

    if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
    this.state.activityLogs[id].push({
      date: nowStr,
      action: "Send Response",
      admin: "Learnova Admin",
      remarks: `Sent response message: ${text}`
    });

    textarea.value = "";
    this.showToast("Message reply sent to requester.", "success");
    this.renderAppShell();
  },

  submitTicketResolve: function(id) {
    const summary = document.getElementById("drawer-resolution-summary-text").value.trim();
    if (!summary) {
      this.showToast("Resolution summary details are required to resolve.", "error");
      return;
    }

    const ticket = this.state.ticketList.find(f => f.appNumber === id);
    if (!ticket) return;

    window.API.closeTicket(id).then(() => {
      ticket.status = "Resolved";
      ticket.resolutionSummary = summary;

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
      this.state.activityLogs[id].push({
        date: nowStr,
        action: "Resolve Ticket",
        admin: "Learnova Admin",
        remarks: `Resolved support issue: ${summary}`
      });

      this.showToast("Ticket resolved and marked Resolved.", "success");
      this.renderAppShell();
    });
  },

  triggerCreateTicket: function() {
    const mount = document.getElementById("ticket-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('ticket-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Create Support Ticket</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "create-tkt-subject", label: "Subject", placeholder: "e.g. Direct Bank Transfer not showing", required: true })}
            ${window.Components.textInput({ id: "create-tkt-req", label: "Requester Name", placeholder: "e.g. Ramesh Sharma", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Requester Role</label>
              ${window.Components.select({
                id: "create-tkt-role",
                options: [
                  { value: "Students", label: "Student" },
                  { value: "Franchisees", label: "Franchise center partner" },
                  { value: "Investors", label: "Investor" },
                  { value: "Channel Partners", label: "Channel Partner affiliate" }
                ],
                value: "Students"
              })}
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ticket Category</label>
              ${window.Components.select({
                id: "create-tkt-cat",
                options: [
                  { value: "Technical Support", label: "Technical Support" },
                  { value: "Account Issues", label: "Account Issues" },
                  { value: "Payments", label: "Payments" },
                  { value: "Training", label: "Training" },
                  { value: "Franchise", label: "Franchise" },
                  { value: "Investor", label: "Investor" }
                ],
                value: "Technical Support"
              })}
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Priority</label>
              ${window.Components.select({
                id: "create-tkt-priority",
                options: [
                  { value: "Low", label: "Low" },
                  { value: "Medium", label: "Medium" },
                  { value: "High", label: "High" },
                  { value: "Critical", label: "Critical" }
                ],
                value: "Medium"
              })}
            </div>
            ${window.Components.textInput({ id: "create-tkt-desc", label: "Description", placeholder: "Detail issue parameters...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('ticket-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Create Ticket", onclick: "UI.submitCreateTicket()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitCreateTicket: function() {
    const subject = document.getElementById("create-tkt-subject").value.trim();
    const req = document.getElementById("create-tkt-req").value.trim();
    const role = document.getElementById("create-tkt-role").value;
    const cat = document.getElementById("create-tkt-cat").value;
    const priority = document.getElementById("create-tkt-priority").value;
    const desc = document.getElementById("create-tkt-desc").value.trim();

    if (!subject || !req || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const nextIdx = this.state.ticketList.length + 1;
    const newTktId = `TKT-2026-00${nextIdx}`;

    const newTicket = {
      appNumber: newTktId,
      subject,
      requester: req,
      role,
      category: cat,
      priority,
      assignedTo: "Anil Mehta", // Default staff
      status: "Open",
      createdDate: new Date().toISOString().slice(0, 10),
      description: desc,
      email: "support@learnova.com",
      conversationsThread: [ { sender: "System", time: new Date().toISOString().slice(0, 16).replace("T", " "), text: "Ticket registered in queues.", system: true } ],
      internalNotes: [],
      resolutionSummary: ""
    };

    window.API.createTicket(newTicket).then(() => {
      this.state.ticketList.push(newTicket);

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[newTktId]) this.state.activityLogs[newTktId] = [];
      this.state.activityLogs[newTktId].push({
        date: nowStr,
        action: "Create Ticket",
        admin: "Learnova Admin",
        remarks: `Ticket registered by admin. Category: ${cat}. Priority: ${priority}`
      });

      document.getElementById("ticket-modal-mount").innerHTML = "";
      this.showToast(`Manual support ticket ${newTktId} created.`, "success");
      this.renderAppShell();
    });
  },

  handleTicketBulkAction: function(action) {
    const ids = this.state.ticketSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "close") {
      this.showConfirmationDialog({
        title: "Bulk Close Selected Tickets?",
        message: `Close the ${ids.length} selected support tickets?`,
        onConfirm: () => {
          ids.forEach(fid => {
            const ticket = this.state.ticketList.find(f => f.appNumber === fid);
            if (ticket) ticket.status = "Closed";
          });
          this.state.ticketSelectedIds = [];
          this.showToast("Selected tickets marked Closed.", "success");
          this.renderAppShell();
        }
      });
    } else if (action === "assign") {
      const mount = document.getElementById("ticket-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('ticket-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Bulk Assign Representative</h3>
            ${window.Components.select({
              id: "bulk-ticket-staff-select",
              options: [
                { value: "Anil Mehta", label: "Anil Mehta" },
                { value: "Vikram Sen", label: "Vikram Sen" },
                { value: "Ramesh Sharma", label: "Ramesh Sharma" }
              ],
              value: "Anil Mehta"
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('ticket-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Assign Selected", onclick: `UI.submitTicketBulkStaff()` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "status") {
      const mount = document.getElementById("ticket-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('ticket-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Bulk Change Status</h3>
            ${window.Components.select({
              id: "bulk-ticket-status-select",
              options: [
                { value: "Open", label: "Open" },
                { value: "In Progress", label: "In Progress" },
                { value: "Waiting for Response", label: "Waiting for Response" },
                { value: "Resolved", label: "Resolved" },
                { value: "Closed", label: "Closed" }
              ],
              value: "In Progress"
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('ticket-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Update Statuses", onclick: `UI.submitTicketBulkStatus()` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "export") {
      this.showToast("Support ticket records exported in CSV format.", "success");
      this.state.ticketSelectedIds = [];
      this.renderAppShell();
    }
  },

  submitTicketBulkStaff: function() {
    const staff = document.getElementById("bulk-ticket-staff-select").value;
    const ids = this.state.ticketSelectedIds || [];

    ids.forEach(fid => {
      const ticket = this.state.ticketList.find(f => f.appNumber === fid);
      if (ticket) {
        ticket.assignedTo = staff;
        ticket.status = "Assigned";
      }
    });

    document.getElementById("ticket-modal-mount").innerHTML = "";
    this.state.ticketSelectedIds = [];
    this.showToast(`Selected tickets assigned to staff representative: ${staff}.`, "success");
    this.renderAppShell();
  },

  submitTicketBulkStatus: function() {
    const status = document.getElementById("bulk-ticket-status-select").value;
    const ids = this.state.ticketSelectedIds || [];

    ids.forEach(fid => {
      const ticket = this.state.ticketList.find(f => f.appNumber === fid);
      if (ticket) ticket.status = status;
    });

    document.getElementById("ticket-modal-mount").innerHTML = "";
    this.state.ticketSelectedIds = [];
    this.showToast(`Selected tickets statuses updated to ${status}.`, "success");
    this.renderAppShell();
  },

  // 29. Reports & Analytics Workspace Action Handlers
  handleReportSearch: function(val) {
    this.state.reportSearchQuery = val;
    this.state.reportSelectedIds = [];
    this.renderAppShell();
  },

  handleReportCatFilter: function(val) {
    this.state.reportCatFilter = val;
    this.state.reportSelectedIds = [];
    this.renderAppShell();
  },

  handleReportStatusFilter: function(val) {
    this.state.reportStatusFilter = val;
    this.state.reportSelectedIds = [];
    this.renderAppShell();
  },

  toggleReportSelect: function(id) {
    const idx = this.state.reportSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.reportSelectedIds.push(id);
    } else {
      this.state.reportSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleReportSelectAll: function() {
    const list = this.state.reportList || [];
    const query = this.state.reportSearchQuery || "";
    const category = this.state.reportCatFilter || "";
    const status = this.state.reportStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.name.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase());
      const matchesCat = category === "" || item.category.toLowerCase() === category.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesCat && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.reportSelectedIds.includes(id));

    if (allChecked) {
      this.state.reportSelectedIds = this.state.reportSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.reportSelectedIds.includes(id)) {
          this.state.reportSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewReportProfile: function(id) {
    this.state.reportDetailsId = id;
    this.state.reportProfileTab = "summary";
    this.renderAppShell();
  },

  setReportProfileTab: function(id, tabId) {
    this.state.reportDetailsId = id;
    this.state.reportProfileTab = tabId;
    this.renderAppShell();
  },

  setReportActiveTab: function(tabId) {
    this.state.reportActiveTab = tabId;
    this.state.reportSelectedIds = [];
    this.renderAppShell();
  },

  dismissReportProfileDrawer: function() {
    this.state.reportDetailsId = null;
    this.renderAppShell();
  },

  triggerReportAction: function(action, id) {
    const logTrace = (fid, act, remarks) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remarks
      });
    };

    const report = this.state.reportList.find(f => f.appNumber === id);
    if (!report) return;

    if (action === "download") {
      window.API.downloadReport(id).then(() => {
        this.showToast(`Report ${report.appNumber} download package compiled.`, "success");
      });
    } else if (action === "delete") {
      this.showConfirmationDialog({
        title: "Delete Report?",
        message: `Are you sure you want to delete report: ${report.name}? This will clear its details logs.`,
        onConfirm: () => {
          this.state.reportList = this.state.reportList.filter(r => r.appNumber !== id);
          this.showToast(`Report ${report.name} deleted.`, "error");
          this.dismissReportProfileDrawer();
          this.renderAppShell();
        }
      });
    } else if (action === "regenerate") {
      report.status = "Processing";
      logTrace(id, "Regenerate Report", "Regenerating report dataset splitting indexes.");
      this.showToast("Report regeneration started.", "info");
      this.renderAppShell();
      setTimeout(() => {
        report.status = "Ready";
        logTrace(id, "Regenerate Complete", "Regenerated successfully.");
        this.renderAppShell();
      }, 1500);
    } else if (action === "schedule") {
      const mount = document.getElementById("report-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('report-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Schedule Report</h3>
            ${window.Components.select({
              id: "schedule-report-run-select",
              options: [
                { value: "Daily", label: "Daily Run" },
                { value: "Weekly", label: "Weekly Run" },
                { value: "Monthly", label: "Monthly Run" }
              ],
              value: "Weekly"
            })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('report-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Save Schedule", onclick: `UI.submitReportSchedule('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    }
  },

  submitReportSchedule: function(id) {
    const selector = document.getElementById("report-schedule-select") || document.getElementById("schedule-report-run-select");
    if (!selector) return;
    const freq = selector.value;
    const report = this.state.reportList.find(f => f.appNumber === id);
    if (!report) return;

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
    this.state.activityLogs[id].push({
      date: nowStr,
      action: "Schedule Report",
      admin: "Learnova Admin",
      remarks: `Scheduled report generation frequency: ${freq}.`
    });

    const modal = document.getElementById("report-modal-mount");
    if (modal) modal.innerHTML = "";
    this.showToast(`Report generation scheduled: ${freq}.`, "success");
    this.renderAppShell();
  },

  triggerGenerateReport: function() {
    const mount = document.getElementById("report-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('report-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Generate Audit Report</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "create-rpt-name", label: "Report Name", placeholder: "e.g. Q2 Zonal Performance Audit", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Report Category</label>
              ${window.Components.select({
                id: "create-rpt-cat",
                options: [
                  { value: "Students", label: "Students metrics" },
                  { value: "Franchisees", label: "Franchisees overview" },
                  { value: "Payments", label: "Payments ledger" },
                  { value: "Training", label: "Training LMS logs" }
                ],
                value: "Payments"
              })}
            </div>
            ${window.Components.textInput({ id: "create-rpt-summary", label: "Summary Overview", placeholder: "e.g. Detailed breakdown of payment CGST/SGST...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('report-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Generate Report", onclick: "UI.submitGenerateReport()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitGenerateReport: function() {
    const name = document.getElementById("create-rpt-name").value.trim();
    const cat = document.getElementById("create-rpt-cat").value;
    const summary = document.getElementById("create-rpt-summary").value.trim();

    if (!name || !summary) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const nextIdx = this.state.reportList.length + 1;
    const newRptId = `RPT-2026-00${nextIdx}`;

    const newReport = {
      appNumber: newRptId,
      name,
      category: cat,
      generatedBy: "Learnova Admin",
      generatedDate: new Date().toISOString().slice(0, 10),
      status: "Ready",
      summary,
      detailsTable: [
        { label: "Consolidated collections", value: "₹5,00,000" },
        { label: "Zonal registrations", value: "14 centers" }
      ],
      insights: [ "Generated successfully by admin dashboard scheduler." ]
    };

    window.API.generateReport(newReport).then(() => {
      this.state.reportList.push(newReport);

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[newRptId]) this.state.activityLogs[newRptId] = [];
      this.state.activityLogs[newRptId].push({
        date: nowStr,
        action: "Generate Report",
        admin: "Learnova Admin",
        remarks: `Report generated successfully. Category: ${cat}.`
      });

      document.getElementById("report-modal-mount").innerHTML = "";
      this.showToast(`Manual report ${newRptId} generated in archives.`, "success");
      this.renderAppShell();
    });
  },

  handleReportBulkAction: function(action) {
    const ids = this.state.reportSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "delete") {
      this.showConfirmationDialog({
        title: "Bulk Delete Selected Reports?",
        message: `Delete the ${ids.length} selected report archives?`,
        onConfirm: () => {
          this.state.reportList = this.state.reportList.filter(r => !ids.includes(r.appNumber));
          this.state.reportSelectedIds = [];
          this.showToast("Selected reports deleted.", "error");
          this.renderAppShell();
        }
      });
    } else if (action === "regenerate") {
      ids.forEach(fid => {
        const report = this.state.reportList.find(f => f.appNumber === fid);
        if (report) report.status = "Processing";
      });
      this.state.reportSelectedIds = [];
      this.showToast("Selected reports regeneration started.", "info");
      this.renderAppShell();
      setTimeout(() => {
        this.state.reportList.forEach(r => {
          if (r.status === "Processing") r.status = "Ready";
        });
        this.renderAppShell();
      }, 1500);
    } else if (action === "export") {
      this.showToast("Selected report records exported in Excel format.", "success");
      this.state.reportSelectedIds = [];
      this.renderAppShell();
    }
  },

  // 30. Notification Workspace Action Handlers
  handleNotifySearch: function(val) {
    this.state.notificationSearchQuery = val;
    this.state.notificationSelectedIds = [];
    this.renderAppShell();
  },

  handleNotifyTypeFilter: function(val) {
    this.state.notificationTypeFilter = val;
    this.state.notificationSelectedIds = [];
    this.renderAppShell();
  },

  handleNotifyStatusFilter: function(val) {
    this.state.notificationStatusFilter = val;
    this.state.notificationSelectedIds = [];
    this.renderAppShell();
  },

  toggleNotifySelect: function(id) {
    const idx = this.state.notificationSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.notificationSelectedIds.push(id);
    } else {
      this.state.notificationSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleNotifySelectAll: function() {
    const list = this.state.notificationMgtList || [];
    const query = this.state.notificationSearchQuery || "";
    const type = this.state.notificationTypeFilter || "";
    const status = this.state.notificationStatusFilter || "";

    const filtered = list.filter(item => {
      const matchesSearch = query === "" || 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.appNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.recipientGroup.toLowerCase().includes(query.toLowerCase());
      const matchesType = type === "" || item.type.toLowerCase() === type.toLowerCase();
      const matchesStatus = status === "" || item.status.toLowerCase() === status.toLowerCase();
      return matchesSearch && matchesType && matchesStatus;
    });

    const filteredIds = filtered.map(i => i.appNumber);
    const allChecked = filteredIds.length > 0 && filteredIds.every(id => this.state.notificationSelectedIds.includes(id));

    if (allChecked) {
      this.state.notificationSelectedIds = this.state.notificationSelectedIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.state.notificationSelectedIds.includes(id)) {
          this.state.notificationSelectedIds.push(id);
        }
      });
    }
    this.renderAppShell();
  },

  viewNotifyProfile: function(id) {
    this.state.notificationDetailsId = id;
    this.state.notificationProfileTab = "preview";
    this.renderAppShell();
  },

  setNotifyProfileTab: function(id, tabId) {
    this.state.notificationDetailsId = id;
    this.state.notificationProfileTab = tabId;
    this.renderAppShell();
  },

  setNotifyActiveTab: function(tabId) {
    this.state.notificationActiveTab = tabId;
    this.state.notificationSelectedIds = [];
    this.renderAppShell();
  },

  dismissNotifyProfileDrawer: function() {
    this.state.notificationDetailsId = null;
    this.renderAppShell();
  },

  loadNotifyTemplate: function(id, templateKey) {
    const notification = this.state.notificationMgtList.find(f => f.appNumber === id);
    if (!notification) return;

    const presets = {
      welcome: {
        subject: "Welcome to Learnova Franchise Onboarding",
        message: "Welcome onboard! Please access the LMS workspace center partners courses to download the Franchise Operations Manual and complete Module 1 overview video guides."
      },
      approved: {
        subject: "Learnova Center Partner Application Approved",
        message: "Congratulations! Your franchise center operations application has been audited and approved. Your agreement bonds and CGST/SGST invoices are loaded in DMS."
      },
      payment: {
        subject: "Royalty Payment Reminder due",
        message: "Dear partner, your monthly franchise royalty fee billing is due on 2026-07-05. Please re-download updated CGST/SGST invoices and complete bank transfers."
      },
      training: {
        subject: "LMS course progress update reminder",
        message: "Attention learners, new AR/VR development modules are unlocked. Complete quizzes and assignments before 2026-07-10 to generate certificates."
      },
      support: {
        subject: "Support ticket resolve update",
        message: "Hello user, your support request TKT-2026-002 has been resolved by representative staff. Your Unity License Activation code is updated in your profile drawer."
      },
      general: {
        subject: "Platform System Announcement - Downtime scheduled",
        message: "Learnova CRM portal will undergo routine cloud database maintenance on Sunday 2026-06-29 from 02:00 to 04:00 IST. Operations will be paused."
      }
    };

    const preset = presets[templateKey];
    if (!preset) return;

    notification.subject = preset.subject;
    notification.message = preset.message;

    const bodySheet = document.getElementById("drawer-preview-message-body-sheet");
    if (bodySheet) bodySheet.innerText = `"${preset.message}"`;

    this.showToast(`Template preset loaded successfully.`, "info");
    this.renderAppShell();
  },

  triggerNotifyAction: function(action, id) {
    const logTrace = (fid, act, remarks) => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[fid]) this.state.activityLogs[fid] = [];
      this.state.activityLogs[fid].push({
        date: nowStr,
        action: act,
        admin: "Learnova Admin",
        remarks: remarks
      });
    };

    const notification = this.state.notificationMgtList.find(f => f.appNumber === id);
    if (!notification) return;

    if (action === "send") {
      window.API.sendNotification(id).then(() => {
        notification.status = "Sent";
        notification.sentTime = new Date().toISOString().slice(0, 16).replace("T", " ");
        logTrace(id, "Send Notification", "Dispatched outbound message immediately to target role nodes.");
        this.showToast(`Outbound alert ${notification.appNumber} sent success.`, "success");
        this.renderAppShell();
      });
    } else if (action === "cancel") {
      notification.status = "Cancelled";
      logTrace(id, "Cancel Outbound", "Outbound scheduled delivery run cancelled by admin.");
      this.showToast(`Outbound alert scheduled delivery run cancelled.`, "error");
      this.renderAppShell();
    } else if (action === "delete") {
      this.showConfirmationDialog({
        title: "Delete Outbound Message?",
        message: `Delete outbound broadcast logs: ${notification.title}?`,
        onConfirm: () => {
          this.state.notificationMgtList = this.state.notificationMgtList.filter(n => n.appNumber !== id);
          this.showToast(`Outbound message deleted.`, "error");
          this.dismissNotifyProfileDrawer();
          this.renderAppShell();
        }
      });
    } else if (action === "duplicate") {
      const nextIdx = this.state.notificationMgtList.length + 1;
      const newId = `NTF-2026-00${nextIdx}`;
      const duplicateMsg = Object.assign({}, notification, {
        appNumber: newId,
        status: "Draft",
        scheduledTime: "",
        sentTime: ""
      });
      this.state.notificationMgtList.push(duplicateMsg);
      this.showToast(`Draft duplicated as ${newId}.`, "success");
      this.renderAppShell();
    } else if (action === "edit") {
      const mount = document.getElementById("notify-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('notify-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Edit Alert Message</h3>
            <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
              ${window.Components.textInput({ id: "edit-ntf-title", label: "Title", value: notification.title, required: true })}
              ${window.Components.textInput({ id: "edit-ntf-subject", label: "Subject", value: notification.subject, required: true })}
              ${window.Components.textInput({ id: "edit-ntf-message", label: "Message Body", value: notification.message, required: true })}
              <div class="flex flex-col gap-1.5">
                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Notification Type</label>
                ${window.Components.select({
                  id: "edit-ntf-type",
                  options: [
                    { value: "System Notifications", label: "System Alerts" },
                    { value: "Email Notifications", label: "Email Alert" },
                    { value: "Announcements", label: "Announcement" }
                  ],
                  value: notification.type
                })}
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Group</label>
                ${window.Components.select({
                  id: "edit-ntf-group",
                  options: [
                    { value: "Franchisees", label: "Franchisees" },
                    { value: "Students", label: "Students" },
                    { value: "Investors", label: "Investors" }
                  ],
                  value: notification.recipientGroup
                })}
              </div>
            </div>
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('notify-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Save Changes", onclick: `UI.submitEditNotify('${id}')` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    }
  },

  submitEditNotify: function(id) {
    const notification = this.state.notificationMgtList.find(f => f.appNumber === id);
    if (!notification) return;

    const title = document.getElementById("edit-ntf-title").value.trim();
    const subject = document.getElementById("edit-ntf-subject").value.trim();
    const message = document.getElementById("edit-ntf-message").value.trim();
    const type = document.getElementById("edit-ntf-type").value;
    const group = document.getElementById("edit-ntf-group").value;

    if (!title || !subject || !message) {
      this.showToast("All fields are required.", "error");
      return;
    }

    notification.title = title;
    notification.subject = subject;
    notification.message = message;
    notification.type = type;
    notification.recipientGroup = group;

    document.getElementById("notify-modal-mount").innerHTML = "";
    this.showToast(`Outbound alert ${id} details updated.`, "success");
    this.renderAppShell();
  },

  submitNotifySchedule: function(id) {
    const input = document.getElementById("drawer-notify-schedule-time") || document.getElementById("schedule-notify-run-time");
    if (!input) return;
    const timeVal = input.value;
    if (!timeVal) {
      this.showToast("Please select schedule time.", "error");
      return;
    }

    const formattedTime = timeVal.replace("T", " ");
    const notification = this.state.notificationMgtList.find(f => f.appNumber === id);
    if (!notification) return;

    notification.status = "Scheduled";
    notification.scheduledTime = formattedTime;

    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (!this.state.activityLogs[id]) this.state.activityLogs[id] = [];
    this.state.activityLogs[id].push({
      date: nowStr,
      action: "Schedule Delivery",
      admin: "Learnova Admin",
      remarks: `Scheduled outbound dispatch delivery run for: ${formattedTime}.`
    });

    const modal = document.getElementById("notify-modal-mount");
    if (modal) modal.innerHTML = "";
    this.showToast(`Outbound alert delivery scheduled for: ${formattedTime}.`, "success");
    this.renderAppShell();
  },

  triggerCreateNotify: function() {
    const mount = document.getElementById("notify-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('notify-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Compose Outbound Notification</h3>
          <div class="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
            ${window.Components.textInput({ id: "create-ntf-title", label: "Title", placeholder: "e.g. Welcome Message Onboarding", required: true })}
            ${window.Components.textInput({ id: "create-ntf-subject", label: "Subject", placeholder: "e.g. Learnova Onboarding Kit", required: true })}
            ${window.Components.textInput({ id: "create-ntf-message", label: "Message Body", placeholder: "Compose broadcast guidelines details...", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Notification Type</label>
              ${window.Components.select({
                id: "create-ntf-type",
                options: [
                  { value: "System Notifications", label: "System Alerts" },
                  { value: "Email Notifications", label: "Email Alert" },
                  { value: "Announcements", label: "Announcement" }
                ],
                value: "Email Notifications"
              })}
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Group Recipients</label>
              ${window.Components.select({
                id: "create-ntf-group",
                options: [
                  { value: "Franchisees", label: "Franchisees" },
                  { value: "Students", label: "Students" },
                  { value: "Investors", label: "Investors" }
                ],
                value: "Franchisees"
              })}
            </div>
            ${window.Components.textInput({ id: "create-ntf-schedule-time", type: "datetime-local", label: "Schedule Run (Optional)" })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('notify-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Outbound Draft", onclick: "UI.submitCreateNotify()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitCreateNotify: function() {
    const title = document.getElementById("create-ntf-title").value.trim();
    const subject = document.getElementById("create-ntf-subject").value.trim();
    const message = document.getElementById("create-ntf-message").value.trim();
    const type = document.getElementById("create-ntf-type").value;
    const group = document.getElementById("create-ntf-group").value;
    const schedVal = document.getElementById("create-ntf-schedule-time").value;

    if (!title || !subject || !message) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const nextIdx = this.state.notificationMgtList.length + 1;
    const newId = `NTF-2026-00${nextIdx}`;

    const newNotification = {
      appNumber: newId,
      title,
      subject,
      message,
      type,
      recipientGroup: group,
      status: schedVal ? "Scheduled" : "Draft",
      scheduledTime: schedVal ? schedVal.replace("T", " ") : "",
      sentTime: "",
      createdBy: "Learnova Admin"
    };

    window.API.createNotification(newNotification).then(() => {
      this.state.notificationMgtList.push(newNotification);

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (!this.state.activityLogs[newId]) this.state.activityLogs[newId] = [];
      this.state.activityLogs[newId].push({
        date: nowStr,
        action: "Compose Notification",
        admin: "Learnova Admin",
        remarks: `Outbound alert broadcast drafted. Status: ${newNotification.status}.`
      });

      document.getElementById("notify-modal-mount").innerHTML = "";
      this.showToast(`Outbound message ${newId} created as ${newNotification.status}.`, "success");
      this.renderAppShell();
    });
  },

  handleNotifyBulkAction: function(action) {
    const ids = this.state.notificationSelectedIds || [];
    if (ids.length === 0) return;

    if (action === "delete") {
      this.showConfirmationDialog({
        title: "Bulk Delete Outbound Messages?",
        message: `Are you sure you want to delete the ${ids.length} selected outbound notification logs?`,
        onConfirm: () => {
          this.state.notificationMgtList = this.state.notificationMgtList.filter(n => !ids.includes(n.appNumber));
          this.state.notificationSelectedIds = [];
          this.showToast("Selected outbound alerts deleted.", "error");
          this.renderAppShell();
        }
      });
    } else if (action === "send") {
      ids.forEach(fid => {
        const item = this.state.notificationMgtList.find(f => f.appNumber === fid);
        if (item) {
          item.status = "Sent";
          item.sentTime = new Date().toISOString().slice(0, 16).replace("T", " ");
        }
      });
      this.state.notificationSelectedIds = [];
      this.showToast(`Selected notifications dispatched successfully.`, "success");
      this.renderAppShell();
    } else if (action === "schedule") {
      const mount = document.getElementById("notify-modal-mount");
      mount.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('notify-modal-mount').innerHTML=''">
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Bulk Schedule Run</h3>
            ${window.Components.textInput({ id: "schedule-notify-run-time", type: "datetime-local", label: "Schedule Date & Time" })}
            <div class="flex gap-2 justify-end pt-2">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('notify-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Confirm Schedule", onclick: `UI.submitNotifyBulkSchedule()` })}
            </div>
          </div>
        </div>
      `;
      window.Helpers.refreshIcons();
    } else if (action === "export") {
      this.showToast("Outbound notifications delivery logs exported in CSV format.", "success");
      this.state.notificationSelectedIds = [];
      this.renderAppShell();
    }
  },

  submitNotifyBulkSchedule: function() {
    const input = document.getElementById("schedule-notify-run-time");
    if (!input || !input.value) return;
    const formatted = input.value.replace("T", " ");
    const ids = this.state.notificationSelectedIds || [];

    ids.forEach(fid => {
      const item = this.state.notificationMgtList.find(f => f.appNumber === fid);
      if (item) {
        item.status = "Scheduled";
        item.scheduledTime = formatted;
      }
    });

    document.getElementById("notify-modal-mount").innerHTML = "";
    this.state.notificationSelectedIds = [];
    this.showToast(`Selected notifications scheduled for: ${formatted}.`, "success");
    this.renderAppShell();
  },

  // 31. Student Dashboard Action Handlers
  setStudentDashboardTab: function(tabId) {
    this.state.studentDashboardTab = tabId;
    this.navigateTo("student-" + tabId);
  },

  triggerStudentAssignUpload: function(id) {
    const mount = document.getElementById("student-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('student-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Upload Assignment File</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "student-assign-file", type: "file", label: "Select Document Archive", required: true })}
            ${window.Components.textInput({ id: "student-assign-notes", label: "Submission Notes", placeholder: "Explain calculations parameters...", required: false })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('student-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Assignment", onclick: `UI.submitStudentAssignUpload('${id}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitStudentAssignUpload: function(id) {
    const fileInput = document.getElementById("student-assign-file");
    if (!fileInput || !fileInput.value) {
      this.showToast("Please choose a file to upload.", "error");
      return;
    }

    const assignment = this.state.studentAssignments.find(a => a.appNumber === id);
    if (assignment) {
      assignment.status = "Submitted";
      assignment.marks = "Pending Evaluation";
    }

    document.getElementById("student-modal-mount").innerHTML = "";
    this.showToast("Assignment file uploaded successfully.", "success");
    this.renderAppShell();
  },

  triggerStudentCreateTicket: function() {
    const mount = document.getElementById("student-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('student-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Raise Support Ticket</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "student-tkt-subject", label: "Subject", placeholder: "e.g. LMS quiz load error code 500", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Support Category</label>
              ${window.Components.select({
                id: "student-tkt-cat",
                options: [
                  { value: "Technical Support", label: "LMS Technical Support" },
                  { value: "Payments", label: "Tuition Billing & Receipts" },
                  { value: "Franchise", label: "Center Admissions Help" }
                ],
                value: "Technical Support"
              })}
            </div>
            ${window.Components.textInput({ id: "student-tkt-desc", label: "Detailed Description", placeholder: "Provide error parameters...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('student-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Ticket", onclick: "UI.submitStudentCreateTicket()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitStudentCreateTicket: function() {
    const subject = document.getElementById("student-tkt-subject").value.trim();
    const cat = document.getElementById("student-tkt-cat").value;
    const desc = document.getElementById("student-tkt-desc").value.trim();

    if (!subject || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const nextIdx = this.state.studentTickets.length + 1;
    const newId = `TKT-2026-90${nextIdx}`;

    const newTicket = {
      appNumber: newId,
      subject,
      category: cat,
      priority: "Medium",
      status: "Open",
      createdDate: new Date().toISOString().slice(0, 10),
      description: desc,
      email: "rohan.shinde@learnova.com",
      conversationsThread: [ { sender: "System", time: new Date().toISOString().slice(0, 16).replace("T", " "), text: "Student help ticket registered in queues.", system: true } ]
    };

    // Add to student support lists
    this.state.studentTickets.push(newTicket);
    // Add to global support list
    this.state.ticketList.push(Object.assign({}, newTicket, {
      requester: "Rohan Shinde",
      role: "Students",
      assignedTo: "Anil Mehta",
      internalNotes: [],
      resolutionSummary: ""
    }));

    document.getElementById("student-modal-mount").innerHTML = "";
    this.showToast(`Support ticket ${newId} raised successfully.`, "success");
    this.renderAppShell();
  },

  // 32. Channel Partner Dashboard Action Handlers
  setPartnerDashboardTab: function(tabId) {
    this.state.partnerDashboardTab = tabId;
    this.navigateTo("partner-" + tabId);
  },

  submitPartnerCreateLead: function() {
    const name = document.getElementById("partner-lead-name").value.trim();
    const email = document.getElementById("partner-lead-email").value.trim();
    const mobile = document.getElementById("partner-lead-mobile").value.trim();
    const source = document.getElementById("partner-lead-source").value;
    const notes = document.getElementById("partner-lead-notes").value.trim();

    if (!name || !email || !mobile) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const nextIdx = this.state.partnerLeads.length + 1;
    const newId = `APP-2026-90${nextIdx}`;

    const newLead = {
      appNumber: newId,
      name,
      email,
      mobile,
      source,
      priority: "Medium",
      status: "New",
      assignedTo: "Anil Mehta",
      createdDate: new Date().toISOString().slice(0, 10),
      notesList: notes ? [ { date: new Date().toISOString().slice(0, 10), time: "12:00", author: "Suresh Pillai", comment: notes } ] : []
    };

    window.API.createLead(newLead).then(() => {
      // Add to partner referred lists
      this.state.partnerLeads.push(newLead);
      // Add to global lead management list
      this.state.leadList.push(newLead);

      this.showToast(`Referral lead ${newId} registered successfully.`, "success");
      this.setPartnerDashboardTab("leads");
    });
  },

  triggerPartnerCreateTicket: function() {
    const mount = document.getElementById("partner-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('partner-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Raise Support Ticket</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "partner-tkt-subject", label: "Subject", placeholder: "e.g. Commission payout discrepancy June", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Support Category</label>
              ${window.Components.select({
                id: "partner-tkt-cat",
                options: [
                  { value: "Payments", label: "Commissions & Payouts" },
                  { value: "Technical Support", label: "Partner Portal Access" },
                  { value: "Franchise", label: "Franchise Leads Queries" }
                ],
                value: "Payments"
              })}
            </div>
            ${window.Components.textInput({ id: "partner-tkt-desc", label: "Detailed Description", placeholder: "Provide error parameters...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('partner-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Ticket", onclick: "UI.submitPartnerCreateTicket()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitPartnerCreateTicket: function() {
    const subject = document.getElementById("partner-tkt-subject").value.trim();
    const cat = document.getElementById("partner-tkt-cat").value;
    const desc = document.getElementById("partner-tkt-desc").value.trim();

    if (!subject || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const nextIdx = this.state.partnerTickets.length + 1;
    const newId = `TKT-2026-90${nextIdx}`;

    const newTicket = {
      appNumber: newId,
      subject,
      category: cat,
      priority: "Medium",
      status: "Open",
      createdDate: new Date().toISOString().slice(0, 10),
      description: desc,
      email: "suresh@marketing.demo",
      conversationsThread: [ { sender: "System", time: new Date().toISOString().slice(0, 16).replace("T", " "), text: "Partner help ticket registered in queues.", system: true } ]
    };

    // Add to partner support lists
    this.state.partnerTickets.push(newTicket);
    // Add to global support list
    this.state.ticketList.push(Object.assign({}, newTicket, {
      requester: "Suresh Pillai",
      role: "Channel Partners",
      assignedTo: "Vikram Sen",
      internalNotes: [],
      resolutionSummary: ""
    }));

    document.getElementById("partner-modal-mount").innerHTML = "";
    this.showToast(`Support ticket ${newId} raised successfully.`, "success");
    this.renderAppShell();
  },

  // 33. Investor Dashboard Action Handlers
  setInvestorDashboardTab: function(tabId) {
    this.state.investorDashboardTab = tabId;
    this.navigateTo("investor-dash-" + tabId);
  },

  triggerInvestorCreateWithdrawal: function() {
    const mount = document.getElementById("investor-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('investor-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Request Capital Cashout</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "investor-with-amount", type: "number", label: "Withdrawal Amount (₹)", placeholder: "e.g. 50000", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Withdrawal Purpose</label>
              ${window.Components.select({
                id: "investor-with-purpose",
                options: [
                  { value: "Dividend Release", label: "Monthly Revenue Share Release" },
                  { value: "Capital Redemption", label: "Partial Principal Bond Redemption" }
                ],
                value: "Dividend Release"
              })}
            </div>
            ${window.Components.textInput({ id: "investor-with-notes", label: "Payout Remarks", placeholder: "Axis bank settlement reference...", required: false })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('investor-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Request", onclick: "UI.submitInvestorCreateWithdrawal()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitInvestorCreateWithdrawal: function() {
    const amountVal = document.getElementById("investor-with-amount").value.trim();
    if (!amountVal || isNaN(amountVal) || parseFloat(amountVal) <= 0) {
      this.showToast("Please enter a valid positive withdrawal amount.", "error");
      return;
    }

    const amount = parseFloat(amountVal);
    const nextIdx = this.state.investorDashboardWithdrawals.length + 1;
    const newId = `WTH-2026-90${nextIdx}`;

    const newWithdrawal = {
      reqId: newId,
      amount,
      date: new Date().toISOString().slice(0, 10),
      status: "Pending"
    };

    // Add to investor list
    this.state.investorDashboardWithdrawals.push(newWithdrawal);

    document.getElementById("investor-modal-mount").innerHTML = "";
    this.showToast(`Capital withdrawal request ${newId} submitted for approval.`, "success");
    this.renderAppShell();
  },

  triggerInvestorCreateTicket: function() {
    const mount = document.getElementById("investor-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('investor-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Raise Support Ticket</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "investor-tkt-subject", label: "Subject", placeholder: "e.g. Tax TDS compliance form 16A request", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Support Category</label>
              ${window.Components.select({
                id: "investor-tkt-cat",
                options: [
                  { value: "Payments", label: "Commissions & Payouts" },
                  { value: "Technical Support", label: "Partner Portal Access" },
                  { value: "Franchise", label: "Investor Bond Queries" }
                ],
                value: "Payments"
              })}
            </div>
            ${window.Components.textInput({ id: "investor-tkt-desc", label: "Detailed Description", placeholder: "Provide error parameters...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('investor-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Ticket", onclick: "UI.submitInvestorCreateTicket()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitInvestorCreateTicket: function() {
    const subject = document.getElementById("investor-tkt-subject").value.trim();
    const cat = document.getElementById("investor-tkt-cat").value;
    const desc = document.getElementById("investor-tkt-desc").value.trim();

    if (!subject || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const nextIdx = this.state.investorDashboardTickets.length + 1;
    const newId = `TKT-2026-90${nextIdx}`;

    const newTicket = {
      appNumber: newId,
      subject,
      category: cat,
      priority: "Medium",
      status: "Open",
      createdDate: new Date().toISOString().slice(0, 10),
      description: desc,
      email: "subbu.swamy@capital.demo",
      conversationsThread: [ { sender: "System", time: new Date().toISOString().slice(0, 16).replace("T", " "), text: "Investor help ticket registered in queues.", system: true } ]
    };

    // Add to investor support lists
    this.state.investorDashboardTickets.push(newTicket);
    // Add to global support list
    this.state.ticketList.push(Object.assign({}, newTicket, {
      requester: "Subbu Swamy",
      role: "Investors",
      assignedTo: "Vikram Sen",
      internalNotes: [],
      resolutionSummary: ""
    }));

    document.getElementById("investor-modal-mount").innerHTML = "";
    this.showToast(`Support ticket ${newId} raised successfully.`, "success");
    this.renderAppShell();
  },

  // 34. Settings Management Action Handlers
  setSettingsActiveTab: function(tabId) {
    this.state.settingsActiveTab = tabId;
    this.renderAppShell();
  },

  handleSaveSettings: function() {
    // Collect active input data parameters mock
    const platformNameInput = document.getElementById("set-gen-name");
    if (platformNameInput && platformNameInput.value) {
      this.state.systemSettings.platformName = platformNameInput.value.trim();
    }

    const orgNameInput = document.getElementById("set-org-name");
    if (orgNameInput && orgNameInput.value) {
      this.state.systemSettings.orgName = orgNameInput.value.trim();
    }

    const orgAddressInput = document.getElementById("set-org-address");
    if (orgAddressInput && orgAddressInput.value) {
      this.state.systemSettings.orgAddress = orgAddressInput.value.trim();
    }

    const orgGstInput = document.getElementById("set-org-gst");
    if (orgGstInput && orgGstInput.value) {
      this.state.systemSettings.orgGst = orgGstInput.value.trim();
    }

    const orgPanInput = document.getElementById("set-org-pan");
    if (orgPanInput && orgPanInput.value) {
      this.state.systemSettings.orgPan = orgPanInput.value.trim();
    }

    window.API.updateSettings(this.state.systemSettings).then(() => {
      this.showToast("Configuration parameters persisted successfully.", "success");
      this.renderAppShell();
    });
  },

  handleExportConfig: function() {
    window.API.exportConfiguration().then(() => {
      const configStr = JSON.stringify(this.state.systemSettings, null, 2);
      this.showToast("System configuration snapshot exported in JSON format.", "success");
      console.log("[Settings Export]", configStr);
    });
  },

  handleImportConfig: function() {
    const mount = document.getElementById("settings-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('settings-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Import Configuration</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "settings-import-file", type: "file", label: "Select JSON Snapshot", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('settings-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Restore Snapshot", onclick: "UI.submitImportConfig()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitImportConfig: function() {
    const fileInput = document.getElementById("settings-import-file");
    if (!fileInput || !fileInput.value) {
      this.showToast("Please select a valid backup configuration file.", "error");
      return;
    }

    window.API.importConfiguration({ file: fileInput.value }).then(() => {
      document.getElementById("settings-modal-mount").innerHTML = "";
      this.showToast("Platform configurations restored successfully.", "success");
      this.renderAppShell();
    });
  },

  triggerManualBackup: function() {
    const nextIdx = this.state.systemSettings.backups.length + 1;
    const name = `learnova_db_manual_20260628_v${nextIdx}.tar.gz`;
    const date = new Date().toISOString().slice(0, 16).replace("T", " ");

    const newBackup = {
      name,
      date,
      size: "246 MB",
      checksum: Math.random().toString(16).slice(2, 14)
    };

    // Prepend to backup logs list
    this.state.systemSettings.backups.unshift(newBackup);
    this.state.systemSettings.lastBackup = "Just Now";

    this.showToast(`Manual system backup ${name} created.`, "success");
    this.renderAppShell();
  },

  triggerGenerateApiKey: function() {
    const mount = document.getElementById("settings-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('settings-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Generate API Key</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "set-apikey-label", label: "Client Label Identifier", placeholder: "e.g. Android App Client", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Environment Scope</label>
              ${window.Components.select({
                id: "set-apikey-scope",
                options: [
                  { value: "Production", label: "Production (Live Mode)" },
                  { value: "Staging", label: "Staging (Test Mode)" }
                ],
                value: "Production"
              })}
            </div>
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('settings-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Generate Token", onclick: "UI.submitGenerateApiKey()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitGenerateApiKey: function() {
    const label = document.getElementById("set-apikey-label").value.trim();
    const scope = document.getElementById("set-apikey-scope").value;

    if (!label) {
      this.showToast("Client identifier label is required.", "error");
      return;
    }

    const randomHex = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const keyVal = `pk_${scope === "Production" ? "live" : "test"}_${randomHex}`;

    const newKey = {
      label,
      scope,
      keyVal
    };

    // Add to api keys roster
    this.state.systemSettings.apiKeys.push(newKey);

    document.getElementById("settings-modal-mount").innerHTML = "";
    this.showToast(`Developer key generated for ${label}.`, "success");
    this.renderAppShell();
  },

  // 35. User Management Action Handlers
  setUserActiveTab: function(tabId) {
    this.state.userActiveTab = tabId;
    this.state.userSelectedIds = [];
    this.renderAppShell();
  },

  toggleUserRowSelect: function(id) {
    const idx = this.state.userSelectedIds.indexOf(id);
    if (idx > -1) {
      this.state.userSelectedIds.splice(idx, 1);
    } else {
      this.state.userSelectedIds.push(id);
    }
    this.renderAppShell();
  },

  toggleUserSelectAll: function(isAllChecked) {
    if (isAllChecked) {
      this.state.userSelectedIds = [];
    } else {
      this.state.userSelectedIds = this.state.userList.map(u => u.appNumber);
    }
    this.renderAppShell();
  },

  handleUserFilterSearch: function() {
    const input = document.getElementById("user-search-input");
    const select = document.getElementById("user-status-filter");
    if (input) this.state.userSearchQuery = input.value.trim();
    if (select) this.state.userStatusFilter = select.value;
    this.renderAppShell();
  },

  handleUserFilterReset: function() {
    this.state.userSearchQuery = "";
    this.state.userStatusFilter = "";
    this.renderAppShell();
  },

  triggerUserProfileDrawer: function(id) {
    this.state.userDetailsId = id;
    this.state.userProfileTab = "personal";
    this.renderAppShell();
  },

  setUserProfileDrawerTab: function(userId, tabId) {
    this.state.userProfileTab = tabId;
    this.renderAppShell();
  },

  handleUserStatusUpdate: function(userId, action) {
    const user = this.state.userList.find(u => u.appNumber === userId);
    if (!user) return;

    const statusMap = {
      active: "Active",
      deactivate: "Pending",
      suspended: "Suspended"
    };

    const newStatus = statusMap[action] || "Active";
    user.status = newStatus;

    if (!this.state.activityLogs[userId]) this.state.activityLogs[userId] = [];
    this.state.activityLogs[userId].push({
      date: new Date().toISOString().slice(0, 16).replace("T", " "),
      action: `Update Account Status`,
      admin: "Learnova Admin",
      remarks: `Account status set to ${newStatus}.`
    });

    this.showToast(`User status updated to ${newStatus}.`, "success");
    this.renderAppShell();
  },

  handleUserResetPassword: function(userId) {
    this.showConfirmationDialog({
      title: "Reset User Password?",
      message: `Are you sure you want to generate a new secure password reset link for user ${userId}?`,
      onConfirm: () => {
        this.showToast(`Password reset link dispatched to user email.`, "success");
      }
    });
  },

  triggerUserEditForm: function(userId) {
    const user = this.state.userList.find(u => u.appNumber === userId);
    if (!user) return;

    const mount = document.getElementById("user-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('user-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Edit User Details</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "edit-usr-name", label: "Full Name", value: user.name, required: true })}
            ${window.Components.textInput({ id: "edit-usr-email", label: "Email Address", value: user.email, required: true })}
            ${window.Components.textInput({ id: "edit-usr-mobile", label: "Mobile Number", value: user.mobile, required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('user-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Changes", onclick: `UI.submitUserEditForm('${userId}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitUserEditForm: function(userId) {
    const name = document.getElementById("edit-usr-name").value.trim();
    const email = document.getElementById("edit-usr-email").value.trim();
    const mobile = document.getElementById("edit-usr-mobile").value.trim();

    if (!name || !email || !mobile) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const user = this.state.userList.find(u => u.appNumber === userId);
    if (user) {
      user.name = name;
      user.email = email;
      user.mobile = mobile;
    }

    document.getElementById("user-modal-mount").innerHTML = "";
    this.showToast("User details updated successfully.", "success");
    this.renderAppShell();
  },

  triggerUserAssignRole: function(userId) {
    const user = this.state.userList.find(u => u.appNumber === userId);
    if (!user) return;

    const mount = document.getElementById("user-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('user-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Reassign System Role</h3>
          <div class="flex flex-col gap-3">
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select New Role</label>
              ${window.Components.select({
                id: "assign-usr-role",
                options: [
                  { value: "Students", label: "Students" },
                  { value: "Franchisees", label: "Franchisees" },
                  { value: "Channel Partners", label: "Channel Partners" },
                  { value: "Investors", label: "Investors" },
                  { value: "Administrators", label: "Administrators" }
                ],
                value: user.role
              })}
            </div>
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('user-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Confirm Reassignment", onclick: `UI.submitUserAssignRole('${userId}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitUserAssignRole: function(userId) {
    const role = document.getElementById("assign-usr-role").value;
    const user = this.state.userList.find(u => u.appNumber === userId);
    if (user) {
      user.role = role;
    }

    document.getElementById("user-modal-mount").innerHTML = "";
    this.showToast("System role reassigned successfully.", "success");
    this.renderAppShell();
  },

  handleUserBulkActionSubmit: function() {
    const action = document.getElementById("user-bulk-action").value;
    const ids = this.state.userSelectedIds || [];

    if (!action) {
      this.showToast("Please choose a bulk action to apply.", "error");
      return;
    }

    if (ids.length === 0) {
      this.showToast("Please select at least one user record row.", "error");
      return;
    }

    if (action === "export") {
      this.showToast(`Exported ${ids.length} selected users in CSV format.`, "success");
      this.state.userSelectedIds = [];
      this.renderAppShell();
      return;
    }

    const statusMap = {
      activate: "Active",
      deactivate: "Pending",
      suspend: "Suspended"
    };

    const targetStatus = statusMap[action];
    if (targetStatus) {
      ids.forEach(uid => {
        const user = this.state.userList.find(u => u.appNumber === uid);
        if (user) user.status = targetStatus;
      });
      this.showToast(`Bulk status updated for ${ids.length} accounts.`, "success");
    }

    this.state.userSelectedIds = [];
    this.renderAppShell();
  },

  // 36. Role & Permission Management Action Handlers
  toggleRoleRowSelect: function(id) {
    const idx = this.state.roleSelectedIds.indexOf(id);
    if (idx > -1) {
      this.state.roleSelectedIds.splice(idx, 1);
    } else {
      this.state.roleSelectedIds.push(id);
    }
    this.renderAppShell();
  },

  toggleRoleSelectAll: function(isAllChecked) {
    if (isAllChecked) {
      this.state.roleSelectedIds = [];
    } else {
      this.state.roleSelectedIds = this.state.roleList.map(r => r.roleName);
    }
    this.renderAppShell();
  },

  handleRoleFilterSearch: function() {
    const input = document.getElementById("role-search-input");
    const select = document.getElementById("role-status-filter");
    if (input) this.state.roleSearchQuery = input.value.trim();
    if (select) this.state.roleStatusFilter = select.value;
    this.renderAppShell();
  },

  handleRoleFilterReset: function() {
    this.state.roleSearchQuery = "";
    this.state.roleStatusFilter = "";
    this.renderAppShell();
  },

  triggerRoleDetailsDrawer: function(id) {
    this.state.roleDetailsId = id;
    this.state.roleProfileTab = "permissions";
    this.renderAppShell();
  },

  setRoleProfileDrawerTab: function(roleId, tabId) {
    this.state.roleProfileTab = tabId;
    this.renderAppShell();
  },

  handleRoleStatusUpdate: function(roleId, action) {
    const role = this.state.roleList.find(r => r.roleName === roleId);
    if (!role) return;

    role.status = action === "active" ? "Active" : "Inactive";
    this.showToast(`Role status set to ${role.status}.`, "success");
    this.renderAppShell();
  },

  triggerRoleCreateForm: function() {
    const mount = document.getElementById("role-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('role-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Create Custom Role</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "create-role-name", label: "Role Name", placeholder: "e.g. Zonal Manager", required: true })}
            ${window.Components.textInput({ id: "create-role-desc", label: "Role Description", placeholder: "Explain administrative scopes...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('role-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Create Role", onclick: "UI.submitRoleCreateForm()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitRoleCreateForm: function() {
    const name = document.getElementById("create-role-name").value.trim();
    const desc = document.getElementById("create-role-desc").value.trim();

    if (!name || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const newRole = {
      roleName: name,
      description: desc,
      usersAssigned: 0,
      permissionsCount: 10,
      createdDate: new Date().toISOString().slice(0, 10),
      status: "Active",
      isCustom: true
    };

    this.state.roleList.push(newRole);
    document.getElementById("role-modal-mount").innerHTML = "";
    this.showToast(`Custom role ${name} created.`, "success");
    this.renderAppShell();
  },

  triggerRoleEditForm: function(roleId) {
    const role = this.state.roleList.find(r => r.roleName === roleId);
    if (!role) return;

    const mount = document.getElementById("role-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('role-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Edit Role Parameters</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "edit-role-name", label: "Role Name", value: role.roleName, required: true })}
            ${window.Components.textInput({ id: "edit-role-desc", label: "Role Description", value: role.description, required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('role-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Edits", onclick: `UI.submitRoleEditForm('${roleId}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitRoleEditForm: function(roleId) {
    const name = document.getElementById("edit-role-name").value.trim();
    const desc = document.getElementById("edit-role-desc").value.trim();

    if (!name || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const role = this.state.roleList.find(r => r.roleName === roleId);
    if (role) {
      role.roleName = name;
      role.description = desc;
    }

    document.getElementById("role-modal-mount").innerHTML = "";
    this.showToast("Role details updated.", "success");
    this.renderAppShell();
  },

  handleCloneRole: function(roleId) {
    const role = this.state.roleList.find(r => r.roleName === roleId);
    if (!role) return;

    const cloned = Object.assign({}, role, {
      roleName: `${role.roleName} (Copy)`,
      usersAssigned: 0,
      isCustom: true,
      createdDate: new Date().toISOString().slice(0, 10)
    });

    this.state.roleList.push(cloned);
    this.showToast(`Role ${roleId} successfully cloned.`, "success");
    this.renderAppShell();
  },

  handleDeleteCustomRole: function(roleId) {
    const idx = this.state.roleList.findIndex(r => r.roleName === roleId);
    if (idx > -1) {
      this.state.roleList.splice(idx, 1);
      this.showToast(`Role ${roleId} deleted.`, "success");
    }
    this.renderAppShell();
  },

  submitSavePermissionsMatrix: function() {
    this.showToast("RBAC matrix permissions saved successfully.", "success");
    document.getElementById("role-profile-mount").innerHTML = "";
  },

  triggerAssignUsersToRole: function(roleId) {
    const mount = document.getElementById("role-modal-mount");
    
    // Generate select options for unassigned users
    const options = this.state.userList.map(u => ({ value: u.appNumber, label: `${u.name} (${u.email})` }));

    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('role-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Assign Users to Role</h3>
          <div class="flex flex-col gap-3">
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Choose Staff Account</label>
              ${window.Components.select({
                id: "assign-usr-to-role-select",
                options,
                value: options[0] ? options[0].value : ""
              })}
            </div>
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('role-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Assign Staff", onclick: `UI.submitAssignUsersToRole('${roleId}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitAssignUsersToRole: function(roleId) {
    const userId = document.getElementById("assign-usr-to-role-select").value;
    const user = this.state.userList.find(u => u.appNumber === userId);
    if (user) {
      user.role = roleId;
    }

    const role = this.state.roleList.find(r => r.roleName === roleId);
    if (role) {
      role.usersAssigned += 1;
    }

    document.getElementById("role-modal-mount").innerHTML = "";
    this.showToast("User successfully assigned to role.", "success");
    this.renderAppShell();
  },

  handleRemoveUserFromRole: function(roleId, userId) {
    const user = this.state.userList.find(u => u.appNumber === userId);
    if (user) {
      user.role = "Students"; // Reset to low role default
    }

    const role = this.state.roleList.find(r => r.roleName === roleId);
    if (role && role.usersAssigned > 0) {
      role.usersAssigned -= 1;
    }

    this.showToast("User removed from role scope.", "success");
    this.renderAppShell();
  },

  handleRoleBulkActionSubmit: function() {
    const action = document.getElementById("role-bulk-action").value;
    const ids = this.state.roleSelectedIds || [];

    if (!action) {
      this.showToast("Please choose a bulk action to apply.", "error");
      return;
    }

    if (ids.length === 0) {
      this.showToast("Please select at least one role record row.", "error");
      return;
    }

    if (action === "export") {
      this.showToast(`Exported ${ids.length} selected roles.`, "success");
      this.state.roleSelectedIds = [];
      this.renderAppShell();
      return;
    }

    const statusVal = action === "enable" ? "Active" : "Inactive";
    ids.forEach(rid => {
      const role = this.state.roleList.find(r => r.roleName === rid);
      if (role) role.status = statusVal;
    });

    this.showToast(`Bulk status updated for ${ids.length} roles.`, "success");
    this.state.roleSelectedIds = [];
    this.renderAppShell();
  },

  // 37. Franchise Portal Action Handlers
  setFranchiseDashboardTab: function(tabId) {
    this.state.franchiseDashboardTab = tabId;
    this.navigateTo("franchise-dash-" + tabId);
  },

  triggerFranchiseCreateInvoice: function() {
    const mount = document.getElementById("franchise-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('franchise-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Create Student Invoice</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "fran-inv-student", label: "Student Name", placeholder: "e.g. Rohan Shinde", required: true })}
            ${window.Components.textInput({ id: "fran-inv-amount", type: "number", label: "Invoice Amount (₹)", placeholder: "e.g. 45000", required: true })}
            ${window.Components.textInput({ id: "fran-inv-date", type: "date", label: "Due Date", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('franchise-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Generate Invoice", onclick: "UI.submitFranchiseCreateInvoice()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitFranchiseCreateInvoice: function() {
    const student = document.getElementById("fran-inv-student").value.trim();
    const amountVal = document.getElementById("fran-inv-amount").value.trim();
    const dueDate = document.getElementById("fran-inv-date").value;

    if (!student || !amountVal || !dueDate) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const amount = parseFloat(amountVal);
    const nextIdx = this.state.franchiseInvoices.length + 1;
    const invoiceId = `INV-2026-90${nextIdx}`;

    const newInvoice = {
      invoiceId,
      studentName: student,
      amount,
      dueDate,
      status: "Unpaid"
    };

    // Add to local invoice registry
    this.state.franchiseInvoices.push(newInvoice);

    // Sync to global payments log
    this.state.paymentList.push({
      appNumber: invoiceId,
      franchiseeName: "Adyar Center",
      city: "Chennai",
      amount,
      date: new Date().toISOString().slice(0, 10),
      paymentMethod: "Razorpay Checkout",
      paymentStatus: "Pending Approval"
    });

    document.getElementById("franchise-modal-mount").innerHTML = "";
    this.showToast(`Invoice ${invoiceId} generated successfully.`, "success");
    this.renderAppShell();
  },

  triggerFranchiseCreateTicket: function() {
    const mount = document.getElementById("franchise-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('franchise-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Raise Support Ticket</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "fran-tkt-subject", label: "Subject", placeholder: "e.g. Commission payout delay", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
              ${window.Components.select({
                id: "fran-tkt-cat",
                options: [
                  { value: "Payments", label: "Commissions & Payouts" },
                  { value: "Technical Support", label: "Access Queries" }
                ],
                value: "Payments"
              })}
            </div>
            ${window.Components.textInput({ id: "fran-tkt-desc", label: "Detailed Description", placeholder: "Provide transaction identifiers...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('franchise-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Ticket", onclick: "UI.submitFranchiseCreateTicket()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitFranchiseCreateTicket: function() {
    const subject = document.getElementById("fran-tkt-subject").value.trim();
    const cat = document.getElementById("fran-tkt-cat").value;
    const desc = document.getElementById("fran-tkt-desc").value.trim();

    if (!subject || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const newId = `TKT-2026-905`;

    const newTicket = {
      appNumber: newId,
      subject,
      category: cat,
      priority: "Medium",
      status: "Open",
      createdDate: new Date().toISOString().slice(0, 10),
      description: desc,
      email: "adyar.center@learnova.com",
      conversationsThread: [ { sender: "System", time: new Date().toISOString().slice(0, 16).replace("T", " "), text: "Franchise support ticket registered.", system: true } ]
    };

    // Add to global support list
    this.state.ticketList.push(Object.assign({}, newTicket, {
      requester: "Ganesh Raman",
      role: "Franchise Partners",
      assignedTo: "Vikram Sen",
      internalNotes: [],
      resolutionSummary: ""
    }));

    document.getElementById("franchise-modal-mount").innerHTML = "";
    this.showToast(`Support ticket ${newId} raised successfully.`, "success");
    this.renderAppShell();
  },

  // 38. Trainer Portal Action Handlers
  setTrainerDashboardTab: function(tabId) {
    this.state.trainerDashboardTab = tabId;
    this.navigateTo("trainer-dash-" + tabId);
  },

  submitSaveTrainerAttendance: function() {
    this.showToast("Student class attendance registers saved successfully.", "success");
    this.navigateTo("trainer-dashboard");
  },

  triggerTrainerGradeAssignment: function(id) {
    const asg = this.state.trainerAssignments.find(a => a.id === id);
    if (!asg) return;

    const mount = document.getElementById("trainer-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('trainer-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Review & Grade Assignment</h3>
          <div class="flex flex-col gap-3">
            <div class="text-xs font-semibold text-slate-650 dark:text-slate-350 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200/50 dark:border-slate-850/50">
              <span class="text-slate-400 font-bold uppercase tracking-wider block text-[9px]">Student Submission</span>
              <span class="font-bold block mt-1">${asg.studentName} • ${asg.title}</span>
            </div>
            ${window.Components.textInput({ id: "tr-grade-val", label: "Grade Score (e.g. A, B+, 90%)", placeholder: "e.g. A+", required: true })}
            ${window.Components.textInput({ id: "tr-grade-feed", label: "Feedback Notes", placeholder: "Excellent Scene configurations...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('trainer-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Grade", onclick: `UI.submitTrainerGradeAssignment('${id}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitTrainerGradeAssignment: function(id) {
    const grade = document.getElementById("tr-grade-val").value.trim();
    const feedback = document.getElementById("tr-grade-feed").value.trim();

    if (!grade || !feedback) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const asg = this.state.trainerAssignments.find(a => a.id === id);
    if (asg) {
      asg.grade = grade;
    }

    document.getElementById("trainer-modal-mount").innerHTML = "";
    this.showToast("Assignment graded and feedback sent to student.", "success");
    this.renderAppShell();
  },

  handleJoinLiveClass: function(id) {
    const session = this.state.trainerLiveSessions.find(s => s.id === id);
    if (!session) return;

    this.showConfirmationDialog({
      title: "Join Zoom Virtual Lecture?",
      message: `You are about to start the virtual classroom lecture session: "${session.title}". Click confirm to launch Meeting interface client.`,
      onConfirm: () => {
        this.showToast("Launching Zoom XR meeting client...", "success");
      }
    });
  },

  triggerTrainerCreateTicket: function() {
    const mount = document.getElementById("trainer-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('trainer-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Raise Support Ticket</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "tr-tkt-subject", label: "Subject", placeholder: "e.g. Virtual room Zoom token error", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
              ${window.Components.select({
                id: "tr-tkt-cat",
                options: [
                  { value: "LMS Technical", label: "LMS Classroom Errors" },
                  { value: "Admin Assistance", label: "Center Timetables" }
                ],
                value: "LMS Technical"
              })}
            </div>
            ${window.Components.textInput({ id: "tr-tkt-desc", label: "Detailed Description", placeholder: "Describe the console API error logs...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('trainer-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Ticket", onclick: "UI.submitTrainerCreateTicket()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitTrainerCreateTicket: function() {
    const subject = document.getElementById("tr-tkt-subject").value.trim();
    const cat = document.getElementById("tr-tkt-cat").value;
    const desc = document.getElementById("tr-tkt-desc").value.trim();

    if (!subject || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const newId = `TKT-2026-908`;

    const newTicket = {
      appNumber: newId,
      subject,
      category: cat,
      priority: "Medium",
      status: "Open",
      createdDate: new Date().toISOString().slice(0, 10),
      description: desc,
      email: "anil.mehta@learnova.com",
      conversationsThread: [ { sender: "System", time: new Date().toISOString().slice(0, 16).replace("T", " "), text: "Trainer support ticket registered.", system: true } ]
    };

    // Add to global support list
    this.state.ticketList.push(Object.assign({}, newTicket, {
      requester: "Anil Mehta",
      role: "Trainer",
      assignedTo: "Vikram Sen",
      internalNotes: [],
      resolutionSummary: ""
    }));

    document.getElementById("trainer-modal-mount").innerHTML = "";
    this.showToast(`Support ticket ${newId} raised successfully.`, "success");
    this.renderAppShell();
  },

  // 39. Accounts Portal Action Handlers
  setAccountsDashboardTab: function(tabId) {
    this.state.accountsDashboardTab = tabId;
    this.navigateTo("accounts-dash-" + tabId);
  },

  triggerAccountsCreateInvoice: function() {
    const mount = document.getElementById("accounts-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('accounts-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Create Student Invoice</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "acc-inv-student", label: "Student Name", placeholder: "e.g. Rohan Shinde", required: true })}
            ${window.Components.textInput({ id: "acc-inv-amount", type: "number", label: "Invoice Amount (₹)", placeholder: "e.g. 45000", required: true })}
            ${window.Components.textInput({ id: "acc-inv-date", type: "date", label: "Due Date", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('accounts-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Generate Invoice", onclick: "UI.submitAccountsCreateInvoice()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitAccountsCreateInvoice: function() {
    const student = document.getElementById("acc-inv-student").value.trim();
    const amountVal = document.getElementById("acc-inv-amount").value.trim();
    const dueDate = document.getElementById("acc-inv-date").value;

    if (!student || !amountVal || !dueDate) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const amount = parseFloat(amountVal);
    const nextIdx = this.state.accountsInvoices.length + 1;
    const invoiceId = `INV-2026-80${nextIdx}`;

    const newInvoice = {
      invoiceId,
      studentName: student,
      amount,
      dueDate,
      status: "Unpaid"
    };

    // Add to local invoice registry
    this.state.accountsInvoices.push(newInvoice);

    // Sync to global payments log
    this.state.paymentList.push({
      appNumber: invoiceId,
      franchiseeName: "Corporate Office",
      city: "Chennai",
      amount,
      date: new Date().toISOString().slice(0, 10),
      paymentMethod: "Bank Draft",
      paymentStatus: "Pending Approval"
    });

    document.getElementById("accounts-modal-mount").innerHTML = "";
    this.showToast(`Invoice ${invoiceId} generated successfully.`, "success");
    this.renderAppShell();
  },

  handleApproveRefund: function(id) {
    const request = this.state.accountsRefunds.find(r => r.id === id);
    if (request) {
      request.status = "Approved";
      this.showToast(`Refund request ${id} approved and routed for payment.`, "success");
      this.renderAppShell();
    }
  },

  handleRejectRefund: function(id) {
    const request = this.state.accountsRefunds.find(r => r.id === id);
    if (request) {
      request.status = "Rejected";
      this.showToast(`Refund request ${id} rejected.`, "error");
      this.renderAppShell();
    }
  },

  triggerAccountsCreateExpense: function() {
    const mount = document.getElementById("accounts-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('accounts-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Add Operating Expense</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "acc-exp-title", label: "Expense Description", placeholder: "e.g. Office marketing assets", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
              ${window.Components.select({
                id: "acc-exp-cat",
                options: [
                  { value: "Infrastructure", label: "Infrastructure & Tools" },
                  { value: "Marketing", label: "Marketing Campaigns" },
                  { value: "Salaries", label: "Instructor Allowances" }
                ],
                value: "Infrastructure"
              })}
            </div>
            ${window.Components.textInput({ id: "acc-exp-amount", type: "number", label: "Expense Amount (₹)", placeholder: "e.g. 5000", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('accounts-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Add Expense", onclick: "UI.submitAccountsCreateExpense()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitAccountsCreateExpense: function() {
    const title = document.getElementById("acc-exp-title").value.trim();
    const cat = document.getElementById("acc-exp-cat").value;
    const amountVal = document.getElementById("acc-exp-amount").value.trim();

    if (!title || !amountVal) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const amount = parseFloat(amountVal);
    const nextIdx = this.state.accountsExpenses.length + 1;
    const expenseId = `EXP-2026-90${nextIdx}`;

    const newExpense = {
      id: expenseId,
      title,
      category: cat,
      amount,
      date: new Date().toISOString().slice(0, 10)
    };

    // Add to local expenses registry
    this.state.accountsExpenses.push(newExpense);

    document.getElementById("accounts-modal-mount").innerHTML = "";
    this.showToast(`Expense ${expenseId} added successfully.`, "success");
    this.renderAppShell();
  },

  triggerAccountsCreateTicket: function() {
    const mount = document.getElementById("accounts-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('accounts-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Raise Support Ticket</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "acc-tkt-subject", label: "Subject", placeholder: "e.g. Gateway transaction failure log", required: true })}
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
              ${window.Components.select({
                id: "acc-tkt-cat",
                options: [
                  { value: "Payment Gateway", label: "Payment Gateway Errors" },
                  { value: "Technical", label: "Internal Ledger Errors" }
                ],
                value: "Payment Gateway"
              })}
            </div>
            ${window.Components.textInput({ id: "acc-tkt-desc", label: "Detailed Description", placeholder: "Provide transaction IDs and response payloads...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('accounts-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Ticket", onclick: "UI.submitAccountsCreateTicket()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitAccountsCreateTicket: function() {
    const subject = document.getElementById("acc-tkt-subject").value.trim();
    const cat = document.getElementById("acc-tkt-cat").value;
    const desc = document.getElementById("acc-tkt-desc").value.trim();

    if (!subject || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const newId = `TKT-2026-912`;

    const newTicket = {
      appNumber: newId,
      subject,
      category: cat,
      priority: "Medium",
      status: "Open",
      createdDate: new Date().toISOString().slice(0, 10),
      description: desc,
      email: "amit.sen@learnova.com",
      conversationsThread: [ { sender: "System", time: new Date().toISOString().slice(0, 16).replace("T", " "), text: "Accounts support ticket registered.", system: true } ]
    };

    // Add to global support list
    this.state.ticketList.push(Object.assign({}, newTicket, {
      requester: "Amit Sen",
      role: "Accounts Manager",
      assignedTo: "Vikram Sen",
      internalNotes: [],
      resolutionSummary: ""
    }));

    document.getElementById("accounts-modal-mount").innerHTML = "";
    this.showToast(`Support ticket ${newId} raised successfully.`, "success");
    this.renderAppShell();
  },

  // 40. Support Executive Portal Action Handlers
  setSupportDashboardTab: function(tabId) {
    this.state.supportDashboardTab = tabId;
    this.navigateTo("support-dash-" + tabId);
  },

  handleAssignTicket: function(id) {
    const tkt = this.state.ticketList.find(t => t.appNumber === id);
    if (tkt) {
      tkt.assignedTo = "Vikram Sen";
      tkt.status = "In Progress";
      this.showToast(`Ticket ${id} assigned to you.`, "success");
      this.renderAppShell();
    }
  },

  triggerSupportReviewTicket: function(id) {
    const tkt = this.state.ticketList.find(t => t.appNumber === id);
    if (!tkt) return;

    const mount = document.getElementById("support-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('support-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-lg w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
            <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Review Ticket Workspace: ${id}</h3>
            <span class="px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase tracking-wider bg-slate-100 text-slate-500 border-slate-200">${tkt.priority}</span>
          </div>

          <div class="flex flex-col gap-2.5 text-xs font-semibold text-slate-650 dark:text-slate-350 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200/50 dark:border-slate-850/50">
            <div><span class="text-slate-400">Requester:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${tkt.requester} (${tkt.role})</span></div>
            <div><span class="text-slate-400">Subject:</span> <span class="font-bold text-slate-800 dark:text-slate-200">${tkt.subject}</span></div>
            <div><span class="text-slate-400">Description:</span> <p class="mt-1">${tkt.description || 'No description provided.'}</p></div>
          </div>

          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "se-tkt-reply", label: "Send Reply to Customer", placeholder: "Hi, I have reviewed your gateway parameters...", required: true })}
            ${window.Components.textInput({ id: "se-tkt-notes", label: "Add Internal Private Notes", placeholder: "Checking gateway logs internally...", required: false })}
          </div>

          <div class="flex gap-2 justify-between pt-2">
            <div class="flex gap-1.5">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Escalate", onclick: `UI.handleSupportEscalateTicket('${id}')` })}
              ${window.Components.button({ variant: "outline", size: "sm", label: "Close & Resolve", onclick: `UI.handleSupportCloseTicket('${id}')` })}
            </div>
            <div class="flex gap-1.5">
              ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('support-modal-mount').innerHTML=''" })}
              ${window.Components.button({ variant: "primary", size: "sm", label: "Submit Response", onclick: `UI.submitSupportReviewTicketReply('${id}')` })}
            </div>
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitSupportReviewTicketReply: function(id) {
    const reply = document.getElementById("se-tkt-reply").value.trim();
    const notes = document.getElementById("se-tkt-notes").value.trim();

    if (!reply) {
      this.showToast("Reply message cannot be empty.", "error");
      return;
    }

    const tkt = this.state.ticketList.find(t => t.appNumber === id);
    if (tkt) {
      tkt.conversationsThread.push({
        sender: "Vikram Sen",
        time: new Date().toISOString().slice(0, 16).replace("T", " "),
        text: reply
      });
      if (notes) {
        tkt.internalNotes.push({
          author: "Vikram Sen",
          time: new Date().toISOString().slice(0, 16).replace("T", " "),
          text: notes
        });
      }
    }

    document.getElementById("support-modal-mount").innerHTML = "";
    this.showToast("Response successfully dispatched to customer.", "success");
    this.renderAppShell();
  },

  handleSupportEscalateTicket: function(id) {
    const tkt = this.state.ticketList.find(t => t.appNumber === id);
    if (tkt) {
      tkt.status = "Escalated";
      tkt.priority = "Critical";
      document.getElementById("support-modal-mount").innerHTML = "";
      this.showToast(`Ticket ${id} escalated to technical supervisor.`, "warning");
      this.renderAppShell();
    }
  },

  handleSupportCloseTicket: function(id) {
    const tkt = this.state.ticketList.find(t => t.appNumber === id);
    if (tkt) {
      tkt.status = "Resolved";
      tkt.resolutionSummary = "Resolved via help desk agent guidelines.";
      document.getElementById("support-modal-mount").innerHTML = "";
      this.showToast(`Ticket ${id} marked as resolved.`, "success");
      this.renderAppShell();
    }
  },

  submitSupportLiveChatReply: function() {
    const val = document.getElementById("live-chat-reply-input").value.trim();
    if (!val) return;

    const timeline = document.getElementById("live-chat-timeline-container");
    const div = document.createElement("div");
    div.className = "p-2.5 bg-indigo-50 dark:bg-indigo-950 border border-indigo-200/50 dark:border-indigo-850/50 rounded-xl text-xs text-slate-650 dark:text-slate-350 self-end text-right";
    div.innerHTML = `
      <span class="font-bold text-indigo-400 block text-[9px]">Agent: Vikram Sen</span>
      <p class="mt-1">${val}</p>
    `;
    timeline.appendChild(div);

    document.getElementById("live-chat-reply-input").value = "";
    this.showToast("Reply sent to student chat timeline.", "success");
  },

  // 41. RBAC Action Handlers
  setRBACSection: function(section) {
    this.state.rbacSection = section;
    this.renderAppShell();
  },

  handleRBACFilter: function() {
    this.state.roleSearchQuery = document.getElementById("rbac-search-role").value.trim();
    this.state.roleSearchUser = document.getElementById("rbac-search-user").value.trim();
    this.state.roleStatusFilter = document.getElementById("rbac-filter-status").value;
    this.state.roleTypeFilter = document.getElementById("rbac-filter-type").value;
    this.state.roleSortBy = document.getElementById("rbac-sort-by").value;
    this.renderAppShell();
  },

  handleRBACFilterReset: function() {
    this.state.roleSearchQuery = "";
    this.state.roleSearchUser = "";
    this.state.roleStatusFilter = "";
    this.state.roleTypeFilter = "";
    this.state.roleSortBy = "name";
    this.renderAppShell();
  },

  toggleRBACRowSelect: function(id) {
    const idx = this.state.roleSelectedIds.indexOf(id);
    if (idx === -1) {
      this.state.roleSelectedIds.push(id);
    } else {
      this.state.roleSelectedIds.splice(idx, 1);
    }
    this.renderAppShell();
  },

  toggleRBACSelectAll: function(isAllChecked) {
    if (isAllChecked) {
      this.state.roleSelectedIds = [];
    } else {
      this.state.roleSelectedIds = this.state.roleList.map(r => r.roleName);
    }
    this.renderAppShell();
  },

  submitRBACBulkAction: function() {
    const op = document.getElementById("rbac-bulk-op").value;
    if (!op || this.state.roleSelectedIds.length === 0) {
      this.showToast("Select rows and action first.", "error");
      return;
    }

    if (op === "activate") {
      this.state.roleSelectedIds.forEach(id => {
        const r = this.state.roleList.find(x => x.roleName === id);
        if (r) r.status = "Active";
      });
      this.showToast("Selected roles activated.", "success");
    } else if (op === "deactivate") {
      this.state.roleSelectedIds.forEach(id => {
        const r = this.state.roleList.find(x => x.roleName === id);
        if (r) r.status = "Inactive";
      });
      this.showToast("Selected roles deactivated.", "warning");
    } else if (op.startsWith("export")) {
      this.showToast(`Selected roles exported successfully.`, "success");
    }

    this.state.roleSelectedIds = [];
    this.renderAppShell();
  },

  handleRBACExport: function(format) {
    this.showToast(`RBAC roles database exported as ${format.toUpperCase()} spreadsheet.`, "success");
  },

  triggerRBACCreateRole: function() {
    const mount = document.getElementById("rbac-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('rbac-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Create Custom Security Role</h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "new-rbac-name", label: "Role Name", placeholder: "e.g. Zonal Manager", required: true })}
            ${window.Components.textInput({ id: "new-rbac-desc", label: "Role Description", placeholder: "Authorize center registrations audits...", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('rbac-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Create Role", onclick: "UI.submitRBACCreateRole()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitRBACCreateRole: function() {
    const name = document.getElementById("new-rbac-name").value.trim();
    const desc = document.getElementById("new-rbac-desc").value.trim();

    if (!name || !desc) {
      this.showToast("All fields are required.", "error");
      return;
    }

    const nextId = `ROL-00${this.state.roleList.length + 1}`;
    const newRole = {
      roleId: nextId,
      roleName: name,
      description: desc,
      usersAssigned: 0,
      status: "Active",
      createdDate: new Date().toISOString().slice(0, 10),
      isCustom: true
    };

    this.state.roleList.push(newRole);

    this.state.rbacAuditLogs.unshift({
      type: "Role Changes",
      timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
      actor: "Super Administrator",
      message: `Custom role created: "${name}"`
    });

    document.getElementById("rbac-modal-mount").innerHTML = "";
    this.showToast(`Custom role ${name} created.`, "success");
    this.renderAppShell();
  },

  triggerRBACDetailsDrawer: function(id) {
    this.state.roleDetailsId = id;
    this.renderAppShell();
  },

  setRBACProfileDrawerTab: function(roleName, tabId) {
    this.state.roleProfileTab = tabId;
    this.renderAppShell();
  },

  triggerRBACAssignUser: function(roleName) {
    const mount = document.getElementById("rbac-modal-mount");
    mount.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('rbac-modal-mount').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Assign Staff to Role</h3>
          <div class="flex flex-col gap-3">
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Staff Account</label>
              ${window.Components.select({
                id: "rbac-assign-user-id",
                options: this.state.userList.map(u => ({ value: u.appNumber, label: `${u.name} (${u.role})` })),
                value: ""
              })}
            </div>
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: "document.getElementById('rbac-modal-mount').innerHTML=''" })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Assign Role", onclick: `UI.submitRBACAssignUser('${roleName}')` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitRBACAssignUser: function(roleName) {
    const userId = document.getElementById("rbac-assign-user-id").value;
    const user = this.state.userList.find(u => u.appNumber === userId);
    const role = this.state.roleList.find(r => r.roleName === roleName);

    if (user && role) {
      // decrement old role assignment count
      const oldRole = this.state.roleList.find(r => r.roleName === user.role);
      if (oldRole && oldRole.usersAssigned > 0) oldRole.usersAssigned--;

      user.role = roleName;
      role.usersAssigned++;

      this.state.rbacAuditLogs.unshift({
        type: "Role Changes",
        timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
        actor: "Super Administrator",
        message: `Assigned user ${user.name} to role "${roleName}"`
      });

      document.getElementById("rbac-modal-mount").innerHTML = "";
      this.showToast(`User ${user.name} assigned to role ${roleName}.`, "success");
      this.renderAppShell();
    }
  },

  handleRBACRemoveUserRole: function(roleName, userId) {
    const user = this.state.userList.find(u => u.appNumber === userId);
    const role = this.state.roleList.find(r => r.roleName === roleName);
    if (user && role) {
      user.role = "Student"; // Reset default
      if (role.usersAssigned > 0) role.usersAssigned--;
      this.state.rbacAuditLogs.unshift({
        type: "Role Changes",
        timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
        actor: "Super Administrator",
        message: `Removed user ${user.name} from role "${roleName}"`
      });
      this.showToast("User role reassigned to Student.", "info");
      this.renderAppShell();
    }
  },

  handleRBACTransferOwnership: function(roleName, userId) {
    this.showToast(`Role ownership transferred to user ${userId}.`, "success");
  },

  handleCloneRBACRole: function(roleName) {
    const role = this.state.roleList.find(r => r.roleName === roleName);
    if (role) {
      const cloned = Object.assign({}, role, {
        roleId: `ROL-CLON-${this.state.roleList.length + 1}`,
        roleName: `${role.roleName} (Cloned)`,
        usersAssigned: 0,
        isCustom: true,
        createdDate: new Date().toISOString().slice(0, 10)
      });
      this.state.roleList.push(cloned);
      this.showToast(`Role ${roleName} cloned successfully.`, "success");
      this.renderAppShell();
    }
  },

  handleArchiveRBACRole: function(roleName) {
    const role = this.state.roleList.find(r => r.roleName === roleName);
    if (role) {
      role.status = "Inactive";
      this.showToast(`Role ${roleName} archived and deactivated.`, "warning");
      this.renderAppShell();
    }
  },

  submitSaveRBACPermissions: function() {
    this.showToast("Permissions matrix checkbox parameters saved successfully.", "success");
    document.getElementById("rbac-details-drawer-mount").innerHTML = "";
    this.state.roleDetailsId = null;
    this.renderAppShell();
  },

  handleApproveRBACRequest: function(id) {
    const req = this.state.rbacPendingApprovals.find(a => a.id === id);
    if (req) {
      req.status = "Approved";
      this.showToast(`Permissions request ${id} approved.`, "success");
      this.renderAppShell();
    }
  },

  handleRejectRBACRequest: function(id) {
    const req = this.state.rbacPendingApprovals.find(a => a.id === id);
    if (req) {
      req.status = "Rejected";
      this.showToast(`Permissions request ${id} rejected.`, "error");
      this.renderAppShell();
    }
  },

  getCurrentUserMeta: function() {
    if (this.state.currentUser) {
      return this.state.currentUser;
    }
    const view = this.state.activeView;
    if (view === "admin-dashboard" || view.startsWith("admin-") || view === "students" || view === "franchise-partners" || view === "investors-management" || view === "channel-partners-management" || view === "lead-management" || view === "document-management" || view === "payments" || view === "revenue-sharing" || view === "training" || view === "support-tickets" || view === "reports" || view === "notifications-mgt" || view === "users" || view === "role-mgt" || view === "settings") {
      return { name: "Learnova Admin", email: "admin@learnova.com", role: "Super Administrator" };
    } else if (view === "accounts-dashboard" || view.startsWith("accounts-dash-")) {
      return { name: "Amit Sen", email: "amit.sen@learnova.com", role: "Accounts Manager" };
    } else if (view === "support-executive-dashboard" || view.startsWith("support-dash-")) {
      return { name: "Vikram Sen", email: "vikram.sen@learnova.com", role: "Support Executive" };
    } else if (view === "trainer-dashboard" || view.startsWith("trainer-dash-")) {
      return { name: "Anil Mehta", email: "anil.mehta@learnova.com", role: "Trainer" };
    } else if (view === "student-dashboard" || view.startsWith("student-")) {
      return { name: "Rohan Shinde", email: "rohan.shinde@learnova.com", role: "Student (Level 2)" };
    } else if (view === "franchise-dashboard" || view.startsWith("franchise-dash-")) {
      return { name: "Anna Nagar Center", email: "franchise@learnova.demo", role: "Franchise Partner" };
    } else if (view === "investor-dashboard" || view.startsWith("investor-dash-")) {
      return { name: "Subbu Swamy", email: "subbu.swamy@capital.demo", role: "Investor" };
    } else if (view === "channel-partner-dashboard" || view.startsWith("partner-")) {
      return { name: "Suresh Pillai", email: "suresh@marketing.demo", role: "Channel Partner" };
    }
    return { name: "Learnova Guest", email: "guest@learnova.com", role: "Guest User" };
  },

  handleProfileMenuClick: function(option) {
    this.closeAllDropdowns();
    const user = this.getCurrentUserMeta();

    if (option === "profile") {
      this.triggerMyProfileModal(user);
    } else if (option === "settings") {
      this.triggerAccountSettingsModal(user);
    } else if (option === "password") {
      this.triggerChangePasswordModal();
    } else if (option === "notifications") {
      this.triggerNotificationSettingsModal();
    } else if (option === "logout") {
      this.confirm("Confirm Logout", "Are you sure you want to securely close your active session? All cached authentication keys will be cleared.", () => {
        this.logout();
      });
    }
  },

  triggerMyProfileModal: function(user) {
    const mountId = "demo-modal-mount-root";
    let mount = document.getElementById(mountId);
    if (!mount) {
      mount = document.createElement("div");
      mount.id = mountId;
      document.body.appendChild(mount);
    }
    mount.innerHTML = `
      <div id="my-profile-modal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1500] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('${mountId}').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4 animate-scaleUp" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            ${window.Helpers.icon("user", "w-5 h-5 text-blue-500")} My Profile Settings
          </h3>
          <div class="flex flex-col items-center gap-2 mb-2">
            <div class="relative group">
              <div id="profile-avatar-preview" class="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white font-black flex items-center justify-center text-xl shadow-md border-2 border-slate-100 dark:border-slate-800 transition-transform duration-200 group-hover:scale-105">
                ${user.name.split(" ").map(w => w[0]).join("")}
              </div>
              <label class="absolute bottom-0 right-0 w-5.5 h-5.5 bg-slate-900 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-full flex items-center justify-center cursor-pointer text-white hover:bg-slate-800 transition-colors" title="Change Avatar">
                ${window.Helpers.icon("camera", "w-3 h-3")}
                <input type="file" id="profile-avatar-input" class="hidden" onchange="UI.handleProfileAvatarChange(event)">
              </label>
            </div>
            <span class="text-[9px] text-slate-450 uppercase font-black tracking-wider">Click camera to upload picture</span>
          </div>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "profile-edit-name", label: "Full Name", value: user.name, required: true })}
            ${window.Components.textInput({ id: "profile-edit-email", label: "Email Address", value: user.email, required: true })}
            <div class="text-[10px] font-black text-slate-450 uppercase tracking-widest">Portal Access Level</div>
            <div class="text-xs font-semibold text-slate-700 dark:text-slate-350 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850/50 rounded-xl">
              ${user.role}
            </div>
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: `document.getElementById('${mountId}').innerHTML=''` })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Changes", onclick: "UI.submitMyProfileUpdate()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  handleProfileAvatarChange: function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
      const preview = document.getElementById("profile-avatar-preview");
      if (preview) {
        preview.style.backgroundImage = `url('${evt.target.result}')`;
        preview.style.backgroundSize = "cover";
        preview.style.backgroundPosition = "center";
        preview.innerHTML = "";
      }
    };
    reader.readAsDataURL(file);
    this.showToast("Local profile picture preview updated.", "info");
  },

  submitMyProfileUpdate: function() {
    const name = document.getElementById("profile-edit-name").value.trim();
    const email = document.getElementById("profile-edit-email").value.trim();

    if (!name || !email) {
      this.showToast("Name and email are required fields.", "error");
      return;
    }

    this.state.profileMockName = name;
    this.state.profileMockEmail = email;

    document.getElementById("demo-modal-mount-root").innerHTML = "";
    this.showToast("Profile settings updated successfully in EspoCRM payload.", "success");
    this.renderAppShell();
  },

  triggerAccountSettingsModal: function(user) {
    const mountId = "demo-modal-mount-root";
    let mount = document.getElementById(mountId);
    if (!mount) {
      mount = document.createElement("div");
      mount.id = mountId;
      document.body.appendChild(mount);
    }
    mount.innerHTML = `
      <div id="account-settings-modal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1500] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('${mountId}').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4 animate-scaleUp" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            ${window.Helpers.icon("settings", "w-5 h-5 text-indigo-500")} Account & Preferences
          </h3>
          <div class="flex flex-col gap-3">
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interface Language</label>
              ${window.Components.select({
                id: "settings-pref-lang",
                options: [
                  { value: "en", label: "English (UK/US)" },
                  { value: "es", label: "Español (ES)" },
                  { value: "hi", label: "हिन्दी (IN)" }
                ],
                value: "en"
              })}
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Office Time Zone</label>
              ${window.Components.select({
                id: "settings-pref-tz",
                options: [
                  { value: "ist", label: "Kolkata, Mumbai (GMT+05:30)" },
                  { value: "utc", label: "Greenwich Mean Time (GMT)" },
                  { value: "est", label: "New York, Toronto (EST)" }
                ],
                value: "ist"
              })}
            </div>
            <div class="flex flex-col gap-2 mt-1">
              <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Theme Layout</span>
              <div class="flex gap-4">
                ${window.Components.toggle({ id: "settings-pref-theme", label: "Enable Night Theme mode", checked: this.state.themeMode === "dark" })}
              </div>
            </div>
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: `document.getElementById('${mountId}').innerHTML=''` })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Settings", onclick: "UI.submitAccountSettingsUpdate()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitAccountSettingsUpdate: function() {
    const lang = document.getElementById("settings-pref-lang").value;
    const tz = document.getElementById("settings-pref-tz").value;
    const themeChecked = document.getElementById("settings-pref-theme").checked;

    this.state.userPreferences = { lang, tz };
    
    const newTheme = themeChecked ? "dark" : "light";
    this.state.themeMode = newTheme;
    window.Helpers.storage.set("learnova-theme", newTheme);
    this.applyTheme(newTheme);

    document.getElementById("demo-modal-mount-root").innerHTML = "";
    this.showToast("Account configurations persisted successfully.", "success");
    this.renderAppShell();
  },

  triggerChangePasswordModal: function() {
    const mountId = "demo-modal-mount-root";
    let mount = document.getElementById(mountId);
    if (!mount) {
      mount = document.createElement("div");
      mount.id = mountId;
      document.body.appendChild(mount);
    }
    mount.innerHTML = `
      <div id="change-pwd-modal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1500] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('${mountId}').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4 animate-scaleUp" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            ${window.Helpers.icon("lock", "w-5 h-5 text-red-500")} Change Security Password
          </h3>
          <div class="flex flex-col gap-3">
            ${window.Components.textInput({ id: "pwd-old-val", type: "password", label: "Current Password", placeholder: "••••••••", required: true })}
            ${window.Components.textInput({ id: "pwd-new-val", type: "password", label: "New Password", placeholder: "••••••••", required: true })}
            ${window.Components.textInput({ id: "pwd-confirm-val", type: "password", label: "Confirm New Password", placeholder: "••••••••", required: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: `document.getElementById('${mountId}').innerHTML=''` })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Change Password", onclick: "UI.submitChangePasswordUpdate()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitChangePasswordUpdate: function() {
    const oldVal = document.getElementById("pwd-old-val").value;
    const newVal = document.getElementById("pwd-new-val").value;
    const confirmVal = document.getElementById("pwd-confirm-val").value;

    if (!oldVal || !newVal || !confirmVal) {
      this.showToast("All password fields are required.", "error");
      return;
    }

    if (newVal.length < 6) {
      this.showToast("New password must be at least 6 characters.", "error");
      return;
    }

    if (newVal !== confirmVal) {
      this.showToast("Confirm password must match the new password.", "error");
      return;
    }

    const mountId = "demo-modal-mount-root";
    const mount = document.getElementById(mountId);
    mount.innerHTML = `
      <div id="change-pwd-success-modal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1600] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('${mountId}').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-center flex flex-col gap-4 animate-scaleUp" onclick="event.stopPropagation()">
          <div class="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
            ${window.Helpers.icon("check-circle", "w-6 h-6")}
          </div>
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100">Password Changed</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">Your portal access credentials have been securely updated in the database. No further authentication action is required.</p>
          <div class="pt-2">
            ${window.Components.button({ variant: "primary", size: "sm", label: "Dismiss", onclick: `document.getElementById('${mountId}').innerHTML=''` })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  triggerNotificationSettingsModal: function() {
    const mountId = "demo-modal-mount-root";
    let mount = document.getElementById(mountId);
    if (!mount) {
      mount = document.createElement("div");
      mount.id = mountId;
      document.body.appendChild(mount);
    }
    mount.innerHTML = `
      <div id="notify-settings-modal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1500] flex items-center justify-center p-4 animate-fadeIn" onclick="document.getElementById('${mountId}').innerHTML=''">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-w-sm w-full text-left flex flex-col gap-4 animate-scaleUp" onclick="event.stopPropagation()">
          <h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            ${window.Helpers.icon("bell", "w-5 h-5 text-amber-500")} Notification Settings
          </h3>
          <div class="flex flex-col gap-3">
            ${window.Components.toggle({ id: "notify-cfg-email", label: "Email Notifications", checked: true })}
            ${window.Components.toggle({ id: "notify-cfg-sms", label: "SMS Notifications", checked: false })}
            ${window.Components.toggle({ id: "notify-cfg-whatsapp", label: "WhatsApp Alerts Link", checked: true })}
            ${window.Components.toggle({ id: "notify-cfg-push", label: "Realtime Push Notifications", checked: true })}
          </div>
          <div class="flex gap-2 justify-end pt-2">
            ${window.Components.button({ variant: "outline", size: "sm", label: "Cancel", onclick: `document.getElementById('${mountId}').innerHTML=''` })}
            ${window.Components.button({ variant: "primary", size: "sm", label: "Save Settings", onclick: "UI.submitNotificationSettingsUpdate()" })}
          </div>
        </div>
      </div>
    `;
    window.Helpers.refreshIcons();
  },

  submitNotificationSettingsUpdate: function() {
    this.state.notificationPreferences = {
      email: document.getElementById("notify-cfg-email").checked,
      sms: document.getElementById("notify-cfg-sms").checked,
      whatsapp: document.getElementById("notify-cfg-whatsapp").checked,
      push: document.getElementById("notify-cfg-push").checked
    };

    document.getElementById("demo-modal-mount-root").innerHTML = "";
    this.showToast("Notification channels preferences updated.", "success");
  },

  logout: function() {
    console.log("[Learnova Hub] Securely logging out session.");

    localStorage.clear();
    sessionStorage.clear();

    this.state.activeLoginRole = null;
    this.state.activeView = "landing";
    this.state.roleDetailsId = null;
    this.state.userDetailsId = null;
    this.state.currentUser = null;

    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", function() {
      window.history.pushState(null, "", window.location.href);
    });

    this.showToast("Session closed successfully. Redirecting to home...", "info");
    window.location.hash = "#/";
  }
};
