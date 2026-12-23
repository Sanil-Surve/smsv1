"use client"

import * as React from "react"
import { INITIAL_DEMO_DATA } from "@/lib/demo-data"
import { toast } from "@/components/ui/toast"
import type {
  ComplaintPriority,
  ComplaintRecord,
  ComplaintStatus,
  DemoRole,
  Locale,
  MaintenanceBill,
  NoticeRecord,
  SocietyDemoDataset,
  Voucher,
  VoucherLine,
} from "@/lib/types"

interface DemoContextValue {
  datasets: Record<string, SocietyDemoDataset>
  activeSocietyId: string
  activeData: SocietyDemoDataset
  locale: Locale
  role: DemoRole
  setActiveSocietyId: (id: string) => void
  setLocale: (locale: Locale) => void
  setRole: (role: DemoRole) => void
  recordPayment: (
    billId: string,
    mode: "UPI" | "NEFT/IMPS" | "Cheque" | "Cash",
    amount: number
  ) => void
  createDraftBill: (unitId: string, note: string, amount: number) => void
  createJournalVoucher: (narration: string, lines: VoucherLine[]) => void
  approveVoucher: (voucherId: string) => void
  reverseVoucher: (voucherId: string, reason: string) => void
  postNotice: (input: {
    title: string
    category: NoticeRecord["category"]
    audience: NoticeRecord["audience"]
    body: string
  }) => void
  toggleActionItem: (meetingId: string, actionId: string) => void
  createComplaint: (input: {
    title: string
    category: ComplaintRecord["category"]
    location: string
    priority: ComplaintPriority
    description: string
  }) => void
  updateComplaintStatus: (
    complaintId: string,
    status: ComplaintStatus,
    note?: string
  ) => void
  resetDemo: () => void
}

const DemoContext = React.createContext<DemoContextValue | null>(null)

