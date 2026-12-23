"use client"

import * as React from "react"
import {
  CalendarIcon,
  CheckCircle2Icon,
  CircleIcon,
  InfoIcon,
  MegaphoneIcon,
  PlusIcon,
  UsersIcon,
} from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { useDemo } from "@/components/demo-provider"
import { copy } from "@/lib/i18n"
import { formatDate } from "@/lib/format"
import type { NoticeRecord } from "@/lib/types"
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
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

const NOTICE_CATEGORIES = [
  { label: "General", value: "General" },
  { label: "Billing", value: "Billing" },
  { label: "Meeting", value: "Meeting" },
  { label: "Safety", value: "Safety" },
]

const NOTICE_AUDIENCES = [
  { label: "All Residents", value: "All Residents" },
  { label: "Members Only", value: "Members Only" },
  { label: "Committee", value: "Committee" },
]

export default function GovernancePage() {
  const { activeData, locale, postNotice, toggleActionItem } = useDemo()
  const t = copy[locale]

  const [noticeOpen, setNoticeOpen] = React.useState(false)
  const [title, setTitle] = React.useState("")
  const [category, setCategory] = React.useState<NoticeRecord["category"]>("General")
  const [audience, setAudience] = React.useState<NoticeRecord["audience"]>("All Residents")
  const [body, setBody] = React.useState("")

  function submitNotice(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return
    postNotice({
      title: title.trim(),
      category,
      audience,
      body: body.trim(),
    })
    setNoticeOpen(false)
    setTitle("")
    setBody("")
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">{t.governance.title}</h1>
          <p className="text-sm text-muted-foreground">{t.governance.subtitle}</p>
        </div>
        <Button size="sm" className="rounded-lg" onClick={() => setNoticeOpen(true)}>
          <PlusIcon className="size-4" aria-hidden="true" />
          <span>{t.governance.postNotice}</span>
        </Button>
      </div>

      <Tabs defaultValue="meetings" className="space-y-4">
        <TabsList>
          <TabsTrigger value="meetings">
            {t.governance.meetingsTab} ({activeData.meetings.length})
          </TabsTrigger>
          <TabsTrigger value="notices">
            {t.governance.noticesTab} ({activeData.notices.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="meetings" className="space-y-4">
          {activeData.meetings.map((meeting) => {
            const quorumMet =
              meeting.attendeesCount > 0 && meeting.attendeesCount >= meeting.quorumRequired
            return (
              <Card key={meeting.meetingId} className="rounded-xl border-border bg-card shadow-xs">
                <CardHeader className="gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{meeting.meetingType}</Badge>
                      <Badge
                        className={
                          meeting.minutesStatus === "Approved"
                            ? "border border-success/25 bg-success-soft text-success"
                            : "border border-warning/25 bg-warning-soft text-warning"
                        }
                      >
                        Minutes: {meeting.minutesStatus}
                      </Badge>
                      {meeting.attendeesCount > 0 ? (
                        <Badge
                          variant="outline"
                          className={
                            quorumMet
                              ? "border-success/25 bg-success-soft text-success"
                              : "border-danger/25 bg-danger-soft text-danger"
                          }
                        >
                          <UsersIcon className="size-3" aria-hidden="true" />
                          <span>
                            {meeting.attendeesCount}/{meeting.quorumRequired} Quorum{" "}
                            {quorumMet ? "Met" : "Pending"}
                          </span>
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-muted-foreground">
                          <CalendarIcon className="size-3" aria-hidden="true" />
                          <span>Upcoming · Quorum {meeting.quorumRequired} req.</span>
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg font-semibold">{meeting.title}</CardTitle>
                    <CardDescription>
                      {formatDate(meeting.date)} · {meeting.venue}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-4">
                    <div>
                      <h3 className="mb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        Agenda Items
                      </h3>
                      <ul className="list-disc space-y-1 pl-4 text-sm">
                        {meeting.agenda.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="mb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        Resolutions
                      </h3>
                      <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                        {meeting.resolutions.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      Action Taken Report (click to toggle)
                    </h3>
                    <div className="space-y-2">
                      {meeting.actionItems.map((item) => {
                        const done = item.status === "completed"
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleActionItem(meeting.meetingId, item.id)}
                            className="flex w-full items-start gap-2.5 rounded-lg border border-border bg-background/70 p-3 text-left transition-colors hover:bg-primary-soft/40"
                          >
                            {done ? (
                              <CheckCircle2Icon
                                className="mt-0.5 size-4 shrink-0 text-success"
                                aria-hidden="true"
                              />
                            ) : (
                              <CircleIcon
                                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                                aria-hidden="true"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <div
                                className={`text-sm font-medium ${
                                  done ? "text-muted-foreground line-through" : ""
                                }`}
                              >
                                {item.title}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {item.owner} · Due {formatDate(item.dueDate)}
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>

        <TabsContent value="notices" className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-xl border border-primary/20 bg-primary-soft px-4 py-2.5 text-xs text-primary">
            <InfoIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              App read/acknowledgement counts are tracking indicators only — not legal proof of
              statutory notice service unless validated under applicable law.
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {activeData.notices.map((notice) => {
              const pct = Math.round((notice.acknowledgedCount / notice.totalAudience) * 100)
              return (
                <Card key={notice.noticeId} className="rounded-xl border-border bg-card shadow-xs">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="gap-1">
                          <MegaphoneIcon className="size-3" aria-hidden="true" />
                          <span>{notice.category}</span>
                        </Badge>
                        <Badge variant="secondary">{notice.audience}</Badge>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(notice.publishedAt)}
                      </span>
                    </div>
                    <CardTitle className="pt-1 text-base font-semibold">
                      {notice.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {notice.body}
                    </p>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Acknowledged (in-app)</span>
                        <span className="money font-medium text-foreground">
                          {notice.acknowledgedCount}/{notice.totalAudience} ({pct}%)
                        </span>
                      </div>
                      <Progress value={pct} />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Post Notice Dialog */}
      <Dialog open={noticeOpen} onOpenChange={setNoticeOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t.governance.postNotice}</DialogTitle>
            <DialogDescription>
              Circulate a demo notice or circular to residents in{" "}
              {activeData.society.shortName}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitNotice} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="notice-title">Title</Label>
              <Input
                id="notice-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Annual Pest Control Schedule"
                className="rounded-lg"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  items={NOTICE_CATEGORIES}
                  value={category}
                  onValueChange={(v) => v && setCategory(v as NoticeRecord["category"])}
                >
                  <SelectTrigger className="w-full rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {NOTICE_CATEGORIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Audience</Label>
                <Select
                  items={NOTICE_AUDIENCES}
                  value={audience}
                  onValueChange={(v) => v && setAudience(v as NoticeRecord["audience"])}
                >
                  <SelectTrigger className="w-full rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {NOTICE_AUDIENCES.map((a) => (
                      <SelectItem key={a.value} value={a.value}>
                        {a.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notice-body">Notice Content</Label>
              <Textarea
                id="notice-body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Provide clear dates, timings, and contact details…"
                className="min-h-24 rounded-lg"
                required
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="rounded-lg"
                onClick={() => setNoticeOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="rounded-lg">
                Publish Circular
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}
