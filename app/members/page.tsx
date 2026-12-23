"use client"

import * as React from "react"
import {
  CarIcon,
  HomeIcon,
  InfoIcon,
  KeyRoundIcon,
  SearchIcon,
  ShieldCheckIcon,
  UserCheckIcon,
} from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { useDemo } from "@/components/demo-provider"
import { copy } from "@/lib/i18n"
import { formatDate } from "@/lib/format"
import type { UnitRecord } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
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

export default function MembersPage() {
  const { activeData, locale } = useDemo()
  const t = copy[locale]
  const [query, setQuery] = React.useState("")
  const [occupancyFilter, setOccupancyFilter] = React.useState<string>("all")
  const [selectedUnit, setSelectedUnit] = React.useState<UnitRecord | null>(null)

  const filteredUnits = activeData.units.filter((unit) => {
    const matchesFilter =
      occupancyFilter === "all" || unit.occupancy.type === occupancyFilter
    const q = query.trim().toLowerCase()
    if (!q) return matchesFilter
    const haystack = [
      unit.unitNo,
      unit.wing,
      unit.membership.memberName,
      unit.membership.memberNo,
      ...unit.ownership.parties.map((p) => p.fullName),
      ...unit.occupancy.occupantNames,
    ]
      .join(" ")
      .toLowerCase()
    return matchesFilter && haystack.includes(q)
  })

  return (
    <AppShell>
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">{t.members.title}</h1>
        <p className="text-sm text-muted-foreground">{t.members.subtitle}</p>
      </div>

      {/* Domain Invariant Callout */}
      <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-soft px-4 py-3 text-sm text-primary">
        <InfoIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p className="leading-relaxed">{t.members.separationNote}</p>
      </div>

      <Card className="rounded-xl border-border bg-card shadow-xs">
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base font-semibold">
              Property & Member Register ({filteredUnits.length})
            </CardTitle>
            <CardDescription>
              {activeData.society.shortName} · Click any unit to inspect separated ownership,
              membership, occupancy & parking entities
            </CardDescription>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <SearchIcon
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.members.searchPlaceholder}
                className="w-full rounded-lg pl-9 sm:w-64"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <Tabs value={occupancyFilter} onValueChange={setOccupancyFilter}>
            <TabsList>
              <TabsTrigger value="all">All ({activeData.units.length})</TabsTrigger>
              <TabsTrigger value="Owner-Occupied">Owner-Occupied</TabsTrigger>
              <TabsTrigger value="Tenanted">Tenanted</TabsTrigger>
              <TabsTrigger value="Vacant">Vacant</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="overflow-x-auto rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Unit (Property)</TableHead>
                  <TableHead>Ownership Record</TableHead>
                  <TableHead>Co-op Membership</TableHead>
                  <TableHead>Physical Occupancy</TableHead>
                  <TableHead>Parking</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUnits.map((unit) => (
                  <TableRow
                    key={unit.unitId}
                    className="cursor-pointer transition-colors hover:bg-primary-soft/45"
                    onClick={() => setSelectedUnit(unit)}
                  >
                    <TableCell>
                      <div className="font-semibold text-foreground">{unit.unitNo}</div>
                      <div className="text-xs text-muted-foreground">
                        {unit.wing} · {unit.unitType} · {unit.areaSqFt} sq.ft
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">
                        {unit.ownership.parties.map((p) => p.fullName).join(", ")}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {unit.ownership.parties.length > 1
                          ? `${unit.ownership.parties.map((p) => `${p.sharePercent}%`).join(" / ")} · Joint`
                          : "100% · Sole"}{" "}
                        · {unit.ownership.approvalRef}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-xs font-semibold">
                          {unit.membership.memberNo}
                        </span>
                        <Badge
                          variant={
                            unit.membership.status === "Active" ? "outline" : "secondary"
                          }
                          className={
                            unit.membership.status === "Active"
                              ? "border-success/25 bg-success-soft text-success"
                              : "border-warning/25 bg-warning-soft text-warning"
                          }
                        >
                          {unit.membership.type}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Cert {unit.membership.shareCertNo} ({unit.membership.shareRange})
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge
                          variant="outline"
                          className={
                            unit.occupancy.type === "Tenanted"
                              ? "border-primary/25 bg-primary-soft text-primary"
                              : unit.occupancy.type === "Vacant"
                                ? "bg-muted text-muted-foreground"
                                : "border-success/25 bg-success-soft text-success"
                          }
                        >
                          {unit.occupancy.type}
                        </Badge>
                        {unit.occupancy.policeVerification === "Pending" && (
                          <Badge className="bg-warning-soft text-warning border border-warning/25">
                            Police Check Pending
                          </Badge>
                        )}
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        {unit.occupancy.occupantNames.length > 0
                          ? unit.occupancy.occupantNames[0] +
                            (unit.occupancy.occupantNames.length > 1
                              ? ` +${unit.occupancy.occupantNames.length - 1}`
                              : "")
                          : "No active occupant"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {unit.parkingSlots.map((slot) => (
                          <Badge key={slot} variant="outline" className="font-mono text-[11px]">
                            {slot}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredUnits.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="py-10 text-center text-sm text-muted-foreground"
                    >
                      No units match your filter criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Unit Detail Drawer showing separated entities */}
      <Sheet open={!!selectedUnit} onOpenChange={(open) => !open && setSelectedUnit(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          {selectedUnit && (
            <>
              <SheetHeader className="border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono text-xs">
                    {selectedUnit.unitId}
                  </Badge>
                  <Badge variant="secondary">{selectedUnit.wing}</Badge>
                </div>
                <SheetTitle className="text-xl font-bold">
                  Unit {selectedUnit.unitNo}
                </SheetTitle>
                <SheetDescription>
                  {selectedUnit.building} · Floor {selectedUnit.floor} · {selectedUnit.unitType} ·{" "}
                  {selectedUnit.areaSqFt} sq.ft
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-5 p-6 pt-5">
                {/* 1. Ownership */}
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <KeyRoundIcon className="size-4 text-primary" aria-hidden="true" />
                    <span>Ownership Entity</span>
                    <span className="ml-auto font-mono text-[11px] font-normal text-muted-foreground">
                      {selectedUnit.ownership.ownershipId}
                    </span>
                  </div>
                  <div className="space-y-2 rounded-lg border border-border bg-background/70 p-3">
                    {selectedUnit.ownership.parties.map((party) => (
                      <div
                        key={party.personId}
                        className="flex items-center justify-between text-sm"
                      >
                        <div>
                          <div className="font-medium">{party.fullName}</div>
                          <div className="text-xs text-muted-foreground">{party.role}</div>
                        </div>
                        <Badge variant="outline" className="money">
                          {party.sharePercent}% share
                        </Badge>
                      </div>
                    ))}
                    <Separator />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Effective {formatDate(selectedUnit.ownership.effectiveFrom)}</span>
                      <span>Ref: {selectedUnit.ownership.approvalRef}</span>
                    </div>
                  </div>
                </section>

                {/* 2. Membership */}
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <ShieldCheckIcon className="size-4 text-success" aria-hidden="true" />
                    <span>Co-operative Membership Entity</span>
                    <span className="ml-auto font-mono text-[11px] font-normal text-muted-foreground">
                      {selectedUnit.membership.membershipId}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-background/70 p-3 text-sm">
                    <div>
                      <div className="text-xs text-muted-foreground">Member No.</div>
                      <div className="font-mono font-semibold">
                        {selectedUnit.membership.memberNo}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Status</div>
                      <div className="font-medium">{selectedUnit.membership.status}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Share Certificate</div>
                      <div className="font-mono text-xs font-medium">
                        {selectedUnit.membership.shareCertNo} ({selectedUnit.membership.shareRange})
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Nominee</div>
                      <div className="font-medium">
                        {selectedUnit.membership.nomineeName
                          ? `${selectedUnit.membership.nomineeName} (${selectedUnit.membership.nomineeRelation})`
                          : "Not recorded"}
                      </div>
                    </div>
                  </div>
                </section>

                {/* 3. Occupancy */}
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <HomeIcon className="size-4 text-warning" aria-hidden="true" />
                    <span>Physical Occupancy Entity</span>
                    <span className="ml-auto font-mono text-[11px] font-normal text-muted-foreground">
                      {selectedUnit.occupancy.occupancyId}
                    </span>
                  </div>
                  <div className="space-y-2 rounded-lg border border-border bg-background/70 p-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{selectedUnit.occupancy.type}</span>
                      {selectedUnit.occupancy.policeVerification && (
                        <Badge
                          variant="outline"
                          className={
                            selectedUnit.occupancy.policeVerification === "Verified"
                              ? "border-success/25 bg-success-soft text-success"
                              : selectedUnit.occupancy.policeVerification === "Pending"
                                ? "border-warning/25 bg-warning-soft text-warning"
                                : "text-muted-foreground"
                          }
                        >
                          <UserCheckIcon className="size-3" aria-hidden="true" />
                          <span>Police: {selectedUnit.occupancy.policeVerification}</span>
                        </Badge>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Occupants:{" "}
                      {selectedUnit.occupancy.occupantNames.length > 0
                        ? selectedUnit.occupancy.occupantNames.join(", ")
                        : "None (vacant)"}
                    </div>
                    {selectedUnit.occupancy.leaseFrom && selectedUnit.occupancy.leaseTo && (
                      <div className="text-xs text-muted-foreground">
                        Lease: {formatDate(selectedUnit.occupancy.leaseFrom)} –{" "}
                        {formatDate(selectedUnit.occupancy.leaseTo)}
                      </div>
                    )}
                    {selectedUnit.occupancy.phone && (
                      <div className="text-xs text-muted-foreground">
                        Contact: {selectedUnit.occupancy.phone}
                      </div>
                    )}
                  </div>
                </section>

                {/* 4. Parking & Vehicles */}
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <CarIcon className="size-4 text-primary" aria-hidden="true" />
                    <span>Parking & Registered Vehicles</span>
                  </div>
                  <div className="flex flex-wrap gap-2 rounded-lg border border-border bg-background/70 p-3">
                    {selectedUnit.parkingSlots.map((slot) => (
                      <Badge key={slot} variant="outline" className="font-mono">
                        Slot {slot}
                      </Badge>
                    ))}
                    {selectedUnit.vehicleNumbers.map((veh) => (
                      <Badge key={veh} variant="secondary" className="font-mono">
                        {veh}
                      </Badge>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </AppShell>
  )
}
