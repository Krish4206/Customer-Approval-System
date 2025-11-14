# Mock Data Structure & Organization

## Overview

The mock data is organized **screen-wise** following coding standards. Each screen has dedicated mock data files containing:
- Mock data specific to that screen
- Service functions that simulate API calls
- Validation rules and business logic
- Configuration and constants

## File Organization

```
src/services/
├── dashboard.service.ts           ✓ Dashboard listing data
├── customer-details.service.ts    ✓ Single customer view & history
├── edit-customer.service.ts       ✓ Edit form validation & update
├── approval.service.ts            ✓ Approval workflow & confirmations
├── rejection.service.ts           ✓ Rejection workflow & appeals
├── response.service.ts            ✓ Success/Error message templates
└── index.ts                        ✓ Central export point
```

## Service Files Explained

### 1. `dashboard.service.ts` 📋

**Used by:** Dashboard page

**Contains:**
- `DASHBOARD_MOCK_CUSTOMERS[]` - Initial list of all customers
- `simulateDelay()` - Simulates network latency

**Functions:**
```typescript
// Access mock data
const customers = DASHBOARD_MOCK_CUSTOMERS;

// Simulate API delay
await simulateDelay(500);
```

---

### 2. `customer-details.service.ts` 👤

**Used by:** Customer details page

**Contains:**
- Customer detail fetching logic
- Customer history/audit trail
- Edit permission checking

**Functions:**
```typescript
// Fetch single customer
const customer = await fetchCustomerDetails(customerId, allCustomers);

// Get customer history
const history = await fetchCustomerHistory(customerId);

// Check if customer can be edited
const canEdit = canEditCustomer(customer);
```

---

### 3. `edit-customer.service.ts` ✏️

**Used by:** Edit customer page

**Contains:**
- Form validation rules
- Data validation logic
- Email uniqueness checking
- Update operations

**Functions:**
```typescript
// Validate form data
const validation = validateCustomerData(formData);

// Save changes
const updated = await saveCustomerChanges(customer, updatedData);

// Check email
const isUnique = await checkEmailUniqueness(email);
```

**Validation Rules:**
```typescript
{
  name: { minLength: 3, maxLength: 50, pattern: /^[a-zA-Z\s]*$/ },
  email: { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  phone: { pattern: /^[+]?[(]?[0-9]{1,3}.../ },
  address: { minLength: 5, maxLength: 100 },
  city: { minLength: 2, maxLength: 50 }
}
```

---

### 4. `approval.service.ts` ✅

**Used by:** Approval workflow & success page

**Contains:**
- Approval confirmation messages
- Timeline/steps in approval
- Required documents
- Notification templates

**Functions:**
```typescript
// Approve customer
const result = await approveCustomerAPI(customerId);

// Send notifications
const notifications = await sendApprovalNotification(customer);

// Get approval timeline
const steps = getApprovalTimeline();
```

**Messages:**
```typescript
{
  DEFAULT: "Customer has been successfully approved and activated.",
  PREMIUM: "Premium customer has been activated with full access.",
  STANDARD: "Standard customer has been activated with limited features."
}
```

---

### 5. `rejection.service.ts` ❌

**Used by:** Rejection workflow & rejection details page

**Contains:**
- Rejection reasons
- Appeal reasons
- Auto-delete timing
- Reactivation logic

**Functions:**
```typescript
// Reject customer
const result = await rejectCustomerAPI(customerId, reason);

// Send rejection notification
const notification = await sendRejectionNotification(customer, reason);

// Calculate auto-delete time (24 hours)
const deleteAt = calculateAutoDeleteTime(rejectedAt);

// Check if can restore
const restorable = canRestoreCustomer(rejectedAt);
```

**Rejection Reasons:**
```typescript
[
  { id: "reason_1", title: "Document Verification Failed" },
  { id: "reason_2", title: "Credit Score Below Threshold" },
  { id: "reason_3", title: "Compliance Issue" },
  { id: "reason_4", title: "Incomplete Information" },
  { id: "reason_5", title: "Manual Review Required" }
]
```

---

### 6. `response.service.ts` 📊

**Used by:** Success, error, and confirmation pages

**Contains:**
- Success message templates
- Error message templates
- Animation configurations
- Error logging & retry logic

**Functions:**
```typescript
// Simulate success/failure
const result = await simulateOperationResult(true, 1000);

// Log errors (for debugging)
await logError("ERROR_CODE", "Error message", { context });

// Retry with backoff
const result = await retryWithExponentialBackoff(operation, 3);
```

**Success Messages:**
```typescript
{
  APPROVAL: {
    title: "Approval Successful!",
    mainMessage: "Customer has been successfully approved...",
    actionButton: "Back to Dashboard"
  },
  EDIT: { ... },
  REJECTION: { ... }
}
```

**Error Messages:**
```typescript
{
  CUSTOMER_NOT_FOUND: { code: 404, message: "..." },
  INVALID_OPERATION: { code: 400, message: "..." },
  NETWORK_ERROR: { code: 500, message: "..." },
  UNAUTHORIZED: { code: 401, message: "..." },
  VALIDATION_ERROR: { code: 422, message: "..." }
}
```

---

### 7. `index.ts` 📦

**Purpose:** Central export point for all services

**Usage:**
```typescript
// Instead of importing from individual files:
import { validateCustomerData } from "../services/edit-customer.service";

// Just import from services:
import { validateCustomerData } from "../services";
```

