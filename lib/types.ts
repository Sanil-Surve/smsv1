export type Locale = "en" | "mr"

export type DemoRole = "secretary" | "treasurer" | "committee"

export interface Society {
  societyId: string
  name: string
  shortName: string
  registrationNo: string
  registrationDate: string
  city: string
  district: string
  pinCode: string
  byeLawRef: string
  totalUnits: number
  buildings: string[]
  financialYear: string
  plan: "Professional" | "Standard" | "Enterprise"
  bankName: string
  bankAccountMasked: string
  currency: "INR"
  chargeConfigNote: string
}

export interface OwnershipParty {
  personId: string
  fullName: string
  sharePercent: number
  role: "Sole Owner" | "First Joint Owner" | "Joint Owner"
}

export interface MembershipRecord {
  membershipId: string
  memberNo: string
  memberName: string
  type: "Active Member" | "Associate Member" | "Nominal Member"
  status: "Active" | "Pending Transfer"
  shareCertNo: string
  shareRange: string
  effectiveFrom: string
  nomineeName?: string
  nomineeRelation?: string
}

export interface OccupancyRecord {
  occupancyId: string
  type: "Owner-Occupied" | "Tenanted" | "Vacant"
  occupantNames: string[]
  phone?: string
  leaseFrom?: string
  leaseTo?: string
  policeVerification?: "Verified" | "Pending" | "Not Required"
}

export interface UnitRecord {
  unitId: string
  societyId: string
  unitNo: string
  building: string
  wing: string
  floor: number
  unitType: "1 BHK" | "2 BHK" | "3 BHK" | "Shop"
  areaSqFt: number
  parkingSlots: string[]
  vehicleNumbers: string[]
  // Intentionally separated domain entities per SPEC §3
  ownership: {
    ownershipId: string
    effectiveFrom: string
    approvalRef: string
    parties: OwnershipParty[]
  }
  membership: MembershipRecord
  occupancy: OccupancyRecord
}

export interface BillLine {
  head: string
  basis: string
  amount: number
}

export type BillStatus = "paid" | "due_soon" | "overdue"

export interface MaintenanceBill {
  billId: string
  societyId: string
  billNo: string
  unitId: string
  unitNo: string
  memberName: string
  billingPeriod: string
  billDate: string
  dueDate: string
  lines: BillLine[]
  arrears: number
  interest: number
  totalAmount: number
  paidAmount: number
  status: BillStatus
  receiptNo?: string
  paymentMode?: "UPI" | "NEFT/IMPS" | "Cheque" | "Cash"
  paidAt?: string
}

export type VoucherType = "Receipt" | "Payment" | "Journal" | "Reversal"
export type VoucherStatus = "posted" | "pending_approval" | "reversed"

export interface VoucherLine {
  accountCode: string
  accountName: string
  debit: number
  credit: number
  reference?: string
}

export interface Voucher {
  voucherId: string
  societyId: string
  voucherNo: string
  voucherDate: string
  voucherType: VoucherType
  narration: string
  status: VoucherStatus
  createdBy: string
  approvedBy?: string
  reversedVoucherNo?: string
  lines: VoucherLine[]
}

export interface FundBalance {
  code: string
  name: string
  balance: number
}

export interface ActionItem {
  id: string
  title: string
  owner: string
  dueDate: string
  status: "open" | "completed"
}

export interface MeetingRecord {
  meetingId: string
  societyId: string
  title: string
  meetingType: "Committee" | "AGM" | "SGM"
  date: string
  venue: string
  quorumRequired: number
  attendeesCount: number
  minutesStatus: "Draft" | "Approved"
  agenda: string[]
  resolutions: string[]
  actionItems: ActionItem[]
}

export interface NoticeRecord {
  noticeId: string
  societyId: string
  title: string
  category: "General" | "Billing" | "Meeting" | "Safety"
  audience: "All Residents" | "Members Only" | "Committee"
  publishedAt: string
  body: string
  acknowledgedCount: number
  totalAudience: number
}

export type ComplaintStatus = "open" | "in_progress" | "resolved"
export type ComplaintPriority = "Low" | "Medium" | "High"

export interface ComplaintRecord {
  complaintId: string
  societyId: string
  ticketNo: string
  title: string
  category: "Plumbing" | "Electrical" | "Lift" | "Housekeeping" | "Security" | "Parking"
  location: string
  raisedBy: string
  assignedTo: string
  priority: ComplaintPriority
  slaState: "on_track" | "due_soon" | "breached" | "resolved"
  status: ComplaintStatus
  createdAt: string
  description: string
  resolutionNote?: string
}

export interface ComplianceReminder {
  id: string
  societyId: string
  title: string
  sourceRef: string
  dueDate: string
  status: "on_track" | "due_soon" | "overdue"
  ownerRole: string
}

export interface MonthlyCollectionPoint {
  month: string
  billed: number
  collected: number
}

export interface SocietyDemoDataset {
  society: Society
  units: UnitRecord[]
  bills: MaintenanceBill[]
  collectionHistory: MonthlyCollectionPoint[]
  vouchers: Voucher[]
  funds: FundBalance[]
  meetings: MeetingRecord[]
  notices: NoticeRecord[]
  complaints: ComplaintRecord[]
  compliance: ComplianceReminder[]
}
