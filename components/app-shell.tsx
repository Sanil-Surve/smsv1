"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import {
  BookOpenCheckIcon,
  Building2Icon,
  CalendarCheck2Icon,
  CheckIcon,
  ChevronsUpDownIcon,
  FlaskConicalIcon,
  LanguagesIcon,
  LayoutDashboardIcon,
  MessageSquareWarningIcon,
  MoonIcon,
  ReceiptIndianRupeeIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  SunIcon,
  UsersIcon,
} from "lucide-react"

import { useDemo } from "@/components/demo-provider"
import { copy } from "@/lib/i18n"
import type { DemoRole } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const ROLE_LABELS: Record<DemoRole, string> = {
  secretary: "Secretary",
  treasurer: "Treasurer",
  committee: "Committee Member",
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const {
    datasets,
    activeSocietyId,
    activeData,
    locale,
    role,
    setActiveSocietyId,
    setLocale,
    setRole,
    resetDemo,
  } = useDemo()

  const t = copy[locale]
  const societies = Object.values(datasets).map((d) => d.society)

  const mainNav = [
    { href: "/", label: t.nav.overview, icon: LayoutDashboardIcon },
    { href: "/members", label: t.nav.members, icon: UsersIcon },
    { href: "/billing", label: t.nav.billing, icon: ReceiptIndianRupeeIcon },
    { href: "/accounts", label: t.nav.accounts, icon: BookOpenCheckIcon },
  ]

  const opsNav = [
    { href: "/governance", label: t.nav.governance, icon: CalendarCheck2Icon },
    { href: "/complaints", label: t.nav.complaints, icon: MessageSquareWarningIcon },
  ]

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="border-r border-sidebar-border">
        <SidebarHeader className="gap-3 p-3">
          <div className="flex items-center gap-2.5 px-1">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <Building2Icon className="size-4" aria-hidden="true" />
            </div>
            <div className="grid min-w-0 flex-1 leading-tight group-data-[collapsible=icon]:hidden">
              <span className="truncate text-sm font-bold tracking-tight">
                {t.appName}
              </span>
              <span className="truncate text-[11px] text-muted-foreground">
                {t.appSubtitle}
              </span>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <SidebarMenuButton
                  size="lg"
                  className="border border-border bg-background/80 hover:bg-accent"
                  tooltip={activeData.society.shortName}
                />
              }
            >
              <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
                <ShieldCheckIcon className="size-3.5" aria-hidden="true" />
              </div>
              <div className="grid min-w-0 flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate text-xs font-semibold">
                  {activeData.society.shortName}
                </span>
                <span className="truncate text-[11px] text-muted-foreground">
                  {activeData.society.city} · {activeData.society.totalUnits} units
                </span>
              </div>
              <ChevronsUpDownIcon
                className="ml-auto size-3.5 text-muted-foreground group-data-[collapsible=icon]:hidden"
                aria-hidden="true"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64" align="start">
              <DropdownMenuGroup>
                <DropdownMenuLabel>{t.switchSociety} (Tenant Isolation)</DropdownMenuLabel>
                {societies.map((soc) => {
                  const selected = soc.societyId === activeSocietyId
                  return (
                    <DropdownMenuItem
                      key={soc.societyId}
                      onClick={() => setActiveSocietyId(soc.societyId)}
                      className="flex items-start justify-between gap-2 py-2"
                    >
                      <div className="grid gap-0.5">
                        <span className="text-sm font-medium">{soc.shortName}</span>
                        <span className="text-xs text-muted-foreground">
                          {soc.city} · {soc.totalUnits} flats · {soc.plan}
                        </span>
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {soc.societyId}
                        </span>
                      </div>
                      {selected && (
                        <CheckIcon className="mt-0.5 size-4 text-primary" aria-hidden="true" />
                      )}
                    </DropdownMenuItem>
                  )
                })}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>{t.navGroupMain}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {mainNav.map((item) => {
                  const active = pathname === item.href
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={item.label}
                        render={<Link href={item.href} />}
                      >
                        <item.icon aria-hidden="true" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>{t.navGroupOps}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {opsNav.map((item) => {
                  const active = pathname === item.href
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={item.label}
                        render={<Link href={item.href} />}
                      >
                        <item.icon aria-hidden="true" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-sidebar-border p-3">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <SidebarMenuButton size="lg" tooltip={`Role: ${ROLE_LABELS[role]}`} />
              }
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary">
                {ROLE_LABELS[role]
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </div>
              <div className="grid min-w-0 flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate text-xs font-semibold">
                  {ROLE_LABELS[role]}
                </span>
                <span className="truncate text-[11px] text-muted-foreground">
                  {activeData.society.financialYear} · {activeData.society.plan}
                </span>
              </div>
              <ChevronsUpDownIcon
                className="ml-auto size-3.5 text-muted-foreground group-data-[collapsible=icon]:hidden"
                aria-hidden="true"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" side="top" align="start">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Preview Role</DropdownMenuLabel>
                {(Object.keys(ROLE_LABELS) as DemoRole[]).map((r) => (
                  <DropdownMenuItem
                    key={r}
                    onClick={() => setRole(r)}
                    className="justify-between"
                  >
                    <span>{ROLE_LABELS[r]}</span>
                    {role === r && <CheckIcon className="size-4 text-primary" aria-hidden="true" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={resetDemo}>
                <RotateCcwIcon className="size-4" aria-hidden="true" />
                <span>{t.resetDemo}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset className="min-w-0 bg-background">
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border bg-card/90 px-4 backdrop-blur-sm">
          <div className="flex min-w-0 items-center gap-2">
            <SidebarTrigger />
            <Separator orientation="vertical" className="mr-1 h-5" />
            <div className="flex min-w-0 items-center gap-2">
              <Badge
                variant="outline"
                className="hidden gap-1 border-primary/25 bg-primary-soft text-primary sm:inline-flex"
              >
                <FlaskConicalIcon className="size-3" aria-hidden="true" />
                <span>{t.demoBanner}</span>
              </Badge>
              <span className="truncate text-xs text-muted-foreground md:inline">
                {activeData.society.registrationNo}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              className="rounded-lg"
              onClick={() => setLocale(locale === "en" ? "mr" : "en")}
            >
              <LanguagesIcon className="size-3.5" aria-hidden="true" />
              <span>{locale === "en" ? "मराठी" : "English"}</span>
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              className="rounded-lg"
              aria-label="Toggle theme"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            >
              <SunIcon className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <MoonIcon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="hidden rounded-lg text-muted-foreground sm:inline-flex"
              onClick={resetDemo}
            >
              <RotateCcwIcon className="size-3.5" aria-hidden="true" />
              <span>{t.resetDemo}</span>
            </Button>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
