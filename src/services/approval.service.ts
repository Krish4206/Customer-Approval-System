import { Customer } from "../types";
import { simulateDelay } from "./dashboard.service";

/**
 * APPROVAL WORKFLOW MOCK DATA
 * Used for: Approval flow - when customer is approved
 * Purpose: Approval operations and confirmation logic
 */

/**
 * Mock approval confirmation message
 * Can be customized per customer type
 */
export const APPROVAL_MESSAGES = {
  DEFAULT: "Customer has been successfully approved and activated.",
  PREMIUM: "Premium customer has been activated with full access.",
  STANDARD: "Standard customer has been activated with limited features.",
};

/**
 * Mock function to approve customer
 * In production: POST /api/customers/:id/approve
 */
export const approveCustomerAPI = async (
  customerId: string,
  approvalReason?: string
): Promise<{ success: boolean; message: string; customer?: Customer }> => {
  void approvalReason;
  // Validate customer ID
  if (!customerId || customerId.trim() === "") {
    throw new Error("Invalid customer ID");
  }

  // Simulate network delay
  await simulateDelay(500);

  // Mock success response
  return {
    success: true,
    message: "Customer approved successfully",
  };
};

/**
 * Mock function to send approval notification
 * In production: This would send email, SMS, etc.
 */
export const sendApprovalNotification = async (
  customer: Customer
): Promise<{ emailSent: boolean; smsSent: boolean }> => {
  // use customer to avoid unused variable warning in TypeScript
  void customer.email;
  await simulateDelay(400);

  return {
    emailSent: true,
    smsSent: true,
  };
};

/**
 * Mock function to get approval timeline
 * Shows all steps in approval process
 */
export const getApprovalTimeline = (): Array<{
  step: number;
  title: string;
  status: "completed" | "pending" | "in-progress";
  timestamp?: Date;
}> => {
  return [
    {
      step: 1,
      title: "Application Submitted",
      status: "completed",
      timestamp: new Date("2025-11-10"),
    },
    {
      step: 2,
      title: "Documents Verified",
      status: "completed",
      timestamp: new Date("2025-11-11"),
    },
    {
      step: 3,
      title: "Compliance Check",
      status: "completed",
      timestamp: new Date("2025-11-12"),
    },
    {
      step: 4,
      title: "Final Approval",
      status: "in-progress",
    },
  ];
};

/**
 * Mock data: Required documents for approval
 */
export const REQUIRED_DOCUMENTS_FOR_APPROVAL = [
  { id: "doc_1", name: "ID Proof", status: "verified" },
  { id: "doc_2", name: "Address Proof", status: "verified" },
  { id: "doc_3", name: "Income Proof", status: "verified" },
  { id: "doc_4", name: "Bank Statement", status: "verified" },
];
