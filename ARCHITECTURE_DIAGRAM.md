# Project Architecture Diagram

## Complete Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    🎯 CUSTOMER APPROVAL SYSTEM                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                         📱 UI LAYER                                      │
│                                                                          │
│  ┌───────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │
│  │ Dashboard     │  │ Customer     │  │ Edit         │  │ Approval   │ │
│  │ Page          │  │ Details      │  │ Customer     │  │ Success    │ │
│  │               │  │ Page         │  │ Page         │  │ Page       │ │
│  └───────┬───────┘  └──────┬───────┘  └──────┬───────┘  └────┬───────┘ │
│          │                 │                  │               │         │
│  ┌───────────────┐  ┌──────────────┐  ┌──────────────┐               │ │
│  │ Rejection     │  │ Error        │  │ (& more...)  │               │ │
│  │ Details       │  │ Page         │  │              │               │ │
│  └───────┬───────┘  └──────┬───────┘  └──────┬───────┘               │ │
│          │                 │                  │ All use same pattern  │ │
│          └─────────────────┼──────────────────┴──────────────────────┘ │
└─────────────────────────────┬──────────────────────────────────────────┘
                              │
                              ↓
┌─────────────────────────────────────────────────────────────────────────┐
│              🎮 CONTROLLER LAYER (Business Logic)                       │
│                                                                          │
│  useDashboardController()                                               │
│  ├─ State: activeTab, filteredCustomers, modals                         │
│  ├─ Functions: handleApprove, handleReject, handleEdit                  │
│  └─ Uses: useCustomerContext(), services                                │
│                                                                          │
│  useEditCustomerController()                                            │
│  ├─ State: formData, errors, isSaving                                   │
│  ├─ Functions: handleInputChange, handleSave                            │
│  └─ Uses: validateCustomerData(), saveCustomerChanges()                 │
│                                                                          │
│  useCustomerDetailsController()                                         │
│  ├─ State: customer, modals                                             │
│  ├─ Functions: handleApprove, handleReject, handleEdit                  │
│  └─ Uses: approveCustomerAPI(), rejectCustomerAPI()                     │
│                                                                          │
│  useApprovalSuccessController()                                         │
│  ├─ State: customer                                                     │
│  ├─ Functions: handleBackToDashboard                                    │
│  └─ Uses: getCustomerById()                                             │
│                                                                          │
│  useErrorPageController()                                               │
│  ├─ Functions: handleGoHome, handleGoBack                               │
│  └─ Uses: useNavigate()                                                 │
└─────────────────────────────┬──────────────────────────────────────────┘
                              │
                              ↓
┌─────────────────────────────────────────────────────────────────────────┐
│            🗂️ SERVICE LAYER (Mock Data & Functions)                     │
│                                                                          │
│  ┌─ dashboard.service.ts                                                │
│  │  ├─ DASHBOARD_MOCK_CUSTOMERS (5 customers)                           │
│  │  └─ simulateDelay()                                                  │
│  │                                                                       │
│  ├─ customer-details.service.ts                                         │
│  │  ├─ fetchCustomerDetails()                                           │
│  │  ├─ fetchCustomerHistory()                                           │
│  │  └─ canEditCustomer()                                                │
│  │                                                                       │
│  ├─ edit-customer.service.ts                                            │
│  │  ├─ EDIT_VALIDATION_RULES                                            │
│  │  ├─ validateCustomerData()                                           │
│  │  ├─ saveCustomerChanges()                                            │
│  │  └─ checkEmailUniqueness()                                           │
│  │                                                                       │
│  ├─ approval.service.ts                                                 │
│  │  ├─ APPROVAL_MESSAGES                                                │
│  │  ├─ approveCustomerAPI()                                             │
│  │  ├─ sendApprovalNotification()                                       │
│  │  ├─ getApprovalTimeline()                                            │
│  │  └─ REQUIRED_DOCUMENTS                                               │
│  │                                                                       │
│  ├─ rejection.service.ts                                                │
│  │  ├─ REJECTION_REASONS                                                │
│  │  ├─ REJECTION_MESSAGES                                               │
│  │  ├─ rejectCustomerAPI()                                              │
│  │  ├─ calculateAutoDeleteTime()                                        │
│  │  ├─ canRestoreCustomer()                                             │
│  │  └─ APPEAL_REASONS                                                   │
│  │                                                                       │
│  ├─ response.service.ts                                                 │
│  │  ├─ SUCCESS_MESSAGES                                                 │
│  │  ├─ ERROR_MESSAGES                                                   │
│  │  ├─ logError()                                                       │
│  │  └─ retryWithExponentialBackoff()                                    │
│  │                                                                       │
│  └─ index.ts (Central Exports)                                          │
└─────────────────────────────┬──────────────────────────────────────────┘
                              │
                              ↓
