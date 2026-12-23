"use client"

import Link from "next/link"
import { ArrowRightIcon, ReceiptIndianRupeeIcon } from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { useDemo } from "@/components/demo-provider"
import { StatusBadge } from "@/components/status-badge"
import { copy } from "@/lib/i18n"
import { formatDate, formatINR } from "@/lib/format"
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

  const kpis = [
    {
      label: t.dashboard.totalDues,
      value: formatINR(totalDues),
      hint: `${overdueCount} overdue bill${overdueCount === 1 ? "" : "s"} in register`,
    },
    {
      label: t.dashboard.collected,
      value: formatINR(totalCollected),
      hint: `${collectionPct}% of ${formatINR(totalBilled)} billed`,
    },
    {
      label: t.dashboard.bankAndFunds,
      value: formatINR(totalFunds),
      hint: `${society.bankName} (${society.bankAccountMasked})`,
    },
    {
      label: t.dashboard.openComplaints,
      value: String(openComplaints.length),
      hint:
        breachedCount > 0 ? `${breachedCount} SLA breach alert` : "All within SLA target",
    },
  ]

  return (
    <AppShell>
      {/* Page header — single horizontal row, 1 primary action */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-0.5">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t.dashboard.title}
          </h1>
          <p className="truncate text-sm text-muted-foreground">
            {society.name} · {society.city} · {society.byeLawRef}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          {pendingVouchers > 0 && (
            <Link
              href="/accounts"
              className="text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
            >
              {pendingVouchers} pending approval
            </Link>
          )}
          <Button
            size="sm"
            nativeButton={false}
            render={<Link href="/billing" />}
          >
            <ReceiptIndianRupeeIcon className="size-4" aria-hidden="true" />
            <span>{t.billing.recordPayment}</span>
          </Button>
        </div>
      </div>

      {/* Unified KPI strip — 1 surface, hairline dividers, zero nested boxes */}
      <Card className="py-0">
        <div className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 xl:grid-cols-4">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="flex flex-col gap-1.5 px-6 py-5">
              <span className="text-xs font-medium text-muted-foreground">
                {kpi.label}
              </span>
              <span className="money text-[28px] leading-9 font-bold tracking-tight text-foreground">
                {kpi.value}
              </span>
              <span className="text-xs text-muted-foreground">{kpi.hint}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Primary analytical row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="gap-1">
            <CardTitle className="text-base font-semibold">
              {t.dashboard.collectionProgress}
            </CardTitle>
            <CardDescription>
              {society.totalUnits} units · {society.chargeConfigNote}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-foreground">
                  Dec 2026 Maintenance Cycle
                </span>
                <span className="money text-base font-bold text-primary">
                  {collectionPct}%
                </span>
              </div>
              <Progress value={collectionPct} className="w-full" />
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="money">Collected {formatINR(totalCollected)}</span>
                <span className="money">Pending {formatINR(totalDues)}</span>
              </div>
            </div>

            <div className="grid gap-6 border-t border-border pt-5 sm:grid-cols-3">
              {(["paid", "due_soon", "overdue"] as const).map((status) => {
                const count = bills.filter((b) => b.status === status).length
                const amount = bills
                  .filter((b) => b.status === status)
                  .reduce(
                    (s, b) =>
                      s + (status === "paid" ? b.paidAmount : b.totalAmount - b.paidAmount),
                    0
                  )
                return (
                  <div key={status} className="flex flex-col items-start gap-2">
                    <StatusBadge status={status} />
                    <div className="money text-xl font-bold tracking-tight text-foreground">
                      {formatINR(amount)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {count} bill{count === 1 ? "" : "s"}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="gap-1">
            <CardTitle className="text-base font-semibold">
              {t.dashboard.fundBalances}
            </CardTitle>
            <CardDescription>{society.financialYear} ledger snapshot</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {funds.map((fund) => {
              const pct = totalFunds > 0 ? Math.round((fund.balance / totalFunds) * 100) : 0
              return (
                <div key={fund.code} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="truncate font-medium text-foreground">
                      {fund.name}
                    </span>
                    <span className="money shrink-0 font-semibold text-foreground">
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

      {/* Ledger & compliance row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div className="space-y-1">
              <CardTitle className="text-base font-semibold">
                {t.dashboard.recentVouchers}
              </CardTitle>
              <CardDescription>
                Double-entry postings tied to member receipts and vendor payments
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="shrink-0 text-primary"
              nativeButton={false}
              render={<Link href="/accounts" />}
            >
              <span>{t.dashboard.viewAll}</span>
              <ArrowRightIcon className="size-3.5" aria-hidden="true" />
            </Button>
          </CardHeader>
          <CardContent className="px-0 pb-1">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-5">Voucher</TableHead>
                    <TableHead>Narration</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="pr-5 text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vouchers.slice(0, 4).map((v) => {
                    const total = v.lines.reduce((s, l) => s + l.debit, 0)
                    return (
                      <TableRow key={v.voucherId}>
                        <TableCell className="whitespace-nowrap pl-5">
                          <div className="font-mono text-xs font-medium text-foreground">
                            {v.voucherNo}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {v.voucherType} · {formatDate(v.voucherDate)}
                          </div>
                        </TableCell>
                        <TableCell className="min-w-52 text-sm text-foreground">
                          {v.narration}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={v.status} />
                        </TableCell>
                        <TableCell className="money whitespace-nowrap pr-5 text-right font-semibold">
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

        <Card>
          <CardHeader className="gap-1">
            <CardTitle className="text-base font-semibold">
              {t.dashboard.upcomingGovernance}
            </CardTitle>
            <CardDescription>{t.dashboard.complianceNote}</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border pt-0">
            {compliance.map((item) => (
              <div key={item.id} className="space-y-1.5 py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-medium leading-snug text-foreground">
                    {item.title}
                  </span>
                  <StatusBadge status={item.status} />
                </div>
                <div className="text-xs text-muted-foreground">{item.sourceRef}</div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{item.ownerRole}</span>
                  <span className="font-medium text-foreground">
                    Due {formatDate(item.dueDate)}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
