"use client"

import * as React from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Label,
  LabelList,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"

import { formatINR, formatINRShort } from "@/lib/format"
import type {
  FundBalance,
  MaintenanceBill,
  MonthlyCollectionPoint,
} from "@/lib/types"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export function CollectionTrendChart({
  history,
  currentBilled,
  currentCollected,
  billedLabel,
  collectedLabel,
}: {
  history: MonthlyCollectionPoint[]
  currentBilled: number
  currentCollected: number
  billedLabel: string
  collectedLabel: string
}) {
  const data = React.useMemo(
    () => [
      ...history,
      {
        month: "Dec",
        billed: currentBilled,
        collected: currentCollected,
      },
    ],
    [history, currentBilled, currentCollected]
  )

  const config = React.useMemo(
    () =>
      ({
        billed: {
          label: billedLabel,
          theme: { light: "#cbd5e1", dark: "#374759" },
        },
        collected: {
          label: collectedLabel,
          theme: { light: "#155eab", dark: "#6cb2f0" },
        },
      }) satisfies ChartConfig,
    [billedLabel, collectedLabel]
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-[2px] bg-[#cbd5e1] dark:bg-[#374759]"
            aria-hidden="true"
          />
          <span>{billedLabel}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-[2px] bg-primary" aria-hidden="true" />
          <span>{collectedLabel}</span>
        </span>
      </div>

      <ChartContainer config={config} className="aspect-auto h-[250px] w-full">
        <BarChart
          data={data}
          margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          barGap={4}
        >
          <CartesianGrid vertical={false} className="stroke-border" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={54}
            domain={[
              0,
              (dataMax: number) =>
                Math.max(10000, Math.ceil((dataMax * 1.12) / 5000) * 5000),
            ]}
            tickFormatter={(v) => formatINRShort(Number(v))}
          />
          <ChartTooltip
            cursor={{ fill: "var(--muted)", opacity: 0.45 }}
            content={
              <ChartTooltipContent
                indicator="dot"
                formatter={(value, name) => (
                  <div className="flex w-full items-center justify-between gap-6">
                    <span className="text-muted-foreground">
                      {name === "billed" ? billedLabel : collectedLabel}
                    </span>
                    <span className="money font-semibold text-foreground">
                      {formatINR(Number(value))}
                    </span>
                  </div>
                )}
              />
            }
          />
          <Bar
            dataKey="billed"
            fill="var(--color-billed)"
            radius={[4, 4, 0, 0]}
            maxBarSize={24}
            isAnimationActive={false}
          />
          <Bar
            dataKey="collected"
            fill="var(--color-collected)"
            radius={[4, 4, 0, 0]}
            maxBarSize={24}
            isAnimationActive={false}
          />
        </BarChart>
      </ChartContainer>
    </div>
  )
}

export function BillStatusChart({
  bills,
  labels,
  collectionPct,
}: {
  bills: MaintenanceBill[]
  labels: { paid: string; due_soon: string; overdue: string; collectedWord: string }
  collectionPct: number
}) {
  const rows = React.useMemo(() => {
    const paidBills = bills.filter((b) => b.status === "paid")
    const dueBills = bills.filter((b) => b.status === "due_soon")
    const overdueBills = bills.filter((b) => b.status === "overdue")

    return [
      {
        key: "paid",
        label: labels.paid,
        amount: bills.reduce((s, b) => s + b.paidAmount, 0),
        count: paidBills.length,
        fill: "var(--color-paid)",
        swatchClass: "bg-success",
      },
      {
        key: "due_soon",
        label: labels.due_soon,
        amount: dueBills.reduce((s, b) => s + (b.totalAmount - b.paidAmount), 0),
        count: dueBills.length,
        fill: "var(--color-due_soon)",
        swatchClass: "bg-warning",
      },
      {
        key: "overdue",
        label: labels.overdue,
        amount: overdueBills.reduce((s, b) => s + (b.totalAmount - b.paidAmount), 0),
        count: overdueBills.length,
        fill: "var(--color-overdue)",
        swatchClass: "bg-danger",
      },
    ]
  }, [bills, labels.paid, labels.due_soon, labels.overdue])

  const pieData = rows.filter((r) => r.amount > 0)

  const config = React.useMemo(
    () =>
      ({
        paid: {
          label: labels.paid,
          theme: { light: "#1b7f4b", dark: "#5ccb8f" },
        },
        due_soon: {
          label: labels.due_soon,
          theme: { light: "#8f5b00", dark: "#f0b44c" },
        },
        overdue: {
          label: labels.overdue,
          theme: { light: "#b42318", dark: "#ff8a80" },
        },
      }) satisfies ChartConfig,
    [labels.paid, labels.due_soon, labels.overdue]
  )

  return (
    <div className="flex flex-col gap-4">
      <ChartContainer config={config} className="mx-auto aspect-square h-[184px] w-[184px]">
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                hideLabel
                formatter={(value, _name, item) => (
                  <div className="flex w-full items-center justify-between gap-6">
                    <span className="text-muted-foreground">
                      {String(item.payload?.label ?? "")}
                    </span>
                    <span className="money font-semibold text-foreground">
                      {formatINR(Number(value))}
                    </span>
                  </div>
                )}
              />
            }
          />
          <Pie
            data={pieData}
            dataKey="amount"
            nameKey="label"
            innerRadius={58}
            outerRadius={82}
            paddingAngle={pieData.length > 1 ? 2 : 0}
            strokeWidth={0}
            isAnimationActive={false}
          >
            <Label
              content={({ viewBox }) => {
                if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) {
                  return null
                }
                return (
                  <text
                    x={viewBox.cx}
                    y={viewBox.cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy ?? 0) - 6}
                      className="fill-foreground text-2xl font-bold"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {collectionPct}%
                    </tspan>
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy ?? 0) + 15}
                      className="fill-muted-foreground text-[11px]"
                    >
                      {labels.collectedWord}
                    </tspan>
                  </text>
                )
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>

      <div className="divide-y divide-border">
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex items-center justify-between gap-3 py-2 text-sm first:pt-0 last:pb-0"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className={`size-2.5 shrink-0 rounded-[2px] ${row.swatchClass}`}
                aria-hidden="true"
              />
              <span className="truncate font-medium text-foreground">{row.label}</span>
              <span className="text-xs text-muted-foreground">({row.count})</span>
            </div>
            <span className="money shrink-0 font-semibold text-foreground">
              {formatINR(row.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function FundBalancesChart({ funds }: { funds: FundBalance[] }) {
  const data = React.useMemo(
    () =>
      [...funds]
        .sort((a, b) => b.balance - a.balance)
        .map((f) => ({
          ...f,
          shortLabel: f.name.replace(" Fund", ""),
        })),
    [funds]
  )

  const chartHeight = Math.max(180, data.length * 48 + 32)

  const config = React.useMemo(
    () =>
      ({
        balance: {
          label: "Balance",
          theme: { light: "#155eab", dark: "#6cb2f0" },
        },
      }) satisfies ChartConfig,
    []
  )

  return (
    <ChartContainer
      config={config}
      className="aspect-auto w-full"
      style={{ height: `${chartHeight}px` }}
    >
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 86, left: 0, bottom: 4 }}
      >
        <CartesianGrid horizontal={false} className="stroke-border" />
        <XAxis
          type="number"
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => formatINRShort(Number(v))}
        />
        <YAxis
          type="category"
          dataKey="shortLabel"
          tickLine={false}
          axisLine={false}
          width={126}
        />
        <ChartTooltip
          cursor={{ fill: "var(--muted)", opacity: 0.45 }}
          content={
            <ChartTooltipContent
              hideIndicator
              formatter={(value, _name, item) => (
                <div className="flex w-full items-center justify-between gap-6">
                  <span className="text-muted-foreground">
                    {String(item.payload?.name ?? "")}
                  </span>
                  <span className="money font-semibold text-foreground">
                    {formatINR(Number(value))}
                  </span>
                </div>
              )}
            />
          }
        />
        <Bar
          dataKey="balance"
          fill="var(--color-balance)"
          radius={[0, 4, 4, 0]}
          barSize={24}
          isAnimationActive={false}
        >
          <LabelList
            dataKey="balance"
            position="right"
            offset={8}
            formatter={(v) => formatINR(Number(v))}
            className="money fill-foreground text-xs font-medium"
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
