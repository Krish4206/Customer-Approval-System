# Complete Redirection Flow Guide

## Project Overview

You now have a complete CRUD + Redirection learning project with 6 pages and full navigation flows. This document explains all the redirection patterns and how data flows through your application.

---

## Navigation Architecture

### Routes in App.tsx

```typescript
/                    → Dashboard (List all/approved/rejected customers)
/customer-details    → View single customer details
/edit-customer       → Edit customer information
/approval-success    → Confirmation after approval
/rejection-details   → Confirmation after rejection
/error               → Error fallback page
```

### How Routes Work in React Router

Each route receives **state** through navigation:

```typescript
navigate("/customer-details", { state: { customerId: customer.id } });
```

The receiving page reads the state:

```typescript
const location = useLocation();
const customerId = (location.state as any)?.customerId;
```

---

## Complete Workflow Flows

### **Flow 1: Approval Workflow (Happy Path)**

```
Dashboard
  ↓ Click "Approve" button on pending customer
  ↓ handleApproveClick() triggered
  ↓ Approval Modal opens (verification popup)
    - Message: "Please make sure provided user is verified successfully"
    - Buttons: "No" | "Yes, Approve"
  ↓ User clicks "Yes, Approve"
  ↓ handleApproveConfirm() called
    - approveCustomer(customerId) → updates Context state
    - customer.status = "approved"
    - Modal closes
    - Wait 500ms
  ↓ Navigate to "/approval-success"
    - Pass state: { customerId }
  ↓ Approval Success Page
    - Shows ✓ CheckCircleIcon
    - Green success message
    - Displays customer name and email
    - Button: "Back to Dashboard"
  ↓ Click "Back to Dashboard"
    - Navigate to "/"
    - Set tab to "approved"
  ↓ Dashboard updates
    - Customer now appears in "Approved" tab
```

**Files Involved:**
- `dashboard.page.tsx` → handleApproveClick, handleApproveConfirm
- `dashboard.page.controller.tsx` → State management
- `customer-details.page.tsx` → Alternative approval entry
- `approval-success.page.tsx` → Success screen
- `CustomerContext.tsx` → Global state update

---

### **Flow 2: Rejection Workflow (Edit or Reject Decision Tree)**

```
Dashboard
  ↓ Click "Reject" button on pending customer
  ↓ handleRejectClick() triggered
  ↓ Rejection Modal opens with options
    - Button 1: "Edit" → Edit & Resubmit
    - Button 2: "Reject" → Confirm rejection
  
  ════════════════════════════════════════
  │ BRANCH A: User clicks "Edit"          │
  ════════════════════════════════════════
  ↓ handleRejectWithEdit() called
  ↓ Navigate to "/edit-customer"
    - Pass state: { customerId }
  ↓ Edit Customer Page
    - Load customer data from Context
    - Form fields: Name, Email, Phone, Address, City
    - Buttons: "Cancel" | "Save Changes"
  ↓ User modifies data and clicks "Save Changes"
    - handleSave() called
    - updateCustomer(updatedCustomer) → Context update
    - Wait 500ms
  ↓ Navigate to "/customer-details"
    - Pass state: { customerId }
  ↓ Customer Details Page
    - Shows updated customer information
    - Status still "pending"
    - Shows full details
    - Buttons: "Approve" | "Reject"
  ↓ User can now approve or reject again

  ════════════════════════════════════════
  │ BRANCH B: User clicks "Reject"        │
  ════════════════════════════════════════
  ↓ handleRejectConfirm() called
  ↓ rejectCustomer(customerId) called
    - customer.status = "rejected"
    - customer.rejectedAt = new Date()
    - Rejection count incremented
    - Context state updated
  ↓ Modal closes
  ↓ Navigate to "/rejection-details"
    - Pass state: { customerId }
  ↓ Rejection Details Page
    - Shows ✗ CloseIcon in red
    - Red rejection message
    - Warning: "This record will be auto-deleted after 24 hours"
    - Button: "Back to Dashboard"
  ↓ Click "Back to Dashboard"
    - Navigate to "/"
    - Set tab to "rejected"
  ↓ Dashboard updates
    - Customer now appears in "Rejected" tab
    - Will auto-delete after 24 hours
```

**Files Involved:**
- `dashboard.page.tsx` → handleRejectClick, handleRejectConfirm
- `dashboard.page.controller.tsx` → Rejection state
- `edit-customer.page.tsx` → Edit form
- `edit-customer.page.controller.tsx` → Form logic
- `rejection-details.page.tsx` → Rejection confirmation
- `CustomerContext.tsx` → Status update

