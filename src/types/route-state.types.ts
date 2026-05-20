export interface DashboardRouteState {
  tab?: "all" | "pending" | "approved" | "rejected";
}
export interface CustomerDetailsRouteState {
  customerId: string;
}
export interface EditCustomerRouteState {
  customerId: string;
}
export interface ApprovalSuccessRouteState {
  customerId: string;
}
export interface RejectionDetailsRouteState {
  customerId: string;
}