┌─────────────────────────────────────────────────────────────────────────┐
│          🌍 CONTEXT API LAYER (Global State Management)                 │
│                                                                          │
│  CustomerContext                                                         │
│  ├─ State: customers[]                                                  │
│  ├─ Functions:                                                          │
│  │  ├─ approveCustomer(id)  → status = "approved"                       │
│  │  ├─ rejectCustomer(id)   → status = "rejected"                       │
│  │  ├─ updateCustomer(data) → replace whole customer                    │
│  │  └─ getCustomerById(id)  → return single customer                    │
│  └─ Initial Data: DASHBOARD_MOCK_CUSTOMERS                              │
│                                                                          │
│  Subscriptions (Components that listen for changes):                     │
│  ├─ Dashboard (filters list)                                            │
│  ├─ Customer Details (updates display)                                  │
│  ├─ Edit Customer (loads data)                                          │
│  └─ All modals (confirmation updates)                                   │
└─────────────────────────────┬──────────────────────────────────────────┘
                              │
                              ↓
┌─────────────────────────────────────────────────────────────────────────┐
│         📊 DATA LAYER (Mock Data - Ready for API Migration)             │
│                                                                          │
│  DASHBOARD_MOCK_CUSTOMERS = [                                           │
│    { id: "cust_001", name: "Rajesh Kumar", status: "pending", ... },    │
│    { id: "cust_002", name: "Priya Singh", status: "pending", ... },     │
│    { id: "cust_003", name: "Amit Patel", status: "approved", ... },     │
│    { id: "cust_004", name: "Neha Verma", status: "rejected", ... },     │
│    { id: "cust_005", name: "Vikram Sharma", status: "pending", ... }    │
│  ]                                                                        │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Complete User Workflow Diagram

```
START: Dashboard
  │
  ├─────────────────────────┬──────────────────────────┐
  │                         │                          │
  ▼                         ▼                          ▼
Click All/Tab        Click View Details        Navigate Tabs
  │                         │                          │
  ▼                         ▼                          ▼
Filter List          Customer Details Page     Update filteredList
  │                         │                          │
  ├─────────────┬─────────┬─┴─┬──────────────┐
  │             │         │   │              │
  ▼             ▼         ▼   ▼              ▼
View All    Approve    Reject Edit        Back to
Details     Button     Button  Button      Dashboard
  │             │         │      │              │
  ▼             ▼         ▼      ▼              ▼
Open Modal  Modal Opens Modal   Edit Form    Go to /
  │          Verification Edit/Reject                │
  │              │         │      │                  │
  ▼              ▼         ▼      ▼                  ▼
Yes/No      Yes→Approve Edit→Form Save→Details
  │             │           │         │
  ▼             ▼           ▼         ▼
Modal      Success Modal  Redirect  Redirect to
Closes     Closes        to Success Edit Page
  │             │           │       │
  ▼             ▼           ▼       ▼
               Success    Navigate  Form Fill
               Page       /approval │
               │          -success  Save Data
               │          │         │
               ▼          ▼         ▼
          Back to     Back to    Success!
          Dashboard   Dashboard  Redirect
               │          │     to Details
               ▼          ▼
            Updated
            Status
```

---

## Request-Response Flow

```
┌─────────────┐
│ User Action │
└──────┬──────┘
       │ (click button)
       ▼
┌──────────────────────┐
│ Component Handler    │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────────────┐
│ Controller Function          │
│ (e.g., handleApprove)        │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Validation Layer                 │
│ (validateCustomerData)           │
└──────┬───────────────────────────┘
       │ isValid?
       ├─ NO → Show Errors
       │
       ▼ YES
┌──────────────────────────────────┐
│ Service API Call                 │
│ (approveCustomerAPI)             │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Simulate Delay                   │
│ (simulateDelay + fake API)       │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Return Result                        │
│ { success: true/false, message }     │
└──────┬───────────────────────────────┘
       │
       ├─ ERROR → Log & Show Error
       │          (logError)
       │
       ▼ SUCCESS
┌──────────────────────────────────┐
│ Update Context API               │
│ (approveCustomer, etc)           │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Send Notification                │
│ (sendApprovalNotification)       │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Navigate to Next Page            │
│ (navigate("/approval-success"))  │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Show Success Page                │
│ with updated data                │
└──────────────────────────────────┘
```

