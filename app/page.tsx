import Link from "next/link"
import {
  ArrowRightIcon,
  BookOpenCheckIcon,
  Building2Icon,
  CalendarCheck2Icon,
  ExternalLinkIcon,
  LayoutDashboardIcon,
  MessageSquareWarningIcon,
  ReceiptIndianRupeeIcon,
  UsersIcon,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { INITIAL_DEMO_DATA } from "@/lib/demo-data"
import { formatINR, formatINRShort } from "@/lib/format"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: LayoutDashboardIcon,
    title: "Society overview",
    description:
      "See collections, fund balances, outstanding dues and upcoming deadlines at a glance.",
  },
  {
    icon: UsersIcon,
    title: "Units & members",
    description:
      "Keep property, ownership, membership and occupancy records organised.",
  },
  {
    icon: ReceiptIndianRupeeIcon,
    title: "Maintenance & billing",
    description:
      "Manage maintenance bills, track dues and record member payments.",
  },
  {
    icon: BookOpenCheckIcon,
    title: "Accounts & finance",
    description:
      "Review vouchers, track fund balances and explore double-entry accounting workflows.",
  },
  {
    icon: CalendarCheck2Icon,
    title: "Meetings & notices",
    description:
      "Organise committee meetings, resolutions, action items and announcements.",
  },
  {
    icon: MessageSquareWarningIcon,
    title: "Complaint management",
    description:
      "Assign, prioritise and track resident complaints through to resolution.",
  },
]

function Brand() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
      aria-label="SMS home"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Building2Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="grid leading-tight">
        <span className="text-xl font-bold tracking-tight">SMS</span>
        <span className="hidden text-xs text-muted-foreground sm:block">
          Society Management System
        </span>
      </span>
    </Link>
  )
}

