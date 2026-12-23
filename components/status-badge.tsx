"use client"

import {
  AlertCircleIcon,
  CheckCircle2Icon,
  ClockIcon,
  RotateCcwIcon,
  WrenchIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useDemo } from "@/components/demo-provider"
import { copy } from "@/lib/i18n"

type StatusKind = keyof (typeof copy)["en"]["status"]

const toneClasses: Record<StatusKind, string> = {
  paid: "bg-success-soft text-success border-success/20",
  posted: "bg-success-soft text-success border-success/20",
  resolved: "bg-success-soft text-success border-success/20",
  on_track: "bg-success-soft text-success border-success/20",
  due_soon: "bg-warning-soft text-warning border-warning/25",
  pending_approval: "bg-warning-soft text-warning border-warning/25",
  in_progress: "bg-primary-soft text-primary border-primary/20",
  open: "bg-warning-soft text-warning border-warning/25",
  overdue: "bg-danger-soft text-danger border-danger/25",
  breached: "bg-danger-soft text-danger border-danger/25",
  reversed: "bg-muted text-muted-foreground border-border",
}

function StatusIcon({ status }: { status: StatusKind }) {
  switch (status) {
    case "paid":
    case "posted":
    case "resolved":
    case "on_track":
      return <CheckCircle2Icon className="size-3.5 shrink-0" aria-hidden="true" />
    case "due_soon":
    case "pending_approval":
    case "open":
      return <ClockIcon className="size-3.5 shrink-0" aria-hidden="true" />
    case "in_progress":
      return <WrenchIcon className="size-3.5 shrink-0" aria-hidden="true" />
    case "overdue":
    case "breached":
      return <AlertCircleIcon className="size-3.5 shrink-0" aria-hidden="true" />
    case "reversed":
      return <RotateCcwIcon className="size-3.5 shrink-0" aria-hidden="true" />
  }
}

export function StatusBadge({
  status,
  className,
}: {
  status: StatusKind
  className?: string
}) {
  const { locale } = useDemo()
  const label = copy[locale].status[status]

  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        toneClasses[status],
        className
      )}
    >
      <StatusIcon status={status} />
      <span>{label}</span>
    </span>
  )
}
