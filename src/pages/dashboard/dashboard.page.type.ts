export interface DashboardTabType {
  label: string;
  value: "all" | "pending" | "approved" | "rejected";
}

export interface ApprovalModalState {
  isOpen: boolean;
  customerId: string | null;
}

export interface RejectionModalState {
  isOpen: boolean;
  customerId: string | null;
}
