export interface DashboardTabType {
  label: string;
  value: "all" | "pending" | "approved" | "rejected";
}