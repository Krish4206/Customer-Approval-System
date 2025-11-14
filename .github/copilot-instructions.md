# Customer Approval System - Copilot Instructions

## Project Overview

A full-stack CRUD learning project demonstrating customer approval/rejection workflows with React, TypeScript, Context API, and Chakra UI. This project teaches end-to-end data flow, state management, complex conditional workflows, and multi-page navigation patterns.

## Architecture

### Data Flow Architecture
```
MockData (services/mockData.ts)
    ↓
CustomerContext (React Context API)
    ↓
Page Controllers (business logic)
    ↓
Page Components (UI rendering)
    ↓
User Interactions (state updates, navigation)
```

### Folder Structure & Conventions

**Page Organization** - Each page follows the 4-file pattern:
- `[name].page.tsx` - UI/JSX rendering, component composition
- `[name].page.controller.tsx` - Business logic, hooks, state management, data transformations
- `[name].page.style.tsx` - Styled components, theme-related styles using Chakra UI + Emotion
- `[name].page.type.ts` - TypeScript interfaces, types, enums specific to the page

Example: `src/pages/dashboard/`
- `dashboard.page.tsx` - Dashboard UI with customer cards and tabs
- `dashboard.page.controller.tsx` - useDashboardController hook managing tab state, modals, filtering
- `dashboard.page.style.tsx` - DashboardContainer, CustomerCardStyle, StatusBadgeStyle
- `dashboard.page.type.ts` - DashboardTabType, ApprovalModalState, RejectionModalState

### Key Directories

- **`src/pages/`** - Feature pages (dashboard, customer-details, edit-customer, etc.)
- **`src/services/mockData.ts`** - Mock customer data and service functions
- **`src/context/CustomerContext.tsx`** - Global state management via React Context
- **`src/types/index.ts`** - Shared TypeScript interfaces (Customer, CustomerContextType)

## Critical Workflows & Patterns

### 1. Approval Workflow (Happy Path)
```
Dashboard (All Customers Tab)
  ↓ Click "Approve" button on pending customer
  ↓ Approval Modal opens with verification message
  ↓ User clicks "Yes, Approve"
  ↓ approveCustomer() called in context (updates customer.status to 'approved')
  ↓ Modal closes, customer card updated
  ↓ Redirect to success screen (not yet implemented)
```

**Key Files**: `dashboard.page.tsx` (handleApproveClick), `dashboard.page.controller.tsx` (useDashboardController)

### 2. Rejection Workflow (Decision Tree)
```
Dashboard (All Customers Tab)
  ↓ Click "Reject" button on pending customer
  ↓ Rejection Modal opens with Edit/Reject options
  ↓ User selects:
    A) Edit → Redirect to edit-customer page (same customer ID in URL)
    B) Reject → rejectCustomer() called, rejection count incremented, 
       customer marked with rejectedAt timestamp
  ↓ Rejected customer auto-removes after 24 hours via deleteRejectedCustomers()
```

**Key Files**: `dashboard.page.controller.tsx` (handleRejectClick, handleRejectConfirm), `dashboard.page.tsx` (rejection modal)

### 3. Tab Filtering Pattern
```
State: activeTab = "all" | "approved" | "rejected"
  ↓ useEffect triggered when activeTab or customers change
  ↓ Filter customers array based on status
  ↓ Set filteredCustomers state
  ↓ CustomerCard components re-render with filtered data
```

**Key Code**: `dashboard.page.controller.tsx` lines 25-40

### 4. Data Flow: Context API to Component
```
CustomerContext (global state)
  ↓ useCustomerContext() hook in controller
  ↓ Extract: customers, approveCustomer, rejectCustomer functions
  ↓ Update state on user action
  ↓ Context re-renders all subscribed components
  ↓ Component receives new data, UI updates
```

## Important Implementation Details

### State Management Rules
- All customer data centralized in `CustomerContext`
- Page-level state (activeTab, modals, counts) in controller hooks
- No prop drilling - use context hooks in controllers

### Mock Data Services
- `getallCustomers()` - Returns all customers with status
- `getApprovedCustomers()` - Filter helper
- `getRejectedCustomers()` - Filter helper
- Functions in `src/services/mockData.ts` - Can be swapped with real API calls later

### 24-Hour Rejection Auto-Cleanup
```typescript
// Check rejectedAt timestamp, delete if older than 24h
deleteRejectedCustomers() → filters customers where:
  customer.status === "rejected" AND
  customer.rejectedAt < (now - 24 hours)
```

### Status Badge Colors
- Pending: Blue (`#bee3f8`)
- Approved: Green (`#c6f6d5`)
- Rejected: Red (`#fed7d7`)

## Common Tasks & Where to Find Code

| Task | Location | Key Functions |
|------|----------|---|
| Add new customer property | `src/types/index.ts` Customer interface | Update interface, mock data |
| Change approval/rejection logic | `src/context/CustomerContext.tsx` | approveCustomer, rejectCustomer methods |
| Add new page | Create `src/pages/[feature]/` with 4 files | Follow naming convention |
| Add tab filter | `dashboard.page.controller.tsx` useEffect | Update switch statement in filtering logic |
| Modify mock data | `src/services/mockData.ts` | mockCustomers array, helper functions |
| Style changes | `[name].page.style.tsx` | Emotion styled components, Chakra UI theme |

## Navigation Redirection Pattern

Current setup uses React Router. To add redirections:

```typescript
// In controller
import { useNavigate } from "react-router-dom";
const navigate = useNavigate();

// On action
handleApproveConfirm = () => {
  approveCustomer(id);
  navigate("/approval-success", { state: { customerId: id } });
}
```

**TODO**: Implement Customer Details page, Edit Customer page, Approval Success screen with proper route configuration in `App.tsx`

## TypeScript Conventions

- All customer data typed with `Customer` interface
- Page-specific types in `[name].page.type.ts` files
- Use `const` for components, `interface` for types (not `type`)
- Function parameters explicitly typed (no implicit `any`)

## Build & Development

```bash
npm install          # Install dependencies
npm start            # Dev server on http://localhost:3000
npm run build        # Production build
npm test             # Run tests (if configured)
```

## UI Library: Chakra UI + Emotion

- Chakra UI components: `Box`, `Button`, `Modal`, `HStack`, `VStack`, etc.
- Emotion styled components for custom styling
- All components accept `sx` prop for inline styles
- Color scheme: `colorScheme="blue"` | `"green"` | `"red"` for status

## Next Steps to Complete

1. ✅ Dashboard with CRUD operations (in progress)
2. ⏳ Customer Details page - view individual customer full profile
3. ⏳ Edit Customer page - modify customer information
4. ⏳ Approval Success screen - confirmation after approval
5. ⏳ Implement proper routing between all pages
6. ⏳ Add loading states and error handling
7. ⏳ Implement actual 24-hour auto-delete logic
8. ⏳ Add customer search/filter functionality

## Tips for Learning & Development

- Start with `dashboard.page.tsx` → `dashboard.page.controller.tsx` to understand the pattern
- Trace data flow: Controller hook → Context hook → State update → Component re-render
- Use React DevTools to inspect Context state changes
- Modals and redirections are the core of understanding workflows
- Each new page should follow the exact same 4-file structure for consistency