---

### **Flow 3: View Customer Details (Alternative Entry to Approval/Rejection)**

```
Dashboard
  ↓ Click "View Details" button on any customer
  ↓ Navigate to "/customer-details"
    - Pass state: { customerId }
  ↓ Customer Details Page
    - Load customer from Context using customerId
    - Show full profile: Name, Email, Phone, Address, City, Status
    - Show created date and rejected date (if applicable)
    - Buttons (only for pending):
      - "Approve" → Opens verification modal
      - "Reject" → Opens edit/reject modal
    - Top button: "Back" → Navigate back to dashboard
  
  ↓ From here:
    - Click "Approve" → Same as Flow 1 from here
    - Click "Reject" → Same as Flow 2 from here
    - Click "Back" → Return to dashboard
```

**Files Involved:**
- `customer-details.page.tsx` → Full details view
- `customer-details.page.controller.tsx` → Detail logic
- Shares modals with dashboard flows

---

## Data Flow Deep Dive

### How Data Flows Through the App

```
┌─────────────────────────────────────────────────────────────┐
│                    Context API Store                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  customers: Customer[]                               │   │
│  │  Functions:                                          │   │
│  │  - approveCustomer(id) → updates status to "approved"   │   │
│  │  - rejectCustomer(id) → updates status to "rejected"    │   │
│  │  - updateCustomer(customer) → replaces whole customer   │   │
│  │  - getCustomerById(id) → returns single customer    │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                             ↑
                 ┌───────────┴────────────┐
                 │                        │
        ┌────────┴─────────┐     ┌────────┴─────────┐
        │  Page Controller │     │  useContext Hook │
        │  (uses these     │     │  subscribes to   │
        │   functions)     │     │  state changes   │
        └────────┬─────────┘     └────────┬─────────┘
                 │                        │
        ┌────────┴─────────┐     ┌────────┴─────────┐
        │  handleApprove() │     │ Customer re-     │
        │  handleReject()  │     │ renders with     │
        │  handleEdit()    │     │ new data         │
        └────────┬─────────┘     └────────┬─────────┘
                 │                        │
        ┌────────┴─────────┐     ┌────────┴─────────┐
        │  User clicks     │     │ UI updates       │
        │  button/form     │     │ instantly        │
        └────────┬─────────┘     └──────────────────┘
                 │
        ┌────────┴─────────┐
        │ Update Context   │
        │ state changes    │
        └──────────────────┘
```

### Example: Approval Flow Data Update

```typescript
// 1. User clicks "Yes, Approve" button
handleApproveConfirm(customerId);

// 2. Call context function
approveCustomer(customerId);

// 3. In Context:
const updated = customers.map((c) => 
  c.id === customerId 
    ? { ...c, status: "approved" } 
    : c
);
setCustomersState(updated);

// 4. All components subscribing to context re-render:
const { customers } = useCustomerContext();
// components that render customers list now show updated status

// 5. Navigate to success page
navigate("/approval-success", { state: { customerId } });

// 6. Success page displays the updated customer
const customer = getCustomerById(customerId); // Now has status: "approved"
```

---

## Key Code Patterns You Should Learn

### Pattern 1: useNavigate Hook for Redirection

```typescript
import { useNavigate } from "react-router-dom";

const navigate = useNavigate();

// Simple navigation
navigate("/");

// Navigation with state
navigate("/customer-details", { state: { customerId: customer.id } });

// Go back
navigate(-1);
```

### Pattern 2: useLocation Hook for Receiving State

```typescript
import { useLocation } from "react-router-dom";

const location = useLocation();
const customerId = (location.state as any)?.customerId;

// Or using better typing:
interface LocationState {
  customerId: string;
}
const customerId = (location.state as LocationState)?.customerId;
```

### Pattern 3: Controller Hook Pattern

```typescript
// dashboard.page.controller.tsx
export const useDashboardController = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [approvalModal, setApprovalModal] = useState(false);
  const { approveCustomer } = useCustomerContext();
  
  const handleApprove = (customerId) => {
    approveCustomer(customerId);
    // Handle navigation, modals, etc.
  };
  
  return {
    activeTab,
    setActiveTab,
    handleApprove,
    // ... other state and functions
  };
};

// dashboard.page.tsx
const DashboardPage = () => {
  const controller = useDashboardController();
  // Use controller.activeTab, controller.handleApprove, etc.
};
```

### Pattern 4: Context Hook for State Management

```typescript
const { customers, approveCustomer, updateCustomer } = useCustomerContext();

// When you call context functions, all subscribed components re-render
approveCustomer(customerId);
```

