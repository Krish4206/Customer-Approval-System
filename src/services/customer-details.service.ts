import { Customer } from "../types";
import { simulateDelay } from "./dashboard.service";

/**
 * CUSTOMER DETAILS MOCK DATA
 * Used for: Customer details page - single customer view
 * Purpose: Fetch and display detailed information about one customer
 */

/**
 * Mock function to fetch single customer details
 * In production: This would be an API call like GET /api/customers/:id
 *
 * @param customerId - The customer ID to fetch
 * @returns Promise with customer details
 */
export const fetchCustomerDetails = async (
  customerId: string,
  allCustomers: Customer[]
): Promise<Customer | null> => {
  // Simulate network delay
  await simulateDelay(400);

  // Find customer in mock data
  const customer = allCustomers.find((c) => c.id === customerId);

  if (!customer) {
    // Simulate API error
    throw new Error(`Customer with ID ${customerId} not found`);
  }

  return customer;
};

/**
 * Mock function to get customer history (for audit trail)
 * In production: GET /api/customers/:id/history
 */
export const fetchCustomerHistory = async (
  customerId: string
): Promise<Array<{ action: string; date: Date; reason?: string }>> => {
  // reference parameter to avoid unused variable TypeScript error
  void customerId;
  await simulateDelay(300);

  // Mock history data
  const mockHistory = [
    {
      action: "Customer Created",
      date: new Date("2025-11-10"),
    },
    {
      action: "Application Submitted",
      date: new Date("2025-11-11"),
    },
    {
      action: "Documents Verified",
      date: new Date("2025-11-12"),
    },
  ];

  return mockHistory;
};

/**
 * Mock function to check if customer can be edited
 * Some statuses don't allow editing
 */
export const canEditCustomer = (customer: Customer): boolean => {
  return customer.status === "pending" || customer.status === "rejected";
};
