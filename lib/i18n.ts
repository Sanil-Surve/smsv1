import type { Locale } from "@/lib/types"

export const copy: Record<
  Locale,
  {
    appName: string
    appSubtitle: string
    switchSociety: string
    nav: {
      overview: string
      members: string
      billing: string
      accounts: string
      governance: string
      complaints: string
    }
    navGroupMain: string
    navGroupOps: string
    dashboard: {
      title: string
      totalDues: string
      collected: string
      openComplaints: string
      bankAndFunds: string
      collectionProgress: string
      collectionStatus: string
      fundBalances: string
      recentVouchers: string
      upcomingGovernance: string
      viewAll: string
      billed: string
      collectedSeries: string
    }
    members: {
      title: string
      searchPlaceholder: string
    }
    billing: {
      title: string
      generateRun: string
      recordPayment: string
    }
    accounts: {
      title: string
      newVoucher: string
      totalDebits: string
      totalCredits: string
      balanced: string
    }
    governance: {
      title: string
      meetingsTab: string
      noticesTab: string
      postNotice: string
    }
    complaints: {
      title: string
      raiseComplaint: string
    }
    status: {
      paid: string
      due_soon: string
      overdue: string
      posted: string
      pending_approval: string
      reversed: string
      open: string
      in_progress: string
      resolved: string
      on_track: string
      breached: string
    }
  }
> = {
  en: {
    appName: "SMS",
    appSubtitle: "Society Management",
    switchSociety: "Switch Society",
    navGroupMain: "Core",
    navGroupOps: "Operations",
    nav: {
      overview: "Dashboard",
      members: "Units & Members",
      billing: "Billing",
      accounts: "Accounts",
      governance: "Meetings & Notices",
      complaints: "Complaints",
    },
    dashboard: {
      title: "Dashboard",
      totalDues: "Outstanding Dues",
      collected: "Collected",
      openComplaints: "Open Complaints",
      bankAndFunds: "Fund Balance",
      collectionProgress: "Billed vs Collected",
      collectionStatus: "Bill Status",
      fundBalances: "Fund Balances",
      recentVouchers: "Recent Vouchers",
      upcomingGovernance: "Upcoming Due Dates",
      viewAll: "View all",
      billed: "Billed",
      collectedSeries: "Collected",
    },
    members: {
      title: "Units & Members",
      searchPlaceholder: "Search flat, owner, member, or tenant…",
    },
    billing: {
      title: "Billing",
      generateRun: "New Bill",
      recordPayment: "Record Payment",
    },
    accounts: {
      title: "Accounts",
      newVoucher: "New Voucher",
      totalDebits: "Total Debits",
      totalCredits: "Total Credits",
      balanced: "Balance Check",
    },
    governance: {
      title: "Meetings & Notices",
      meetingsTab: "Meetings",
      noticesTab: "Notices",
      postNotice: "Post Notice",
    },
    complaints: {
      title: "Complaints",
      raiseComplaint: "New Ticket",
    },
    status: {
      paid: "Paid",
      due_soon: "Due Soon",
      overdue: "Overdue",
      posted: "Posted",
      pending_approval: "Pending Approval",
      reversed: "Reversed",
      open: "Open",
      in_progress: "In Progress",
      resolved: "Resolved",
      on_track: "On Track",
      breached: "SLA Breach",
    },
  },
  mr: {
    appName: "SMS",
    appSubtitle: "सोसायटी व्यवस्थापन",
    switchSociety: "सोसायटी निवडा",
    navGroupMain: "मुख्य",
    navGroupOps: "कामकाज",
    nav: {
      overview: "डॅशबोर्ड",
      members: "सदनिका व सभासद",
      billing: "बिले",
      accounts: "लेखा",
      governance: "बैठका व सूचना",
      complaints: "तक्रारी",
    },
    dashboard: {
      title: "डॅशबोर्ड",
      totalDues: "थकीत रक्कम",
      collected: "जमा रक्कम",
      openComplaints: "प्रलंबित तक्रारी",
      bankAndFunds: "निधी शिल्लक",
      collectionProgress: "देयक विरुद्ध वसुली",
      collectionStatus: "बिल स्थिती",
      fundBalances: "निधी तपशील",
      recentVouchers: "अलीकडील व्हाउचर",
      upcomingGovernance: "आगामी मुदती",
      viewAll: "सर्व पहा",
      billed: "देयक",
      collectedSeries: "जमा",
    },
    members: {
      title: "सदनिका व सभासद",
      searchPlaceholder: "सदनिका, मालक किंवा भाडेकरू शोधा…",
    },
    billing: {
      title: "बिले",
      generateRun: "नवीन बिल",
      recordPayment: "पेमेंट नोंदवा",
    },
    accounts: {
      title: "लेखा",
      newVoucher: "नवीन व्हाउचर",
      totalDebits: "एकूण नावे",
      totalCredits: "एकूण जमा",
      balanced: "समतोल",
    },
    governance: {
      title: "बैठका व सूचना",
      meetingsTab: "बैठका",
      noticesTab: "सूचना",
      postNotice: "सूचना टाका",
    },
    complaints: {
      title: "तक्रारी",
      raiseComplaint: "नवीन तक्रार",
    },
    status: {
      paid: "जमा",
      due_soon: "देय लवकरच",
      overdue: "थकीत",
      posted: "नोंदवलेले",
      pending_approval: "मंजुरी प्रतीक्षित",
      reversed: "उलट केलेले",
      open: "उघडे",
      in_progress: "काम सुरू",
      resolved: "निवारण झाले",
      on_track: "वेळेत",
      breached: "SLA भंग",
    },
  },
}