---

## File Structure Summary

```
src/
├── pages/
│   ├── dashboard/
│   │   ├── dashboard.page.tsx           ← Main list view, entry point
│   │   ├── dashboard.page.controller.tsx ← Tab & modal state
│   │   ├── dashboard.page.style.tsx      ← Styled components
│   │   └── dashboard.page.type.ts        ← TypeScript interfaces
│   │
│   ├── customer-details/
│   │   ├── customer-details.page.tsx     ← Fetch & display single customer
│   │   ├── customer-details.page.controller.tsx ← Detail & modal logic
│   │   ├── customer-details.page.style.tsx
│   │   └── customer-details.page.type.ts
│   │
│   ├── edit-customer/
│   │   ├── edit-customer.page.tsx        ← Form to edit customer
│   │   ├── edit-customer.page.controller.tsx ← Form state & save logic
│   │   ├── edit-customer.page.style.tsx
│   │   └── edit-customer.page.type.ts
│   │
│   ├── approval-success/
│   │   ├── approval-success.page.tsx     ← Success confirmation
│   │   ├── approval-success.page.controller.tsx
│   │   └── approval-success.page.style.tsx
│   │
│   ├── rejection-details/
│   │   ├── rejection-details.page.tsx    ← Rejection confirmation
│   │   ├── rejection-details.page.controller.tsx
│   │   └── rejection-details.page.style.tsx
│   │
│   └── error/
│       ├── error.page.tsx                ← Error fallback
│       ├── error.page.controller.tsx
│       └── error.page.style.tsx
│
├── context/
│   └── CustomerContext.tsx               ← Global state: customers, functions
│
├── services/
│   └── mockData.ts                       ← Mock customer data & helpers
│
├── types/
│   └── index.ts                          ← Customer interface, types
│
├── App.tsx                               ← Routes configuration
└── index.tsx                             ← Entry point
```

---

## Learning Checklist

- [ ] Understand `useNavigate()` for redirects
- [ ] Understand `useLocation()` for receiving state
- [ ] Trace approval flow: Dashboard → Modal → Success → Dashboard
- [ ] Trace rejection flow: Dashboard → Modal → (Edit OR Reject) → Rejection Details
- [ ] Understand Context API subscriptions and updates
- [ ] Understand how state flows: Controller → Context → UI
- [ ] Learn the 4-file page structure pattern
- [ ] Test all navigation paths manually
- [ ] Modify a page and see how it renders
- [ ] Add a new field to Customer and track it through flows

---

## Next Steps to Extend

1. **Add Search/Filter**: In dashboard, add input to filter by name/email
2. **Add Sorting**: Sort customers by name, date, status
3. **Add Pagination**: Show 10 customers per page
4. **Add Loading States**: Show spinners during operations
5. **Add Error Handling**: Catch errors and redirect to error page
6. **Add Form Validation**: Validate edit form before save
7. **Connect Real API**: Replace mockData with actual backend calls
8. **Add Delete Confirmation**: Ask before deleting rejected customers
9. **Add Bulk Actions**: Approve/reject multiple customers at once
10. **Add Export**: Export customer list to CSV

---

## Quick Reference: Navigation Commands

| Action | Code |
|--------|------|
| Go to dashboard | `navigate("/")` |
| View customer | `navigate("/customer-details", { state: { customerId } })` |
| Edit customer | `navigate("/edit-customer", { state: { customerId } })` |
| After approval | `navigate("/approval-success", { state: { customerId } })` |
| After rejection | `navigate("/rejection-details", { state: { customerId } })` |
| Go back | `navigate(-1)` |
| Go home | `navigate("/")` |

---

## Troubleshooting Navigation

**Customer not found on details page?**
- Check that `customerId` is being passed in state: `{ state: { customerId } }`
- Verify customer ID exists in mockData

**Data not updating after approve/reject?**
- Ensure you're using `useCustomerContext()` hook
- Check that the component is re-rendering
- Verify Context function is being called

**Navigation not working?**
- Make sure route exists in `App.tsx`
- Check URL path matches route exactly
- Verify `useNavigate()` is called inside a Router component

---

## Important: Why This Pattern Works

1. **Separation of Concerns**: Logic in controller, UI in component
2. **Reusability**: Controllers can be used by multiple components
3. **Testability**: Controllers are easy to unit test
4. **Scalability**: Easy to add new pages with same pattern
5. **Type Safety**: TypeScript prevents errors
6. **Performance**: Context only re-renders subscribed components
7. **State Management**: Central Context avoids prop drilling
8. **Navigation**: React Router handles all URL management