function cloneInitial() {
  return JSON.parse(JSON.stringify(INITIAL_DEMO_DATA)) as Record<
    string,
    SocietyDemoDataset
  >
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [datasets, setDatasets] = React.useState<Record<string, SocietyDemoDataset>>(
    cloneInitial
  )
  const [activeSocietyId, setActiveSocietyId] = React.useState("soc-sahyadri")
  const [locale, setLocaleState] = React.useState<Locale>("en")
  const [role, setRole] = React.useState<DemoRole>("secretary")

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next)
    if (typeof document !== "undefined") {
      document.documentElement.lang = next
    }
  }, [])

  const mutateActive = React.useCallback(
    (updater: (current: SocietyDemoDataset) => SocietyDemoDataset) => {
      setDatasets((prev) => {
        const current = prev[activeSocietyId]
        if (!current) return prev
        return {
          ...prev,
          [activeSocietyId]: updater(current),
        }
      })
    },
    [activeSocietyId]
  )

  const recordPayment = React.useCallback(
    (billId: string, mode: "UPI" | "NEFT/IMPS" | "Cheque" | "Cash", amount: number) => {
      mutateActive((current) => {
        const bill = current.bills.find((b) => b.billId === billId)
        if (!bill) return current

        const paidTotal = Math.min(bill.totalAmount, bill.paidAmount + amount)
        const isPaid = paidTotal >= bill.totalAmount
        const receiptSeq = current.vouchers.length + 419
        const receiptNo = `${current.society.shortName === "Sahyadri CHS" ? "RCPT" : "KH-RCPT"}-2026-${receiptSeq}`
        const voucherNo = `${current.society.shortName === "Sahyadri CHS" ? "VCH" : "KH-VCH"}-2026-0${current.vouchers.length + 146}`
        const today = "2026-12-23"

        const updatedBills: MaintenanceBill[] = current.bills.map((b) =>
          b.billId === billId
            ? {
                ...b,
                paidAmount: paidTotal,
                status: isPaid ? "paid" : b.status,
                receiptNo,
                paymentMode: mode,
                paidAt: today,
              }
            : b
        )

        const newVoucher: Voucher = {
          voucherId: `v-${Date.now()}`,
          societyId: current.society.societyId,
          voucherNo,
          voucherDate: today,
          voucherType: "Receipt",
          narration: `Maintenance receipt ${bill.unitNo} (${receiptNo}) via ${mode}`,
          status: "posted",
          createdBy: `Demo User (${role})`,
          approvedBy: "Auto-posted (Verified Receipt)",
          lines: [
            {
              accountCode: "1020",
              accountName: current.society.bankName.split("·")[0].trim() + " A/c",
              debit: amount,
              credit: 0,
              reference: bill.unitNo,
            },
            {
              accountCode: "1100",
              accountName: "Member Receivables",
              debit: 0,
              credit: amount,
              reference: bill.billNo,
            },
          ],
        }

        return {
          ...current,
          bills: updatedBills,
          vouchers: [newVoucher, ...current.vouchers],
        }
      })

      toast.add({
        title: "Payment recorded & voucher posted",
        description: `Double-entry receipt voucher created automatically (${mode}).`,
        type: "success",
      })
    },
    [mutateActive, role]
  )

  const createDraftBill = React.useCallback(
    (unitId: string, note: string, amount: number) => {
      mutateActive((current) => {
        const unit = current.units.find((u) => u.unitId === unitId)
        if (!unit) return current
        const nextNum = String(current.bills.length + 1).padStart(3, "0")
        const billNo = `${current.society.shortName === "Sahyadri CHS" ? "SAH" : "KH"}-2612-${nextNum}`
        const newBill: MaintenanceBill = {
          billId: `bill-${Date.now()}`,
          societyId: current.society.societyId,
          billNo,
          unitId: unit.unitId,
          unitNo: unit.unitNo,
          memberName: unit.membership.memberName,
          billingPeriod: "Special Demand",
          billDate: "2026-12-23",
          dueDate: "2027-01-07",
          lines: [
            {
              head: note || "Special Approved Charge",
              basis: "Committee resolution",
              amount,
            },
          ],
          arrears: 0,
          interest: 0,
          totalAmount: amount,
          paidAmount: 0,
          status: "due_soon",
        }
        return {
          ...current,
          bills: [newBill, ...current.bills],
        }
      })

      toast.add({
        title: "Draft bill generated",
        description: "Added to the billing register with audit metadata.",
        type: "success",
      })
    },
    [mutateActive]
  )

  const createJournalVoucher = React.useCallback(
    (narration: string, lines: VoucherLine[]) => {
      mutateActive((current) => {
        const voucherNo = `${current.society.shortName === "Sahyadri CHS" ? "VCH" : "KH-VCH"}-2026-0${current.vouchers.length + 146}`
        const newVoucher: Voucher = {
          voucherId: `v-${Date.now()}`,
          societyId: current.society.societyId,
          voucherNo,
          voucherDate: "2026-12-23",
          voucherType: "Journal",
          narration,
          status: "pending_approval",
          createdBy: `Demo User (${role})`,
          lines,
        }
        return {
          ...current,
          vouchers: [newVoucher, ...current.vouchers],
        }
      })
      toast.add({
        title: "Journal voucher submitted",
        description: "Saved as Pending Approval (segregation of duties enforced).",
        type: "info",
      })
    },
    [mutateActive, role]
  )

  const approveVoucher = React.useCallback(
    (voucherId: string) => {
      mutateActive((current) => ({
        ...current,
        vouchers: current.vouchers.map((v) =>
          v.voucherId === voucherId
            ? {
                ...v,
                status: "posted",
                approvedBy:
                  role === "treasurer"
                    ? "Treasurer (Approved)"
                    : "Approving Committee Officer",
              }
            : v
        ),
      }))
      toast.add({
        title: "Voucher approved & posted",
        description: "Posted to general ledger. Future edits require reversal.",
        type: "success",
      })
    },
    [mutateActive, role]
  )

  const reverseVoucher = React.useCallback(
    (voucherId: string, reason: string) => {
      mutateActive((current) => {
        const target = current.vouchers.find((v) => v.voucherId === voucherId)
        if (!target || target.status !== "posted") return current

        const revNo = `${target.voucherNo}-REV`
        const reversalVoucher: Voucher = {
          voucherId: `v-rev-${Date.now()}`,
          societyId: current.society.societyId,
          voucherNo: revNo,
          voucherDate: "2026-12-23",
          voucherType: "Reversal",
          narration: `Reversal of ${target.voucherNo}: ${reason}`,
          status: "posted",
          createdBy: `Demo User (${role})`,
          approvedBy: "Authorised Reversal",
          reversedVoucherNo: target.voucherNo,
          lines: target.lines.map((line) => ({
            ...line,
            debit: line.credit,
            credit: line.debit,
          })),
        }

        return {
          ...current,
          vouchers: [
            reversalVoucher,
            ...current.vouchers.map((v) =>
              v.voucherId === voucherId ? { ...v, status: "reversed" as const } : v
            ),
          ],
        }
      })
      toast.add({
        title: "Reversal entry posted",
        description: "Original voucher preserved for audit trail; offsetting entry added.",
        type: "warning",
      })
    },
    [mutateActive, role]
  )

  const postNotice = React.useCallback(
    (input: {
      title: string
      category: NoticeRecord["category"]
      audience: NoticeRecord["audience"]
      body: string
    }) => {
      mutateActive((current) => {
        const newNotice: NoticeRecord = {
          noticeId: `not-${Date.now()}`,
          societyId: current.society.societyId,
          title: input.title,
          category: input.category,
          audience: input.audience,
          publishedAt: "2026-12-23",
          body: input.body,
          acknowledgedCount: 1,
          totalAudience: current.society.totalUnits,
        }
        return {
          ...current,
          notices: [newNotice, ...current.notices],
        }
      })
      toast.add({
        title: "Notice published",
        description: "Circular added to resident archive with dispatch timestamp.",
        type: "success",
      })
    },
    [mutateActive]
  )

  const toggleActionItem = React.useCallback(
    (meetingId: string, actionId: string) => {
      mutateActive((current) => ({
        ...current,
        meetings: current.meetings.map((m) =>
          m.meetingId !== meetingId
            ? m
            : {
                ...m,
                actionItems: m.actionItems.map((a) =>
                  a.id === actionId
                    ? {
                        ...a,
                        status: a.status === "completed" ? "open" : "completed",
                      }
                    : a
                ),
              }
        ),
      }))
    },
    [mutateActive]
  )

  const createComplaint = React.useCallback(
    (input: {
      title: string
      category: ComplaintRecord["category"]
      location: string
      priority: ComplaintPriority
      description: string
    }) => {
      mutateActive((current) => {
        const nextTicket = `${current.society.shortName === "Sahyadri CHS" ? "TKT" : "KH-TKT"}-2026-${187 + current.complaints.length}`
        const newTicket: ComplaintRecord = {
          complaintId: `cmp-${Date.now()}`,
          societyId: current.society.societyId,
          ticketNo: nextTicket,
          title: input.title,
          category: input.category,
          location: input.location,
          raisedBy: `Demo User (${role})`,
          assignedTo: "Society Manager",
          priority: input.priority,
          slaState: "on_track",
          status: "open",
          createdAt: "2026-12-23",
          description: input.description,
        }
        return {
          ...current,
          complaints: [newTicket, ...current.complaints],
        }
      })
      toast.add({
        title: "Complaint ticket raised",
        description: "SLA timer started and assigned to Society Manager.",
        type: "success",
      })
    },
    [mutateActive, role]
  )

  const updateComplaintStatus = React.useCallback(
    (complaintId: string, status: ComplaintStatus, note?: string) => {
      mutateActive((current) => ({
        ...current,
        complaints: current.complaints.map((c) =>
          c.complaintId === complaintId
            ? {
                ...c,
                status,
                slaState: status === "resolved" ? "resolved" : c.slaState,
                resolutionNote: note ?? c.resolutionNote,
              }
            : c
        ),
      }))
      toast.add({
        title: `Ticket marked ${status.replace("_", " ")}`,
        description: "Resident status feed updated.",
        type: "success",
      })
    },
    [mutateActive]
  )

  const resetDemo = React.useCallback(() => {
    setDatasets(cloneInitial())
    toast.add({
      title: "Demo data reset",
      description: "Restored clean sample records for both societies.",
      type: "info",
    })
  }, [])

  const activeData = datasets[activeSocietyId] ?? datasets["soc-sahyadri"]

  return (
    <DemoContext.Provider
      value={{
        datasets,
        activeSocietyId,
        activeData,
        locale,
        role,
        setActiveSocietyId,
        setLocale,
        setRole,
        recordPayment,
        createDraftBill,
        createJournalVoucher,
        approveVoucher,
        reverseVoucher,
        postNotice,
        toggleActionItem,
        createComplaint,
        updateComplaintStatus,
        resetDemo,
      }}
    >
      {children}
    </DemoContext.Provider>
  )
}

export function useDemo() {
  const ctx = React.useContext(DemoContext)
  if (!ctx) {
    throw new Error("useDemo must be used within DemoProvider")
  }
  return ctx
}
