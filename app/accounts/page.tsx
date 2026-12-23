"use client"

import * as React from "react"
import {
  CheckCircle2Icon,
  PlusIcon,
  RotateCcwIcon,
  ScaleIcon,
  ShieldAlertIcon,
} from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { useDemo } from "@/components/demo-provider"
import { StatusBadge } from "@/components/status-badge"
import { copy } from "@/lib/i18n"
import { formatDate, formatINR } from "@/lib/format"
import type { Voucher } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"

const LEDGER_ACCOUNTS = [
  { label: "1020 · Bank Current A/c", value: "1020|Bank Current A/c" },
  { label: "1050 · Sinking Fund FD", value: "1050|Sinking Fund FD" },
  { label: "1100 · Member Receivables", value: "1100|Member Receivables" },
  { label: "2010 · Vendor Payable", value: "2010|Vendor Payable" },
  { label: "3010 · Sinking Fund Reserve", value: "3010|Sinking Fund Reserve" },
  { label: "5120 · Housekeeping Expenses", value: "5120|Housekeeping Expenses" },
  { label: "5210 · Lift Maintenance & AMC", value: "5210|Lift Maintenance & AMC" },
  { label: "5230 · Electrical Repairs", value: "5230|Electrical Repairs" },
]

export default function AccountsPage() {
  const {
    activeData,
    locale,
    createJournalVoucher,
    approveVoucher,
    reverseVoucher,
  } = useDemo()
  const t = copy[locale]

  const [newOpen, setNewOpen] = React.useState(false)
  const [narration, setNarration] = React.useState("")
  const [debitAcct, setDebitAcct] = React.useState<string>(LEDGER_ACCOUNTS[6].value)
  const [creditAcct, setCreditAcct] = React.useState<string>(LEDGER_ACCOUNTS[3].value)
  const [debitAmt, setDebitAmt] = React.useState("15000")
  const [creditAmt, setCreditAmt] = React.useState("15000")

  const [revTarget, setRevTarget] = React.useState<Voucher | null>(null)
  const [revReason, setRevReason] = React.useState("")

  const postedVouchers = activeData.vouchers.filter((v) => v.status !== "pending_approval")
  const totalDebits = postedVouchers.reduce(
    (sum, v) => sum + v.lines.reduce((ls, l) => ls + l.debit, 0),
    0
  )
  const totalCredits = postedVouchers.reduce(
    (sum, v) => sum + v.lines.reduce((ls, l) => ls + l.credit, 0),
    0
  )
  const difference = totalDebits - totalCredits

  const formDebit = Number(debitAmt) || 0
  const formCredit = Number(creditAmt) || 0
  const isFormBalanced = formDebit > 0 && formDebit === formCredit

  function submitJournal(e: React.FormEvent) {
    e.preventDefault()
    if (!isFormBalanced || !narration.trim()) return
    const [dCode, dName] = debitAcct.split("|")
    const [cCode, cName] = creditAcct.split("|")
    createJournalVoucher(narration.trim(), [
      { accountCode: dCode, accountName: dName, debit: formDebit, credit: 0 },
      { accountCode: cCode, accountName: cName, debit: 0, credit: formCredit },
    ])
    setNewOpen(false)
    setNarration("")
    setDebitAmt("15000")
    setCreditAmt("15000")
  }

  function submitReversal(e: React.FormEvent) {
    e.preventDefault()
    if (!revTarget || !revReason.trim()) return
    reverseVoucher(revTarget.voucherId, revReason.trim())
    setRevTarget(null)
    setRevReason("")
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">{t.accounts.title}</h1>
          <p className="text-sm text-muted-foreground">{t.accounts.subtitle}</p>
        </div>
        <Button size="sm" className="rounded-lg" onClick={() => setNewOpen(true)}>
          <PlusIcon className="size-4" aria-hidden="true" />
          <span>{t.accounts.newVoucher}</span>
        </Button>
      </div>

      {/* Double-Entry Balance Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardContent className="p-4">
            <div className="text-xs font-medium text-muted-foreground">
              {t.accounts.totalDebits}
            </div>
            <div className="money mt-1 text-2xl font-bold">{formatINR(totalDebits)}</div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardContent className="p-4">
            <div className="text-xs font-medium text-muted-foreground">
              {t.accounts.totalCredits}
            </div>
            <div className="money mt-1 text-2xl font-bold">{formatINR(totalCredits)}</div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-success/25 bg-success-soft/60 shadow-xs">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <div className="text-xs font-medium text-success">{t.accounts.balanced}</div>
              <div className="money mt-1 text-2xl font-bold text-success">
                {difference === 0 ? "₹0 Diff" : formatINR(difference)}
              </div>
            </div>
            <ScaleIcon className="size-8 text-success/70" aria-hidden="true" />
          </CardContent>
        </Card>
      </div>

      {/* Segregation of duties notice */}
      <div className="flex items-start gap-3 rounded-xl border border-warning/25 bg-warning-soft/70 px-4 py-3 text-xs text-warning">
        <ShieldAlertIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Segregation of duties & reversal-only ledger:</strong> New journal entries
          land as <em>Pending Approval</em> until approved by an authorised officer. Posted
          vouchers cannot be silently edited or deleted — corrections create an offsetting{" "}
          <em>Reversal</em> voucher preserving audit history.
        </p>
      </div>

      {/* Vouchers Register */}
      <Card className="rounded-xl border-border bg-card shadow-xs">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Voucher Register — {activeData.society.shortName} ({activeData.vouchers.length})
          </CardTitle>
          <CardDescription>
            {activeData.society.financialYear} · ACID double-entry journal lines
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeData.vouchers.map((v) => {
            const vDr = v.lines.reduce((s, l) => s + l.debit, 0)
            const vCr = v.lines.reduce((s, l) => s + l.credit, 0)
            return (
              <div
                key={v.voucherId}
                className="overflow-hidden rounded-xl border border-border bg-background/50"
              >
                <div className="flex flex-col gap-3 border-b border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold">{v.voucherNo}</span>
                      <Badge variant="outline" className="text-[11px]">
                        {v.voucherType}
                      </Badge>
                      <StatusBadge status={v.status} />
                      <span className="text-xs text-muted-foreground">
                        {formatDate(v.voucherDate)}
                      </span>
                    </div>
                    <p className="text-sm font-medium">{v.narration}</p>
                    <p className="text-[11px] text-muted-foreground">
                      Created by: {v.createdBy}
                      {v.approvedBy ? ` · Approved by: ${v.approvedBy}` : ""}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {v.status === "pending_approval" && (
                      <Button
                        size="sm"
                        className="rounded-lg"
                        onClick={() => approveVoucher(v.voucherId)}
                      >
                        <CheckCircle2Icon className="size-3.5" aria-hidden="true" />
                        <span>Approve & Post</span>
                      </Button>
                    )}
                    {v.status === "posted" && v.voucherType !== "Reversal" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-lg text-danger hover:bg-danger-soft hover:text-danger"
                        onClick={() => setRevTarget(v)}
                      >
                        <RotateCcwIcon className="size-3.5" aria-hidden="true" />
                        <span>Reverse</span>
                      </Button>
                    )}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="pl-4">Account</TableHead>
                        <TableHead>Ref</TableHead>
                        <TableHead className="text-right">Debit (₹)</TableHead>
                        <TableHead className="pr-4 text-right">Credit (₹)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {v.lines.map((line, idx) => (
                        <TableRow key={`${v.voucherId}-${idx}`}>
                          <TableCell className="pl-4 text-sm">
                            <span className="mr-2 font-mono text-xs text-muted-foreground">
                              {line.accountCode}
                            </span>
                            {line.accountName}
                          </TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            {line.reference ?? "—"}
                          </TableCell>
                          <TableCell className="money text-right font-medium">
                            {line.debit > 0 ? formatINR(line.debit) : "—"}
                          </TableCell>
                          <TableCell className="money pr-4 text-right font-medium">
                            {line.credit > 0 ? formatINR(line.credit) : "—"}
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow className="bg-muted/40 font-semibold">
                        <TableCell colSpan={2} className="pl-4 text-xs text-muted-foreground">
                          Totals (must balance)
                        </TableCell>
                        <TableCell className="money text-right text-xs">
                          {formatINR(vDr)}
                        </TableCell>
                        <TableCell className="money pr-4 text-right text-xs">
                          {formatINR(vCr)}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* New Journal Voucher Dialog */}
      <Dialog open={newOpen} onOpenChange={setNewOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{t.accounts.newVoucher}</DialogTitle>
            <DialogDescription>
              Debit and credit totals must match exactly before submitting for approval.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitJournal} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="vch-narration">Narration</Label>
              <Textarea
                id="vch-narration"
                value={narration}
                onChange={(e) => setNarration(e.target.value)}
                placeholder="e.g., Provision for December electricity charges"
                className="rounded-lg"
                required
              />
            </div>

            <div className="grid gap-3 rounded-lg border border-border bg-background/70 p-3 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Debit Account</Label>
                <Select
                  items={LEDGER_ACCOUNTS}
                  value={debitAcct}
                  onValueChange={(val) => val && setDebitAcct(val)}
                >
                  <SelectTrigger className="w-full rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {LEDGER_ACCOUNTS.map((a) => (
                      <SelectItem key={a.value} value={a.value}>
                        {a.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dr-amt">Debit (₹)</Label>
                <Input
                  id="dr-amt"
                  type="number"
                  min={1}
                  value={debitAmt}
                  onChange={(e) => setDebitAmt(e.target.value)}
                  className="money rounded-lg"
                  required
                />
              </div>
            </div>

            <div className="grid gap-3 rounded-lg border border-border bg-background/70 p-3 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Credit Account</Label>
                <Select
                  items={LEDGER_ACCOUNTS}
                  value={creditAcct}
                  onValueChange={(val) => val && setCreditAcct(val)}
                >
                  <SelectTrigger className="w-full rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {LEDGER_ACCOUNTS.map((a) => (
                      <SelectItem key={a.value} value={a.value}>
                        {a.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cr-amt">Credit (₹)</Label>
                <Input
                  id="cr-amt"
                  type="number"
                  min={1}
                  value={creditAmt}
                  onChange={(e) => setCreditAmt(e.target.value)}
                  className="money rounded-lg"
                  required
                />
              </div>
            </div>

            <div
              className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                isFormBalanced
                  ? "border-success/25 bg-success-soft text-success"
                  : "border-danger/25 bg-danger-soft text-danger"
              }`}
            >
              {isFormBalanced
                ? `Balanced: ${formatINR(formDebit)} Debit = ${formatINR(formCredit)} Credit`
                : `Out of balance by ${formatINR(Math.abs(formDebit - formCredit))}. Debits must equal Credits.`}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="rounded-lg"
                onClick={() => setNewOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="rounded-lg" disabled={!isFormBalanced}>
                Submit for Approval
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Reverse Voucher Dialog */}
      <Dialog open={!!revTarget} onOpenChange={(open) => !open && setRevTarget(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reverse Posted Voucher</DialogTitle>
            <DialogDescription>
              Posts an offsetting reversal entry for{" "}
              <span className="font-mono font-semibold">{revTarget?.voucherNo}</span> while
              retaining the original entry in the audit log.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitReversal} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="rev-reason">Reason for Reversal</Label>
              <Textarea
                id="rev-reason"
                value={revReason}
                onChange={(e) => setRevReason(e.target.value)}
                placeholder="e.g., Duplicate invoice entry posted in error"
                className="rounded-lg"
                required
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="rounded-lg"
                onClick={() => setRevTarget(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="destructive" className="rounded-lg">
                Post Reversal Entry
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}
