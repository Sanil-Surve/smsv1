"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { useDemo } from "@/components/demo-provider"
import { StatusBadge } from "@/components/status-badge"
import { copy } from "@/lib/i18n"
import { formatDate } from "@/lib/format"
import type { ComplaintPriority, ComplaintRecord } from "@/lib/types"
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
import { Textarea } from "@/components/ui/textarea"

const CATEGORIES = [
  { label: "Plumbing", value: "Plumbing" },
  { label: "Electrical", value: "Electrical" },
  { label: "Lift", value: "Lift" },
  { label: "Housekeeping", value: "Housekeeping" },
  { label: "Security", value: "Security" },
  { label: "Parking", value: "Parking" },
]

const PRIORITIES = [
  { label: "Low", value: "Low" },
  { label: "Medium", value: "Medium" },
  { label: "High", value: "High" },
]

export default function ComplaintsPage() {
  const { activeData, locale, createComplaint, updateComplaintStatus } = useDemo()
  const t = copy[locale]

  const [statusFilter, setStatusFilter] = React.useState("all")
  const [selected, setSelected] = React.useState<ComplaintRecord | null>(null)
  const [resNote, setResNote] = React.useState("")

  const [newOpen, setNewOpen] = React.useState(false)
  const [title, setTitle] = React.useState("")
  const [category, setCategory] = React.useState<ComplaintRecord["category"]>("Plumbing")
  const [location, setLocation] = React.useState("")
  const [priority, setPriority] = React.useState<ComplaintPriority>("Medium")
  const [description, setDescription] = React.useState("")

  const tickets = activeData.complaints.filter(
    (c) => statusFilter === "all" || c.status === statusFilter
  )

  const liveSelected = selected
    ? (activeData.complaints.find((c) => c.complaintId === selected.complaintId) ?? null)
    : null

  function submitTicket(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !location.trim()) return
    createComplaint({
      title: title.trim(),
      category,
      location: location.trim(),
      priority,
      description: description.trim() || title.trim(),
    })
    setNewOpen(false)
    setTitle("")
    setLocation("")
    setDescription("")
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">{t.complaints.title}</h1>
          <p className="text-sm text-muted-foreground">{t.complaints.subtitle}</p>
        </div>
        <Button size="sm" className="rounded-lg" onClick={() => setNewOpen(true)}>
          <PlusIcon className="size-4" aria-hidden="true" />
          <span>{t.complaints.raiseComplaint}</span>
        </Button>
      </div>

      <Card className="rounded-xl border-border bg-card shadow-xs">
        <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base font-semibold">
              Helpdesk Tickets ({tickets.length})
            </CardTitle>
            <CardDescription>
              Click any ticket to update progress or record resolution notes
            </CardDescription>
          </div>
          <Tabs value={statusFilter} onValueChange={setStatusFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="open">Open</TabsTrigger>
              <TabsTrigger value="in_progress">In Progress</TabsTrigger>
              <TabsTrigger value="resolved">Resolved</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>

        <CardContent className="px-0 pb-2">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Ticket</TableHead>
                  <TableHead>Issue & Location</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6">SLA Watch</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tickets.map((ticket) => (
                  <TableRow
                    key={ticket.complaintId}
                    className="cursor-pointer hover:bg-primary-soft/45"
                    onClick={() => {
                      setSelected(ticket)
                      setResNote(ticket.resolutionNote ?? "")
                    }}
                  >
                    <TableCell className="pl-6">
                      <div className="font-mono text-xs font-semibold">{ticket.ticketNo}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {formatDate(ticket.createdAt)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{ticket.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {ticket.category} · {ticket.location} · {ticket.raisedBy}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          ticket.priority === "High"
                            ? "border-danger/25 bg-danger-soft text-danger"
                            : ticket.priority === "Medium"
                              ? "border-warning/25 bg-warning-soft text-warning"
                              : "text-muted-foreground"
                        }
                      >
                        {ticket.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={ticket.status} />
                    </TableCell>
                    <TableCell className="pr-6">
                      <StatusBadge status={ticket.slaState} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Ticket Detail Sheet */}
      <Sheet open={!!liveSelected} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {liveSelected && (
            <>
              <SheetHeader className="border-b border-border pb-4">
                <div className="flex flex-wrap items-center gap-2 pr-8">
                  <span className="font-mono text-xs font-semibold text-muted-foreground">
                    {liveSelected.ticketNo}
                  </span>
                  <StatusBadge status={liveSelected.status} />
                  <StatusBadge status={liveSelected.slaState} />
                </div>
                <SheetTitle className="text-lg font-bold">{liveSelected.title}</SheetTitle>
                <SheetDescription>
                  {liveSelected.category} · {liveSelected.location}
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-5 p-6">
                <div className="space-y-1 text-sm">
                  <div className="text-xs font-semibold text-muted-foreground uppercase">
                    Description
                  </div>
                  <p className="leading-relaxed">{liveSelected.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-background/70 p-3 text-xs">
                  <div>
                    <div className="text-muted-foreground">Raised by</div>
                    <div className="mt-0.5 font-medium">{liveSelected.raisedBy}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Assigned to</div>
                    <div className="mt-0.5 font-medium">{liveSelected.assignedTo}</div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="resolution-note">Resolution / Staff Note</Label>
                  <Textarea
                    id="resolution-note"
                    value={resNote}
                    onChange={(e) => setResNote(e.target.value)}
                    placeholder="Record vendor visit, fix details, or resident feedback…"
                    className="rounded-lg"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {liveSelected.status !== "in_progress" &&
                    liveSelected.status !== "resolved" && (
                      <Button
                        variant="outline"
                        className="rounded-lg"
                        onClick={() =>
                          updateComplaintStatus(
                            liveSelected.complaintId,
                            "in_progress",
                            resNote.trim() || undefined
                          )
                        }
                      >
                        Mark In Progress
                      </Button>
                    )}
                  {liveSelected.status !== "resolved" && (
                    <Button
                      className="rounded-lg"
                      onClick={() =>
                        updateComplaintStatus(
                          liveSelected.complaintId,
                          "resolved",
                          resNote.trim() || "Resolved by society maintenance team."
                        )
                      }
                    >
                      Mark Resolved
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* New Complaint Dialog */}
      <Dialog open={newOpen} onOpenChange={setNewOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t.complaints.raiseComplaint}</DialogTitle>
            <DialogDescription>
              Log a resident or common-area service request in {activeData.society.shortName}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitTicket} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="tkt-title">Issue Summary</Label>
              <Input
                id="tkt-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Lobby intercom not ringing"
                className="rounded-lg"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  items={CATEGORIES}
                  value={category}
                  onValueChange={(v) => v && setCategory(v as ComplaintRecord["category"])}
                >
                  <SelectTrigger className="w-full rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Priority</Label>
                <Select
                  items={PRIORITIES}
                  value={priority}
                  onValueChange={(v) => v && setPriority(v as ComplaintPriority)}
                >
                  <SelectTrigger className="w-full rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {PRIORITIES.map((p) => (
                      <SelectItem key={p.value} value={p.value}>
                        {p.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tkt-loc">Flat / Common Area</Label>
              <Input
                id="tkt-loc"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Wing A · Ground Lobby"
                className="rounded-lg"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tkt-desc">Details</Label>
              <Textarea
                id="tkt-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue and preferred timing…"
                className="rounded-lg"
              />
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
              <Button type="submit" className="rounded-lg">
                Submit Ticket
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}