---

## How to Use in Controllers

### Example: Dashboard Controller

```typescript
import { DASHBOARD_MOCK_CUSTOMERS, simulateDelay } from "../services";
import { useCustomerContext } from "../context/CustomerContext";

export const useDashboardController = () => {
  const { customers } = useCustomerContext();
  
  useEffect(() => {
    // In production: fetch from API
    // For now: use mock data
    const initializeData = async () => {
      await simulateDelay(300);
      // Data already in Context from CustomerContext
    };
    initializeData();
  }, []);
  
  return { /* state and handlers */ };
};
```

### Example: Edit Customer Controller

```typescript
import { validateCustomerData, saveCustomerChanges } from "../services";
import { useCustomerContext } from "../context/CustomerContext";

export const useEditCustomerController = () => {
  const { updateCustomer } = useCustomerContext();
  
  const handleSave = async () => {
    // Validate
    const validation = validateCustomerData(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    
    // Save
    const updated = await saveCustomerChanges(customer, formData);
    updateCustomer(updated);
  };
  
  return { handleSave, /* ... */ };
};
```

### Example: Approval Flow

```typescript
import { approveCustomerAPI, sendApprovalNotification, APPROVAL_MESSAGES } from "../services";

const handleApprove = async () => {
  try {
    // Call mock approval API
    const result = await approveCustomerAPI(customerId);
    
    // Send notification
    await sendApprovalNotification(customer);
    
    // Update context
    approveCustomer(customerId);
    
    // Show success message
    showMessage(APPROVAL_MESSAGES.DEFAULT);
    
    // Navigate
    navigate("/approval-success", { state: { customerId } });
  } catch (error) {
    // Handle error
  }
};
```

---

## Coding Standards Applied

### ✅ What's Correct

1. **Separation of Concerns**
   - Services handle data & logic
   - Controllers handle state
   - Components handle UI only

2. **Naming Conventions**
   - Service files: `{feature}.service.ts`
   - Constants: `UPPER_CASE`
   - Functions: `camelCase`
   - Types: `PascalCase`

3. **TypeScript Usage**
   - All functions typed
   - Return types specified
   - Error handling with try-catch

4. **Documentation**
   - JSDoc comments for functions
   - Clear purpose statements
   - Usage examples

5. **Error Handling**
   - Validation before operations
   - Meaningful error messages
   - Retry logic with backoff

6. **Reusability**
   - Mock data exported as constants
   - Functions generic and testable
   - Shared utilities in response.service.ts

### ❌ What to Avoid

1. ❌ Mixing UI and logic
2. ❌ Hardcoded values in components
3. ❌ No error validation
4. ❌ Missing type annotations
5. ❌ Monolithic service files
6. ❌ No separation by feature

---

## Extending the System

### Adding New Screen Data

When creating a new page/screen:

1. **Create new service file** `{feature}.service.ts`
2. **Export from** `services/index.ts`
3. **Use in controller** via centralized imports
4. **Follow naming** conventions
5. **Add JSDoc** comments

Example:
```typescript
// src/services/reporting.service.ts
/**
 * REPORTING MOCK DATA
 * Used for: Reports page
 */

export const getReportData = async () => { /* ... */ };
export const REPORT_TEMPLATES = { /* ... */ };

// Export from index.ts
export { getReportData, REPORT_TEMPLATES } from "./reporting.service";

// Use in controller
import { getReportData } from "../services";
```

---

## Benefits of This Structure

| Benefit | How |
|---------|-----|
| **Easy to test** | Mock functions can be unit tested |
| **Easy to update** | Change mock data in one place |
| **Easy to migrate** | Replace service functions with real API calls |
| **Easy to maintain** | Clear organization by feature |
| **Easy to understand** | Documentation and JSDoc comments |
| **Type safe** | Full TypeScript support |
| **Scalable** | New services follow same pattern |

---

## Migration to Real API

To replace mock services with real API calls:

### Current (Mock)
```typescript
export const approveCustomerAPI = async (customerId: string) => {
  await simulateDelay(500);
  return { success: true, message: "Approved" };
};
```

### Future (Real API)
```typescript
export const approveCustomerAPI = async (customerId: string) => {
  const response = await fetch(`/api/customers/${customerId}/approve`, {
    method: 'POST',
  });
  return response.json();
};
```

The rest of your code doesn't change! 🎉

---

## Quick Reference

| Screen | Service File | Key Functions |
|--------|--------------|---|
| Dashboard | `dashboard.service.ts` | `DASHBOARD_MOCK_CUSTOMERS`, `simulateDelay` |
| Customer Details | `customer-details.service.ts` | `fetchCustomerDetails`, `canEditCustomer` |
| Edit Customer | `edit-customer.service.ts` | `validateCustomerData`, `saveCustomerChanges` |
| Approval Flow | `approval.service.ts` | `approveCustomerAPI`, `getApprovalTimeline` |
| Rejection Flow | `rejection.service.ts` | `rejectCustomerAPI`, `calculateAutoDeleteTime` |
| Success/Error | `response.service.ts` | `SUCCESS_MESSAGES`, `ERROR_MESSAGES`, `logError` |

---

## Notes

- All services use `simulateDelay()` to mimic network latency
- Mock data is realistic but not extensive
- Services are designed to be easy to extend
- All functions have TypeScript types
- Documentation is thorough and practical