---

## File Import Dependencies

```
dashboard.page.tsx
  ├─ imports from dashboard.page.controller
  ├─ imports from dashboard.page.style
  ├─ imports from services (DASHBOARD_MOCK_CUSTOMERS, simulateDelay)
  ├─ imports from context (useCustomerContext)
  └─ imports from types (Customer interface)

edit-customer.page.tsx
  ├─ imports from edit-customer.page.controller
  ├─ imports from edit-customer.page.style
  ├─ imports from services (validateCustomerData, saveCustomerChanges)
  ├─ imports from context (useCustomerContext)
  └─ imports from types (Customer, EditFormData)

approval-success.page.tsx
  ├─ imports from approval-success.page.controller
  ├─ imports from approval-success.page.style
  ├─ imports from services (SUCCESS_MESSAGES)
  ├─ imports from context (useCustomerContext)
  └─ imports from types (Customer)

All Controllers
  ├─ use React hooks (useState, useEffect)
  ├─ use React Router (useNavigate, useParams, useLocation)
  ├─ use Context (useCustomerContext)
  └─ use Services (from services/index)
```

---

## State Management Flow

```
Global State (Context)
  └─ customers: Customer[]
       ├─ Filter: pending customers → Dashboard
       ├─ Filter: approved customers → Approved Tab
       ├─ Filter: rejected customers → Rejected Tab
       ├─ Get single: getCustomerById() → Details Page
       └─ Update: approveCustomer/rejectCustomer → All pages

Local State (Controllers)
  ├─ Dashboard:
  │  ├─ activeTab (all/approved/rejected)
  │  ├─ filteredCustomers (based on tab)
  │  ├─ approvalModal (open/close)
  │  └─ rejectionModal (open/close)
  │
  ├─ Edit Customer:
  │  ├─ formData (name, email, phone, address, city)
  │  ├─ errors (validation errors)
  │  └─ isSaving (loading state)
  │
  ├─ Customer Details:
  │  ├─ customer (single customer data)
  │  ├─ approvalModal
  │  ├─ rejectionModal
  │  └─ loading
  │
  └─ Success Pages:
     ├─ customer (for confirmation display)
     └─ message (success/error message)
```

---

## Technology Stack

```
Frontend Framework
  └─ React 18+
     ├─ Hooks (useState, useEffect, useContext)
     ├─ Context API (State Management)
     ├─ React Router (Navigation)
     └─ JSX (UI Rendering)

Language
  └─ TypeScript 5+
     ├─ Interfaces (Type Definitions)
     ├─ Type Safety (Compile Time Errors)
     └─ Generic Types (Reusable)

UI Library
  └─ Chakra UI
     ├─ Components (Button, Modal, Form)
     ├─ Styling System
     └─ Responsive Design

Styling
  └─ Emotion (CSS-in-JS)
     ├─ Styled Components
     ├─ CSS Variables
     └─ Theme Support

Mock Data
  └─ TypeScript Objects
     ├─ MOCK_CUSTOMERS Array
     ├─ Validation Rules
     ├─ Message Templates
     └─ Configuration Objects
```

---

## Production Migration Path

```
CURRENT (Mock Data)
  │
  ├─ Services use: simulateDelay() + mock arrays
  ├─ No real API calls
  └─ Perfect for development

    ↓ (Simple Find & Replace)

PRODUCTION (Real API)
  │
  ├─ Services use: fetch() + real endpoints
  ├─ Replace: simulateDelay → actual network call
  ├─ Replace: mockData → API response
  └─ Add: Error handling + retry logic

Key: Service functions don't change signature!
     Controllers use them the exact same way!
     No rewrite needed in UI components!
```

---

## Summary

✅ **Well-Organized:** Screen-wise service files
✅ **Type-Safe:** Full TypeScript coverage
✅ **Documented:** Every function has JSDoc
✅ **Testable:** Independent service functions
✅ **Maintainable:** Clear separation of concerns
✅ **Scalable:** Easy to add new screens
✅ **Production-Ready:** Easy migration path

**This architecture follows SOLID principles and production coding standards!** 🚀
