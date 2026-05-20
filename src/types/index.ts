export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  status: "pending" | "approved" | "rejected";
  createdAt: Date;
  rejectedAt?: Date;
}

export interface CustomerContextType {
  customers: Customer[];
  approvedCustomers: Customer[];
  rejectedCustomers: Customer[];
  setCustomers: (customers: Customer[]) => void;
  approveCustomer: (id: string) => void;
  rejectCustomer: (id: string) => void;
  updateCustomer: (customer: Customer) => void;
  deleteRejectedCustomers: () => void;
  getCustomerById: (id: string) => Customer | undefined;
}

export type CustomerStatus = Customer["status"];
export * from "./route-state.types";