function DashboardPreview() {
  const { society, bills, complaints, collectionHistory } =
    INITIAL_DEMO_DATA["soc-sahyadri"]
  const billed = bills.reduce((total, bill) => total + bill.totalAmount, 0)
  const collected = bills.reduce((total, bill) => total + bill.paidAmount, 0)
  const outstanding = Math.max(0, billed - collected)
  const openComplaints = complaints.filter(
    (item) => item.status !== "resolved"
  ).length
  const history = [...collectionHistory, { month: "Dec", billed, collected }]
  const chartMax =
    Math.ceil(
      Math.max(...history.flatMap((point) => [point.billed, point.collected])) /
        10000
    ) * 10000

  return (
    <div className="min-w-0 rounded-xl border bg-card shadow-xl shadow-primary/10">
      <div className="flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
            <Building2Icon className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold">{society.shortName}</p>
            <p className="text-xs leading-[18px] text-muted-foreground">
              {society.city} · {society.totalUnits} units
            </p>
          </div>
        </div>
        <span className="shrink-0 text-xs text-muted-foreground">
          Sample data
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        <div>
          <p className="font-semibold">Dashboard</p>
          <p className="text-xs leading-[18px] text-muted-foreground">
            December 2026
          </p>
        </div>

        <div className="grid grid-cols-2 overflow-hidden rounded-xl border">
          <div className="min-w-0 border-r p-3 sm:p-4">
            <p className="text-xs leading-[18px] text-muted-foreground">
              Collected
            </p>
            <p className="money mt-1 text-lg leading-7 font-bold text-success sm:text-2xl sm:leading-8">
              {formatINR(collected)}
            </p>
          </div>
          <div className="min-w-0 p-3 sm:p-4">
            <p className="text-xs leading-[18px] text-muted-foreground">
              Outstanding dues
            </p>
            <p className="money mt-1 text-lg leading-7 font-bold sm:text-2xl sm:leading-8">
              {formatINR(outstanding)}
            </p>
          </div>
        </div>

        <div className="rounded-xl border p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="font-semibold">Billed vs collected</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span
                  className="size-2.5 rounded-xs border border-primary/30 bg-primary-soft"
                  aria-hidden="true"
                />
                Billed
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  className="size-2.5 rounded-xs bg-primary"
                  aria-hidden="true"
                />
                Collected
              </span>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <div className="flex h-32 shrink-0 flex-col justify-between text-right text-xs text-muted-foreground sm:h-36">
              <span>{formatINRShort(chartMax)}</span>
              <span>{formatINRShort(chartMax / 2)}</span>
              <span>₹0</span>
            </div>
            <div className="relative grid min-w-0 flex-1 grid-cols-6 gap-1.5 sm:gap-3">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-32 border-y sm:h-36"
                aria-hidden="true"
              >
                <div className="absolute inset-x-0 top-1/2 border-t border-dashed" />
              </div>
              {history.map((point) => (
                <div key={point.month} className="relative min-w-0">
                  <div
                    className="flex h-32 items-end justify-center gap-1 sm:h-36"
                    title={`${point.month}: billed ${formatINR(point.billed)}, collected ${formatINR(point.collected)}`}
                  >
                    <div
                      className="w-2/5 max-w-4 rounded-t-sm border border-b-0 border-primary/30 bg-primary-soft"
                      style={{ height: `${(point.billed / chartMax) * 100}%` }}
                      aria-hidden="true"
                    />
                    <div
                      className="w-2/5 max-w-4 rounded-t-sm bg-primary"
                      style={{
                        height: `${(point.collected / chartMax) * 100}%`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="sr-only">
                      Billed {formatINR(point.billed)}, collected{" "}
                      {formatINR(point.collected)}
                    </span>
                  </div>
                  <p className="mt-1 text-center text-xs text-muted-foreground">
                    {point.month}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl bg-background px-3 py-3 sm:px-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <MessageSquareWarningIcon
              className="size-4 text-warning"
              aria-hidden="true"
            />
            Open complaints
          </div>
          <span className="money font-bold">{openComplaints}</span>
        </div>
      </div>
    </div>
  )
}

export default function LandingPage() {
  return (
    <div
      lang="en"
      className="flex min-h-screen flex-col bg-background text-foreground"
    >
      <header className="border-b bg-card">
        <div className="mx-auto flex min-h-[72px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          <Brand />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            <a
              href="#features"
              className="rounded-sm text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Features
            </a>
            <a
              href="#society-map"
              className="rounded-sm text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              3D map
            </a>
            <Link
              href="/dashboard"
              className="rounded-sm text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Live demo
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 px-3 font-semibold sm:h-10 sm:px-5"
              )}
            >
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className={cn(
                buttonVariants(),
                "h-11 px-3 font-semibold sm:h-10 sm:px-5"
              )}
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="border-b bg-card">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-8 sm:px-8 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-primary">
                  For co-operative housing societies
                </p>
                <h1 className="max-w-md text-[22px] leading-[30px] font-bold tracking-tight sm:text-2xl sm:leading-8">
                  Run your housing society with clarity and confidence.
                </h1>
                <p className="max-w-md text-base leading-6 text-muted-foreground sm:text-sm sm:leading-[22px]">
                  One digital workspace for managing members, maintenance bills,
                  accounts, committee meetings and resident complaints. Built
                  for the everyday needs of Indian housing societies.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/dashboard"
                    className={cn(
                      buttonVariants(),
                      "h-12 gap-2 px-5 font-semibold"
                    )}
                  >
                    Explore dashboard
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="#society-map"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "h-12 px-5 font-semibold"
                    )}
                  >
                    Explore 3D map
                  </a>
                </div>
                <p className="text-xs leading-[18px] text-muted-foreground">
                  Try the interactive demo with sample data. No account
                  required.
                </p>
              </div>
            </div>

            <div className="min-w-0 rounded-xl bg-linear-to-br from-primary-soft to-background p-3 sm:p-6 lg:p-8">
              <DashboardPreview />
            </div>
          </div>
        </section>

        <section
          id="society-map"
          aria-labelledby="society-map-heading"
          className="border-b bg-background"
        >
          <div className="mx-auto w-full max-w-7xl scroll-mt-8 px-4 py-12 sm:px-8 sm:py-16">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-xl space-y-2">
                <h2
                  id="society-map-heading"
                  className="text-lg leading-[26px] font-semibold tracking-tight sm:text-xl sm:leading-7"
                >
                  Explore your society in 3D
                </h2>
                <p className="text-base leading-6 text-muted-foreground sm:text-sm sm:leading-[22px]">
                  Discover the Grove Park sample layout. Select a tower, floor,
                  parking bay or shared space to explore its details.
                </p>
              </div>
              <a
                href="/maps/grove-park.html"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 gap-2 px-4 font-semibold"
                )}
              >
                Open map in new tab
                <ExternalLinkIcon className="size-4" aria-hidden="true" />
              </a>
            </div>
            <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
              <iframe
                src="/maps/grove-park.html"
                title="Grove Park interactive 3D society map"
                loading="lazy"
                sandbox="allow-scripts"
                width="100%"
                height={720}
                className="block h-[760px] w-full border-0 sm:h-[680px] lg:h-[720px]"
                aria-describedby="society-map-caption"
              />
            </div>
            <p
              id="society-map-caption"
              className="mt-3 text-xs leading-[18px] text-muted-foreground"
            >
              Illustrative map with sample flat and parking information, not
              live society records.
            </p>
          </div>
        </section>

        <section
          id="features"
          aria-labelledby="features-heading"
          className="mx-auto w-full max-w-7xl scroll-mt-8 px-4 py-12 sm:px-8 sm:py-16"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <h2
                id="features-heading"
                className="text-lg leading-[26px] font-semibold tracking-tight sm:text-xl sm:leading-7"
              >
                Everything your committee needs
              </h2>
              <p className="text-base leading-6 text-muted-foreground sm:text-sm sm:leading-[22px]">
                Explore the modules available in the SMS prototype.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              Open demo <ArrowRightIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="flex gap-4 rounded-xl border bg-card p-4 sm:p-6"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 space-y-2">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-base leading-6 text-muted-foreground sm:text-sm sm:leading-[22px]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t bg-card">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 sm:px-8">
          <span className="text-sm font-semibold">
            SMS · Society Management System
          </span>
          <span className="text-xs text-muted-foreground">
            Interactive product prototype
          </span>
        </div>
      </footer>
    </div>
  )
}
