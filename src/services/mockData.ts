/**
 * DEPRECATED: This file has been reorganized
 *
 * ✓ New Structure:
 * - dashboard.service.ts     → Dashboard data & functions
 * - customer-details.service.ts → Customer detail functions
 * - edit-customer.service.ts → Edit & validation functions
 * - approval.service.ts      → Approval workflow data
 * - rejection.service.ts     → Rejection workflow data
 * - response.service.ts      → Response templates
 * - index.ts                 → Central exports
 *
 * ✓ Import from new services:
 *   OLD: import { getallCustomers } from "./mockData";
 *   NEW: import { DASHBOARD_MOCK_CUSTOMERS } from "./dashboard.service";
 *
 * ✓ Or use the central index:
 *   import { DASHBOARD_MOCK_CUSTOMERS } from "./index";
 *
 * See MOCK_DATA_GUIDE.md for complete documentation
 */

// Re-export from new services for backward compatibility (temporary)
export {
  DASHBOARD_MOCK_CUSTOMERS,
  simulateDelay as delay,
} from "./dashboard.service";
