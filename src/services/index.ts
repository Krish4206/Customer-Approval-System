/**
 * CENTRAL SERVICE INDEX
 * This file exports all services for easy imports across the application
 *
 * FOLDER STRUCTURE:
 * services/
 * ├── index.ts (this file)
 * ├── dashboard.service.ts      → Dashboard listing data
 * ├── customer-details.service.ts → Single customer view
 * ├── edit-customer.service.ts   → Edit form data & validation
 * ├── approval.service.ts        → Approval workflow
 * ├── rejection.service.ts       → Rejection workflow
 * └── response.service.ts        → Success/Error responses
 */

// Dashboard Service Exports
export {
  DASHBOARD_MOCK_CUSTOMERS,
  simulateDelay,
} from "./dashboard.service";

// Customer Details Service Exports
export {
  fetchCustomerDetails,
  fetchCustomerHistory,
  canEditCustomer,
} from "./customer-details.service";

// Edit Customer Service Exports
export {
  EDIT_VALIDATION_RULES,
  validateCustomerData,
  saveCustomerChanges,
  checkEmailUniqueness,
} from "./edit-customer.service";

// Approval Service Exports
export {
  APPROVAL_MESSAGES,
  approveCustomerAPI,
  sendApprovalNotification,
  getApprovalTimeline,
  REQUIRED_DOCUMENTS_FOR_APPROVAL,
} from "./approval.service";

// Rejection Service Exports
export {
  REJECTION_REASONS,
  REJECTION_MESSAGES,
  rejectCustomerAPI,
  sendRejectionNotification,
  calculateAutoDeleteTime,
  canRestoreCustomer,
  APPEAL_REASONS,
} from "./rejection.service";

// Response Service Exports
export {
  SUCCESS_MESSAGES,
  ERROR_MESSAGES,
  simulateOperationResult,
  SUCCESS_ANIMATION_CONFIG,
  logError,
  retryWithExponentialBackoff,
} from "./response.service";
