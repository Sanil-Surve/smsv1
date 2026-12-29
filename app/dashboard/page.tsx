"use client"

import Link from "next/link"
import { ArrowRightIcon, ReceiptIndianRupeeIcon } from "lucide-react"

import { AppShell } from "@/components/app-shell"
import {
  BillStatusChart,
  CollectionTrendChart,
  FundBalancesChart,
} from "@/components/dashboard-charts"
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
  const {
    society,
    bills,
    collectionHistory,
    vouchers,
    funds,
    complaints,
    compliance,
  } = activeData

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
      hint: `${overdueCount} overdue`,
    },
    {
      label: t.dashboard.collected,
      value: formatINR(totalCollected),
      hint: `${collectionPct}% of ${formatINR(totalBilled)}`,
    },
    {
      label: t.dashboard.bankAndFunds,
      value: formatINR(totalFunds),
      hint: society.bankName,
    },
    {
      label: t.dashboard.openComplaints,
      value: String(openComplaints.length),
      hint: breachedCount > 0 ? `${breachedCount} SLA breach` : "Within SLA",
    },
  ]

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-0.5">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t.dashboard.title}
          </h1>
          <p className="truncate text-sm text-muted-foreground">
            {society.name} · {society.city}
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
          <Button size="sm" nativeButton={false} render={<Link href="/billing" />}>
            <ReceiptIndianRupeeIcon className="size-4" aria-hidden="true" />
            <span>{t.billing.recordPayment}</span>
          </Button>
        </div>
      </div>

      {/* Unified KPI strip */}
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

      {/* Row 2: Monthly Billed vs Collected + Bill Status Donut */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="gap-1">
            <CardTitle className="text-base font-semibold">
              {t.dashboard.collectionProgress}
            </CardTitle>
            <CardDescription>Jul – Dec 2026 · {society.totalUnits} units</CardDescription>
          </CardHeader>
          <CardContent>
            <CollectionTrendChart
              history={collectionHistory}
              currentBilled={totalBilled}
              currentCollected={totalCollected}
              billedLabel={t.dashboard.billed}
              collectedLabel={t.dashboard.collectedSeries}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="gap-1">
            <CardTitle className="text-base font-semibold">
              {t.dashboard.collectionStatus}
            </CardTitle>
            <CardDescription>
              Dec 2026 · {bills.length} bill{bills.length === 1 ? "" : "s"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BillStatusChart
              bills={bills}
              collectionPct={collectionPct}
              labels={{
                paid: t.status.paid,
                due_soon: t.status.due_soon,
                overdue: t.status.overdue,
                collectedWord: t.dashboard.collectedSeries.toLowerCase(),
              }}
            />
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Fund Balances Horizontal Bar + Upcoming Due Dates */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="gap-1">
            <CardTitle className="text-base font-semibold">
              {t.dashboard.fundBalances}
            </CardTitle>
            <CardDescription>
              {society.financialYear} · Total {formatINR(totalFunds)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FundBalancesChart funds={funds} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              {t.dashboard.upcomingGovernance}
            </CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border pt-0">
            {compliance.map((item) => (
              <div key={item.id} className="space-y-1.5 py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm leading-snug font-medium text-foreground">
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

      {/* Row 4: Full-width Recent Vouchers */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-3">
          <CardTitle className="text-base font-semibold">
            {t.dashboard.recentVouchers}
          </CardTitle>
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
                      <TableCell className="pl-5 whitespace-nowrap">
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
                      <TableCell className="money pr-5 text-right font-semibold whitespace-nowrap">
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
    </AppShell>
  )
}
