import type { Locale } from "@/lib/types"

export const copy: Record<
  Locale,
  {
    appName: string
    appSubtitle: string
    demoBanner: string
    resetDemo: string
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
      subtitle: string
      totalDues: string
      collected: string
      openComplaints: string
      bankAndFunds: string
      collectionProgress: string
      fundBalances: string
      recentVouchers: string
      upcomingGovernance: string
      complianceNote: string
      viewAll: string
    }
    members: {
      title: string
      subtitle: string
      separationNote: string
      searchPlaceholder: string
    }
    billing: {
      title: string
      subtitle: string
      generateRun: string
      recordPayment: string
    }
    accounts: {
      title: string
      subtitle: string
      newVoucher: string
      totalDebits: string
      totalCredits: string
      balanced: string
    }
    governance: {
      title: string
      subtitle: string
      meetingsTab: string
      noticesTab: string
      postNotice: string
    }
    complaints: {
      title: string
      subtitle: string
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
    appSubtitle: "Society Management System",
    demoBanner: "Demo Mode · Sample Data",
    resetDemo: "Reset Demo",
    switchSociety: "Active Society",
    navGroupMain: "Core Modules",
    navGroupOps: "Operations",
    nav: {
      overview: "Dashboard",
      members: "Units & Members",
      billing: "Maintenance Billing",
      accounts: "Accounts & Vouchers",
      governance: "Meetings & Notices",
      complaints: "Complaints",
    },
    dashboard: {
      title: "Society Dashboard",
      subtitle: "Live snapshot across billing, accounts, governance, and resident helpdesk",
      totalDues: "Outstanding Dues",
      collected: "Collected (Dec 2026)",
      openComplaints: "Open Complaints",
      bankAndFunds: "Total Fund Balance",
      collectionProgress: "Monthly Collection Progress",
      fundBalances: "Statutory & Operating Funds",
      recentVouchers: "Recent Ledger Vouchers",
      upcomingGovernance: "Compliance & Governance Watch",
      complianceNote: "Tracking aid only — not legal certification. Validate against registered bye-laws.",
      viewAll: "View all",
    },
    members: {
      title: "Units, Ownership & Membership",
      subtitle: "Separate entities for property ownership, co-op membership, and physical occupancy",
      separationNote:
        "App registration never implies legal membership. Ownership, membership, and occupancy are tracked independently with effective dates.",
      searchPlaceholder: "Search flat, owner, member, or tenant…",
    },
    billing: {
      title: "Maintenance Billing & Receipts",
      subtitle: "Configurable charge heads, bill runs, collections, and automated receipt vouchers",
      generateRun: "Generate Draft Bill",
      recordPayment: "Record Payment",
    },
    accounts: {
      title: "Double-Entry Accounts & Vouchers",
      subtitle: "Balanced journals (Debits = Credits), approval workflow, and reversal-only corrections",
      newVoucher: "New Journal Voucher",
      totalDebits: "Total Debits",
      totalCredits: "Total Credits",
      balanced: "Balanced Ledger",
    },
    governance: {
      title: "Meetings, Resolutions & Notices",
      subtitle: "Committee records, quorum tracking, Action Taken Reports, and member circulars",
      meetingsTab: "Meetings & ATR",
      noticesTab: "Notices & Circulars",
      postNotice: "Post Notice",
    },
    complaints: {
      title: "Complaints & Helpdesk",
      subtitle: "Ticket assignment, SLA tracking, escalation watch, and resident resolution notes",
      raiseComplaint: "Raise Ticket",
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
    appSubtitle: "सोसायटी व्यवस्थापन प्रणाली",
    demoBanner: "डेमो मोड · नमुना डेटा",
    resetDemo: "डेमो रीसेट करा",
    switchSociety: "सक्रिय सोसायटी",
    navGroupMain: "मुख्य विभाग",
    navGroupOps: "कामकाज",
    nav: {
      overview: "डॅशबोर्ड",
      members: "सदनिका व सभासद",
      billing: "देखभाल बिले",
      accounts: "लेखा व व्हाउचर",
      governance: "बैठका व सूचना",
      complaints: "तक्रारी",
    },
    dashboard: {
      title: "सोसायटी डॅशबोर्ड",
      subtitle: "बिले, लेखा, बैठका आणि तक्रारींचा एकत्रित आढावा",
      totalDues: "थकीत रक्कम",
      collected: "जमा (डिसेंबर २०२६)",
      openComplaints: "प्रलंबित तक्रारी",
      bankAndFunds: "एकूण निधी शिल्लक",
      collectionProgress: "मासिक वसुली प्रगती",
      fundBalances: "निधी शिल्लक तपशील",
      recentVouchers: "अलीकडील लेखा व्हाउचर",
      upcomingGovernance: "अनुपालन व बैठका स्मरणपत्रे",
      complianceNote: "हे केवळ नोंद ठेवण्याचे साधन आहे — कायदेशीर प्रमाणपत्र नाही. नोंदणीकृत उपविधींनुसार तपासा.",
      viewAll: "सर्व पहा",
    },
    members: {
      title: "सदनिका, मालकी व सभासदत्व",
      subtitle: "मालकी, सहकारी सभासदत्व आणि प्रत्यक्ष वास्तव्य यांच्या स्वतंत्र नोंदी",
      separationNote:
        "अॅप नोंदणी म्हणजे कायदेशीर सभासदत्व नव्हे. मालकी, सभासदत्व आणि भाडेकरू नोंदी स्वतंत्र ठेवल्या आहेत.",
      searchPlaceholder: "सदनिका, मालक, सभासद किंवा भाडेकरू शोधा…",
    },
    billing: {
      title: "देखभाल बिले व पावत्या",
      subtitle: "सोसायटीच्या उपविधीनुसार शुल्क रचना, बिलिंग आणि स्वयंचलित पावती व्हाउचर",
      generateRun: "नवीन बिल तयार करा",
      recordPayment: "पेमेंट नोंदवा",
    },
    accounts: {
      title: "दुहेरी नोंद लेखा व व्हाउचर",
      subtitle: "समतोल व्हाउचर (नावे = जमा), मंजुरी प्रक्रिया आणि केवळ उलट नोंदीद्वारे दुरुस्ती",
      newVoucher: "नवीन जर्नल व्हाउचर",
      totalDebits: "एकूण नावे (Debit)",
      totalCredits: "एकूण जमा (Credit)",
      balanced: "समतोल खातेवही",
    },
    governance: {
      title: "बैठका, ठराव व सूचना",
      subtitle: "समिती बैठका, गणपूर्ती तपासणी, कार्यवाही अहवाल आणि परिपत्रके",
      meetingsTab: "बैठका व कार्यवाही",
      noticesTab: "सूचना व परिपत्रके",
      postNotice: "सूचना प्रकाशित करा",
    },
    complaints: {
      title: "तक्रारी व मदत कक्ष",
      subtitle: "तक्रार वाटप, कालमर्यादा (SLA) ट्रॅकिंग आणि निवारण नोंदी",
      raiseComplaint: "तक्रार नोंदवा",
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
