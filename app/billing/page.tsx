"use client"

import * as React from "react"
import {
  FileTextIcon,
  PlusIcon,
  ReceiptIndianRupeeIcon,
} from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { useDemo } from "@/components/demo-provider"
import { StatusBadge } from "@/components/status-badge"
import { copy } from "@/lib/i18n"
import { formatDate, formatINR } from "@/lib/format"
import type { MaintenanceBill } from "@/lib/types"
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
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const PAYMENT_MODES = [
  { label: "UPI", value: "UPI" },
  { label: "NEFT / IMPS", value: "NEFT/IMPS" },
  { label: "Cheque", value: "Cheque" },
  { label: "Cash", value: "Cash" },
]

export default function BillingPage() {
  const { activeData, locale, recordPayment, createDraftBill } = useDemo()
  const t = copy[locale]
  const [statusFilter, setStatusFilter] = React.useState("all")
  const [detailBill, setDetailBill] = React.useState<MaintenanceBill | null>(null)
  const [payBill, setPayBill] = React.useState<MaintenanceBill | null>(null)
  const [payMode, setPayMode] = React.useState<"UPI" | "NEFT/IMPS" | "Cheque" | "Cash">("UPI")
  const [payAmount, setPayAmount] = React.useState("")

  const [draftOpen, setDraftOpen] = React.useState(false)
  const [draftUnitId, setDraftUnitId] = React.useState<string | null>(null)
  const [draftNote, setDraftNote] = React.useState("Special Repair Assessment")
  const [draftAmount, setDraftAmount] = React.useState("2500")

  const bills = activeData.bills.filter(
    (b) => statusFilter === "all" || b.status === statusFilter
  )

  const unitItems = activeData.units.map((u) => ({
    label: `${u.unitNo} — ${u.membership.memberName}`,
    value: u.unitId,
  }))

  const totalBilled = activeData.bills.reduce((s, b) => s + b.totalAmount, 0)
  const totalCollected = activeData.bills.reduce((s, b) => s + b.paidAmount, 0)
  const totalPending = Math.max(0, totalBilled - totalCollected)

  function openPaymentDialog(bill: MaintenanceBill) {
    setPayBill(bill)
    setPayAmount(String(bill.totalAmount - bill.paidAmount))
    setPayMode("UPI")
  }

  function submitPayment(e: React.FormEvent) {
    e.preventDefault()
    if (!payBill) return
    const parsed = Number(payAmount)
    if (!Number.isFinite(parsed) || parsed <= 0) return
    recordPayment(payBill.billId, payMode, parsed)
    setPayBill(null)
  }

  function submitDraftBill(e: React.FormEvent) {
    e.preventDefault()
    const targetUnit = draftUnitId ?? activeData.units[0]?.unitId
    const parsed = Number(draftAmount)
    if (!targetUnit || !Number.isFinite(parsed) || parsed <= 0) return
    createDraftBill(targetUnit, draftNote.trim(), parsed)
    setDraftOpen(false)
    setDraftNote("Special Repair Assessment")
    setDraftAmount("2500")
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">{t.billing.title}</h1>
          <p className="text-sm text-muted-foreground">{t.billing.subtitle}</p>
        </div>
        <Button size="sm" className="rounded-lg" onClick={() => setDraftOpen(true)}>
          <PlusIcon className="size-4" aria-hidden="true" />
          <span>{t.billing.generateRun}</span>
        </Button>
      </div>

      {/* Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardContent className="p-4">
            <div className="text-xs font-medium text-muted-foreground">Total Billed</div>
            <div className="money mt-1 text-2xl font-bold">{formatINR(totalBilled)}</div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardContent className="p-4">
            <div className="text-xs font-medium text-muted-foreground">Collected</div>
            <div className="money mt-1 text-2xl font-bold text-success">
              {formatINR(totalCollected)}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardContent className="p-4">
            <div className="text-xs font-medium text-muted-foreground">Pending Dues</div>
            <div className="money mt-1 text-2xl font-bold text-danger">
              {formatINR(totalPending)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-xl border-border bg-card shadow-xs">
        <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base font-semibold">
              Billing Register — {activeData.society.shortName}
            </CardTitle>
            <CardDescription>{activeData.society.chargeConfigNote}</CardDescription>
          </div>
          <Tabs value={statusFilter} onValueChange={setStatusFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
              <TabsTrigger value="due_soon">Due Soon</TabsTrigger>
              <TabsTrigger value="overdue">Overdue</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>

        <CardContent className="px-0 pb-2">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Bill No.</TableHead>
                  <TableHead>Unit / Member</TableHead>
                  <TableHead>Period & Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right">Balance</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bills.map((bill) => {
                  const balance = Math.max(0, bill.totalAmount - bill.paidAmount)
                  return (
                    <TableRow key={bill.billId}>
                      <TableCell className="pl-6">
                        <div className="font-mono text-xs font-semibold">{bill.billNo}</div>
                        {bill.receiptNo && (
                          <div className="font-mono text-[11px] text-success">
                            {bill.receiptNo}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{bill.unitNo}</div>
                        <div className="text-xs text-muted-foreground">{bill.memberName}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{bill.billingPeriod}</div>
                        <div className="text-xs text-muted-foreground">
                          Due {formatDate(bill.dueDate)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={bill.status} />
                      </TableCell>
                      <TableCell className="money text-right font-medium">
                        {formatINR(bill.totalAmount)}
                      </TableCell>
                      <TableCell className="money text-right font-semibold">
                        {formatINR(balance)}
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-lg"
                            onClick={() => setDetailBill(bill)}
                          >
                            <FileTextIcon className="size-3.5" aria-hidden="true" />
                            <span>View</span>
                          </Button>
                          {balance > 0 && (
                            <Button
                              size="sm"
                              className="rounded-lg"
                              onClick={() => openPaymentDialog(bill)}
                            >
                              <ReceiptIndianRupeeIcon className="size-3.5" aria-hidden="true" />
                              <span>Pay</span>
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Bill Detail Sheet */}
      <Sheet open={!!detailBill} onOpenChange={(open) => !open && setDetailBill(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {detailBill && (
            <>
              <SheetHeader className="border-b border-border pb-4">
                <div className="flex items-center justify-between gap-2 pr-8">
                  <span className="font-mono text-xs font-semibold text-muted-foreground">
                    {detailBill.billNo}
                  </span>
                  <StatusBadge status={detailBill.status} />
                </div>
                <SheetTitle className="text-xl font-bold">
                  Unit {detailBill.unitNo} · {detailBill.billingPeriod}
                </SheetTitle>
                <SheetDescription>{detailBill.memberName}</SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-4 p-6">
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    Itemised Charge Heads
                  </div>
                  <div className="rounded-lg border border-border bg-background/70">
                    {detailBill.lines.map((line, i) => (
                      <div
                        key={line.head}
                        className={`flex items-center justify-between px-3 py-2.5 text-sm ${
                          i > 0 ? "border-t border-border" : ""
                        }`}
                      >
                        <div>
                          <div className="font-medium">{line.head}</div>
                          <div className="text-xs text-muted-foreground">{line.basis}</div>
                        </div>
                        <span className="money font-medium">{formatINR(line.amount)}</span>
                      </div>
                    ))}
                    {detailBill.arrears > 0 && (
                      <div className="flex items-center justify-between border-t border-border px-3 py-2.5 text-sm text-danger">
                        <span>Previous Arrears</span>
                        <span className="money font-medium">{formatINR(detailBill.arrears)}</span>
                      </div>
                    )}
                    {detailBill.interest > 0 && (
                      <div className="flex items-center justify-between border-t border-border px-3 py-2.5 text-sm text-warning">
                        <span>Interest (Configured Rule)</span>
                        <span className="money font-medium">{formatINR(detailBill.interest)}</span>
                      </div>
                    )}
                  </div>
                </div>

                <Separator />

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Payable</span>
                    <span className="money text-lg font-bold">
                      {formatINR(detailBill.totalAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Paid Amount</span>
                    <span className="money font-semibold text-success">
                      {formatINR(detailBill.paidAmount)}
                    </span>
                  </div>
                </div>

                {detailBill.receiptNo && (
                  <div className="rounded-lg border border-success/25 bg-success-soft p-3 text-xs text-success">
                    <div className="font-semibold">Receipt Issued: {detailBill.receiptNo}</div>
                    <div>
                      Mode: {detailBill.paymentMode} · Paid on{" "}
                      {detailBill.paidAt ? formatDate(detailBill.paidAt) : "—"}
                    </div>
                  </div>
                )}

                {detailBill.totalAmount - detailBill.paidAmount > 0 && (
                  <Button
                    className="w-full rounded-lg"
                    onClick={() => {
                      const bill = detailBill
                      setDetailBill(null)
                      openPaymentDialog(bill)
                    }}
                  >
                    <ReceiptIndianRupeeIcon className="size-4" aria-hidden="true" />
                    <span>{t.billing.recordPayment}</span>
                  </Button>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Record Payment Dialog */}
      <Dialog open={!!payBill} onOpenChange={(open) => !open && setPayBill(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t.billing.recordPayment}</DialogTitle>
            <DialogDescription>
              Recording a payment updates the bill register and automatically posts a balanced
              double-entry Receipt Voucher in Accounts.
            </DialogDescription>
          </DialogHeader>
          {payBill && (
            <form onSubmit={submitPayment} className="space-y-4">
              <div className="rounded-lg border border-border bg-background p-3 text-sm">
                <div className="font-semibold">
                  {payBill.unitNo} — {payBill.memberName}
                </div>
                <div className="text-xs text-muted-foreground">
                  {payBill.billNo} · Balance{" "}
                  <span className="money font-semibold text-foreground">
                    {formatINR(payBill.totalAmount - payBill.paidAmount)}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pay-amount">Amount (₹)</Label>
                <Input
                  id="pay-amount"
                  type="number"
                  min={1}
                  max={payBill.totalAmount - payBill.paidAmount}
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="money rounded-lg"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Payment Mode</Label>
                <Select
                  items={PAYMENT_MODES}
                  value={payMode}
                  onValueChange={(val) => {
                    if (val) setPayMode(val as typeof payMode)
                  }}
                >
                  <SelectTrigger className="w-full rounded-lg">
                    <SelectValue placeholder="Select mode" />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {PAYMENT_MODES.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-lg"
                  onClick={() => setPayBill(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="rounded-lg">
                  Confirm & Post Receipt
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Draft Special Bill Dialog */}
      <Dialog open={draftOpen} onOpenChange={setDraftOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t.billing.generateRun}</DialogTitle>
            <DialogDescription>
              Create a demo special-demand bill tied to an approved society resolution.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitDraftBill} className="space-y-4">
            <div className="space-y-2">
              <Label>Unit</Label>
              <Select
                items={unitItems}
                value={draftUnitId ?? unitItems[0]?.value ?? null}
                onValueChange={(val) => setDraftUnitId(val)}
              >
                <SelectTrigger className="w-full rounded-lg">
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  {unitItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="draft-note">Charge Head Description</Label>
              <Input
                id="draft-note"
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                className="rounded-lg"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="draft-amount">Amount (₹)</Label>
              <Input
                id="draft-amount"
                type="number"
                min={100}
                value={draftAmount}
                onChange={(e) => setDraftAmount(e.target.value)}
                className="money rounded-lg"
                required
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="rounded-lg"
                onClick={() => setDraftOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="rounded-lg">
                Create Bill
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}
