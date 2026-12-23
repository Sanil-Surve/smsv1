"use client"

import Link from "next/link"
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BookOpenCheckIcon,
  Building2Icon,
  CalendarClockIcon,
  InfoIcon,
  MessageSquareWarningIcon,
  ReceiptIndianRupeeIcon,
  ShieldCheckIcon,
  WalletIcon,
} from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { useDemo } from "@/components/demo-provider"
import { StatusBadge } from "@/components/status-badge"
import { copy } from "@/lib/i18n"
import { formatDate, formatINR } from "@/lib/format"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function DashboardPage() {
  const { activeData, locale } = useDemo()
  const t = copy[locale]
  const { society, bills, vouchers, funds, complaints, compliance } = activeData

  const totalBilled = bills.reduce((sum, b) => sum + b.totalAmount, 0)
  const totalCollected = bills.reduce((sum, b) => sum + b.paidAmount, 0)
  const totalDues = Math.max(0, totalBilled - totalCollected)
  const overdueCount = bills.filter((b) => b.status === "overdue").length
  const collectionPct = totalBilled > 0 ? Math.round((totalCollected / totalBilled) * 100) : 0

  const openComplaints = complaints.filter((c) => c.status !== "resolved")
  const breachedCount = openComplaints.filter((c) => c.slaState === "breached").length
  const totalFunds = funds.reduce((sum, f) => sum + f.balance, 0)
  const pendingVouchers = vouchers.filter((v) => v.status === "pending_approval").length

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight">{t.dashboard.title}</h1>
            <Badge variant="outline" className="rounded-full text-[11px] font-medium">
              {society.byeLawRef}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {society.name} — {t.dashboard.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="rounded-lg"
            nativeButton={false}
            render={<Link href="/accounts" />}
          >
            <BookOpenCheckIcon className="size-4" aria-hidden="true" />
            <span>
              {pendingVouchers} {t.status.pending_approval}
            </span>
          </Button>
          <Button
            size="sm"
            className="rounded-lg"
            nativeButton={false}
            render={<Link href="/billing" />}
          >
            <ReceiptIndianRupeeIcon className="size-4" aria-hidden="true" />
            <span>{t.billing.recordPayment}</span>
          </Button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t.dashboard.totalDues}
            </CardTitle>
            <div className="flex size-8 items-center justify-center rounded-lg bg-danger-soft text-danger">
              <AlertTriangleIcon className="size-4" aria-hidden="true" />
            </div>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="money text-3xl font-bold tracking-tight text-foreground">
              {formatINR(totalDues)}
            </div>
            <p className="text-xs text-muted-foreground">
              {overdueCount} overdue bill{overdueCount === 1 ? "" : "s"} in register
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t.dashboard.collected}
            </CardTitle>
            <div className="flex size-8 items-center justify-center rounded-lg bg-success-soft text-success">
              <ReceiptIndianRupeeIcon className="size-4" aria-hidden="true" />
            </div>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="money text-3xl font-bold tracking-tight text-foreground">
              {formatINR(totalCollected)}
            </div>
            <p className="text-xs text-muted-foreground">
              {collectionPct}% of {formatINR(totalBilled)} billed
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t.dashboard.bankAndFunds}
            </CardTitle>
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <WalletIcon className="size-4" aria-hidden="true" />
            </div>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="money text-3xl font-bold tracking-tight text-foreground">
              {formatINR(totalFunds)}
            </div>
            <p className="text-xs text-muted-foreground">
              {society.bankName} ({society.bankAccountMasked})
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t.dashboard.openComplaints}
            </CardTitle>
            <div className="flex size-8 items-center justify-center rounded-lg bg-warning-soft text-warning">
              <MessageSquareWarningIcon className="size-4" aria-hidden="true" />
            </div>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="money text-3xl font-bold tracking-tight text-foreground">
              {openComplaints.length}
            </div>
            <p className="text-xs text-muted-foreground">
              {breachedCount > 0 ? `${breachedCount} SLA breach alert` : "All within SLA target"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Middle Row: Collection Progress + Funds */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="rounded-xl border-border bg-card shadow-xs lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base font-semibold">
                {t.dashboard.collectionProgress}
              </CardTitle>
              <CardDescription>{society.chargeConfigNote}</CardDescription>
            </div>
            <Badge
              variant="outline"
              className="shrink-0 rounded-full border-primary/25 bg-primary-soft text-primary"
            >
              <Building2Icon className="size-3" aria-hidden="true" />
              <span>{society.totalUnits} Units</span>
            </Badge>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Dec 2026 Maintenance Cycle</span>
                <span className="money font-semibold text-primary">{collectionPct}%</span>
              </div>
              <Progress value={collectionPct} className="w-full" />
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="money">Collected: {formatINR(totalCollected)}</span>
                <span className="money">Pending: {formatINR(totalDues)}</span>
              </div>
            </div>

            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              {(["paid", "due_soon", "overdue"] as const).map((status) => {
                const count = bills.filter((b) => b.status === status).length
                const amount = bills
                  .filter((b) => b.status === status)
                  .reduce((s, b) => s + (status === "paid" ? b.paidAmount : b.totalAmount - b.paidAmount), 0)
                return (
                  <div
                    key={status}
                    className="flex flex-col gap-2 rounded-lg border border-border bg-background/70 p-3"
                  >
                    <StatusBadge status={status} />
                    <div className="money text-lg font-bold">{formatINR(amount)}</div>
                    <div className="text-xs text-muted-foreground">
                      {count} sample bill{count === 1 ? "" : "s"}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              {t.dashboard.fundBalances}
            </CardTitle>
            <CardDescription>{society.financialYear} ledger snapshot</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {funds.map((fund) => {
              const pct = totalFunds > 0 ? Math.round((fund.balance / totalFunds) * 100) : 0
              return (
                <div key={fund.code} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="truncate font-medium">
                      <span className="mr-1.5 font-mono text-xs text-muted-foreground">
                        {fund.code}
                      </span>
                      {fund.name}
                    </span>
                    <span className="money shrink-0 font-semibold">
                      {formatINR(fund.balance)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Recent Vouchers + Compliance Watch */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="rounded-xl border-border bg-card shadow-xs lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-semibold">
                {t.dashboard.recentVouchers}
              </CardTitle>
              <CardDescription>
                Double-entry postings linked directly to member receipts and vendor payments
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="rounded-lg text-primary"
              nativeButton={false}
              render={<Link href="/accounts" />}
            >
              <span>{t.dashboard.viewAll}</span>
              <ArrowRightIcon className="size-3.5" aria-hidden="true" />
            </Button>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">Voucher</TableHead>
                    <TableHead>Narration</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="pr-6 text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vouchers.slice(0, 4).map((v) => {
                    const total = v.lines.reduce((s, l) => s + l.debit, 0)
                    return (
                      <TableRow key={v.voucherId}>
                        <TableCell className="pl-6">
                          <div className="font-mono text-xs font-medium">{v.voucherNo}</div>
                          <div className="text-[11px] text-muted-foreground">
                            {v.voucherType} · {formatDate(v.voucherDate)}
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs truncate text-sm">
                          {v.narration}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={v.status} />
                        </TableCell>
                        <TableCell className="money pr-6 text-right font-semibold">
                          {formatINR(total)}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border bg-card shadow-xs">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base font-semibold">
                {t.dashboard.upcomingGovernance}
              </CardTitle>
              <CalendarClockIcon className="size-4 text-primary" aria-hidden="true" />
            </div>
            <CardDescription className="flex items-start gap-1.5 text-xs">
              <InfoIcon className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{t.dashboard.complianceNote}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {compliance.map((item) => (
              <div
                key={item.id}
                className="space-y-1.5 rounded-lg border border-border bg-background/70 p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-medium leading-snug">{item.title}</span>
                  <StatusBadge status={item.status} />
                </div>
                <div className="text-xs text-muted-foreground">{item.sourceRef}</div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Owner: {item.ownerRole}</span>
                  <span className="font-medium text-foreground">
                    Due {formatDate(item.dueDate)}
                  </span>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-2 rounded-lg bg-primary-soft px-3 py-2 text-xs text-primary">
              <ShieldCheckIcon className="size-4 shrink-0" aria-hidden="true" />
              <span>
                Tenant ID: <code className="font-mono font-semibold">{society.societyId}</code>
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
