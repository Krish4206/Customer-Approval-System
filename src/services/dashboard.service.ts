import { Customer } from "../types";

/**
 * DASHBOARD MOCK DATA
 * Used for: Dashboard page - displaying all/approved/rejected customers
 * Purpose: Initial load and list view
 */

export const DASHBOARD_MOCK_CUSTOMERS: Customer[] = [
  {
    id: "cust_001",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    phone: "+91-9876543210",
    address: "123 MG Road",
    city: "Bangalore",
    status: "pending",
    createdAt: new Date("2025-11-10"),
  },
  {
    id: "cust_002",
    name: "Priya Singh",
    email: "priya.singh@email.com",
    phone: "+91-9876543211",
    address: "456 Park Street",
    city: "Delhi",
    status: "pending",
    createdAt: new Date("2025-11-11"),
  },
  {
    id: "cust_003",
    name: "Amit Patel",
    email: "amit.patel@email.com",
    phone: "+91-9876543212",
    address: "789 Business Park",
    city: "Mumbai",
    status: "approved",
    createdAt: new Date("2025-11-09"),
  },
  {
    id: "cust_004",
    name: "Neha Verma",
    email: "neha.verma@email.com",
    phone: "+91-9876543213",
    address: "321 Tech Avenue",
    city: "Hyderabad",
    status: "rejected",
    createdAt: new Date("2025-11-08"),
    rejectedAt: new Date("2025-11-12"),
  },
  {
    id: "cust_005",
    name: "Vikram Sharma",
    email: "vikram.sharma@email.com",
    phone: "+91-9876543214",
    address: "654 Enterprise Road",
    city: "Pune",
    status: "pending",
    createdAt: new Date("2025-11-12"),
  },
];

/**
 * Simulate API delay for realistic data fetching
 * @param ms - Milliseconds to delay (default: 500ms)
 */
export const simulateDelay = (ms: number = 500): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
