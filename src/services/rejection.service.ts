import { Customer } from "../types";
import { simulateDelay } from "./dashboard.service";

/**
 * REJECTION WORKFLOW MOCK DATA
 * Used for: Rejection flow - when customer is rejected
 * Purpose: Rejection operations and confirmation logic
 */

/**
 * Mock rejection reasons
 * Used when rejecting a customer application
 */
export const REJECTION_REASONS = [
  {
    id: "reason_1",
    title: "Document Verification Failed",
    description: "Unable to verify provided documents",
  },
  {
    id: "reason_2",
    title: "Credit Score Below Threshold",
    description: "Applicant credit score does not meet minimum requirements",
  },
  {
    id: "reason_3",
    title: "Compliance Issue",
    description: "Application failed compliance checks",
  },
  {
    id: "reason_4",
    title: "Incomplete Information",
    description: "Required information is missing or incomplete",
  },
  {
    id: "reason_5",
    title: "Manual Review Required",
    description: "Application flagged for manual review - rejected",
  },
];

/**
 * Mock rejection messages
 */
export const REJECTION_MESSAGES = {
  DEFAULT:
    "Unfortunately, your application has been rejected. You can reapply after 7 days.",
  DOCUMENTS_FAILED:
    "Your documents could not be verified. Please contact support for more information.",
  COMPLIANCE_ISSUE:
    "Your application did not pass our compliance checks. For assistance, please reach out to support.",
};

/**
 * Mock function to reject customer
 * In production: POST /api/customers/:id/reject
 */
export const rejectCustomerAPI = async (
  customerId: string,
  rejectionReason: string,
  rejectionNotes?: string
): Promise<{ success: boolean; message: string }> => {
  void rejectionNotes; // unused parameter
  if (!customerId || !rejectionReason) {
    throw new Error("Invalid rejection parameters");
  }

  // mark optional param as used to avoid TypeScript unused variable warning
  void rejectionNotes;

  // Simulate network delay
  await simulateDelay(500);

  return {
    success: true,
    message: "Customer rejected successfully",
  };
};

/**
 * Mock function to send rejection notification
 * In production: Email, SMS, etc.
 */
export const sendRejectionNotification = async (
  customer: Customer,
  reason: string
): Promise<{ emailSent: boolean; canReapply: Date }> => {
  // use params to avoid unused variable warnings
  void customer.email;
  void reason;
  await simulateDelay(400);

  // Customer can reapply after 7 days
  const reapplyDate = new Date();
  reapplyDate.setDate(reapplyDate.getDate() + 7);

  return {
    emailSent: true,
    canReapply: reapplyDate,
  };
};

/**
 * Mock function to calculate auto-delete timestamp
 * Rejected customers auto-delete after 24 hours (for privacy)
 */
export const calculateAutoDeleteTime = (rejectedAt: Date): Date => {
  const deleteAt = new Date(rejectedAt);
  deleteAt.setHours(deleteAt.getHours() + 24);
  return deleteAt;
};

/**
 * Mock function to check if customer record can be restored
 */
export const canRestoreCustomer = (rejectedAt: Date): boolean => {
  const now = new Date();
  const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  return rejectedAt > twentyFourHoursAgo;
};

/**
 * Mock data: Appeal reasons for rejected customers
 */
export const APPEAL_REASONS = [
  {
    id: "appeal_1",
    title: "Incorrect Information Used",
    description: "The information used to reject was incorrect",
  },
  {
    id: "appeal_2",
    title: "New Documents Available",
    description: "I have additional documents to support my application",
  },
  {
    id: "appeal_3",
    title: "Situation has Changed",
    description: "My financial or employment situation has improved",
  },
  {
    id: "appeal_4",
    title: "Manual Review Request",
    description: "I request a manual review of my application",
  },
];
