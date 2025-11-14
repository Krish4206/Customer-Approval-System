# The 4-File Page Pattern Explained

Your project uses a consistent 4-file pattern for every page. This guide explains why and how.

---

## Why 4 Files?

The 4-file pattern separates concerns:

| File | Responsibility | Example |
|------|-----------------|---------|
| `.page.tsx` | **UI/Rendering** | Buttons, forms, layouts |
| `.page.controller.tsx` | **Business Logic** | State, calculations, API calls |
| `.page.style.tsx` | **Styling** | Colors, fonts, animations |
| `.page.type.ts` | **TypeScript Types** | Interfaces, enums |

This separation makes code:
- **Easier to test** (logic separate from UI)
- **Easier to maintain** (find bugs faster)
- **Easier to reuse** (controllers work with different UIs)
- **Easier to scale** (add features without touching old code)

---

## Example: Dashboard Page

### File 1: `dashboard.page.type.ts`
**Purpose: Define TypeScript interfaces**

```typescript
// Defines the shape of data used in this page
export interface DashboardTabType {
  label: string;
  value: "all" | "approved" | "rejected";
}

export interface ApprovalModalState {
  isOpen: boolean;
  customerId: string | null;
}

// This tells TypeScript: "Dashboard uses these types, enforce them"
```

**When to use:**
- Define page-specific interfaces
- Create enum for tab values
- Type function parameters
- Type component props

---

### File 2: `dashboard.page.controller.tsx`
**Purpose: All business logic and state management**

```typescript
import { useState, useEffect } from "react";
import { useCustomerContext } from "../../context/CustomerContext";

// HOOK: Encapsulates all logic for this page
export const useDashboardController = () => {
  // STATE: Data that changes
  const [activeTab, setActiveTab] = useState("all");
  const [approvalModal, setApprovalModal] = useState({ isOpen: false, customerId: null });
  
  // CONTEXT: Global state
  const { customers, approveCustomer } = useCustomerContext();
  
  // EFFECT: Update filtered list when tab changes
  useEffect(() => {
    // Filter customers based on activeTab
    let filtered = customers;
    if (activeTab === "approved") {
      filtered = customers.filter(c => c.status === "approved");
    }
    setFilteredCustomers(filtered);
  }, [activeTab, customers]);
  
  // HANDLERS: Functions that respond to user actions
  const handleApproveClick = (customerId) => {
    setApprovalModal({ isOpen: true, customerId });
  };
  
  const handleApproveConfirm = (customerId) => {
    approveCustomer(customerId);  // Update Context
    setApprovalModal({ isOpen: false, customerId: null });  // Close modal
  };
  
  // RETURN: Everything the component needs
  return {
    activeTab,
    setActiveTab,
    approvalModal,
    setApprovalModal,
    handleApproveClick,
    handleApproveConfirm,
    // ... more state and handlers
  };
};
```

**What goes here:**
- `useState` for page state
- `useEffect` for side effects
- `useCustomerContext()` for global state
- `useNavigate()` for navigation
- Event handlers
- Data transformations
- Calculations

**What NOT to put here:**
- JSX/HTML
- CSS styles
- Component rendering

---

### File 3: `dashboard.page.style.tsx`
**Purpose: All styled components and CSS**

```typescript
import styled from "@emotion/styled";
import { Box, Button } from "@chakra-ui/react";

// STYLED COMPONENT: Reusable styled element
export const DashboardContainer = styled(Box)`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

// STYLED COMPONENT: Card for each customer
export const CustomerCardStyle = styled(Box)`
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  margin-bottom: 12px;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

// STYLED COMPONENT: Status badge colors
export const StatusBadgeStyle = styled(Box)`
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 600;
  
  &.approved {
    background: #c6f6d5;
    color: #22543d;
  }
  
  &.rejected {
    background: #fed7d7;
    color: #742a2a;
  }
  
  &.pending {
    background: #bee3f8;
    color: #2c5282;
  }
`;
```

**Why use Emotion Styled Components?**
- Scoped CSS (no global conflicts)
- JavaScript-based styling (use variables)
- Easier to maintain than separate CSS files
- Works well with Chakra UI

**What goes here:**
- Styled components (with backticks)
- CSS rules and media queries
- Animations with `@keyframes`
- Theme-related styles

**What NOT to put here:**
- JSX/HTML
- Business logic
- Event handlers

---

### File 4: `dashboard.page.tsx`
**Purpose: UI rendering only**

```typescript
import { Box, VStack, Button, Text, Modal } from "@chakra-ui/react";
import { useDashboardController } from "./dashboard.page.controller";
import { DashboardContainer, CustomerCardStyle } from "./dashboard.page.style";
import { DashboardTabType } from "./dashboard.page.type";

// COMPONENT: Pure UI rendering
const DashboardPage = () => {
  // Get all state and handlers from controller
  const {
    activeTab,
    setActiveTab,
    filteredCustomers,
    approvalModal,
    handleApproveClick,
    handleApproveConfirm,
  } = useDashboardController();

  // SUB-COMPONENT: Card for each customer
  const CustomerCard = ({ customer }) => (
    <CustomerCardStyle>
      <Text fontWeight="bold">{customer.name}</Text>
      <Text fontSize="sm">{customer.email}</Text>
      <Button onClick={() => handleApproveClick(customer.id)}>Approve</Button>
    </CustomerCardStyle>
  );

  // MAIN RENDER: UI structure
  return (
    <DashboardContainer>
      <VStack spacing={4}>
        {/* Tab Navigation */}
        <HStack>
          <Button 
            isActive={activeTab === "all"}
            onClick={() => setActiveTab("all")}
          >
            All
          </Button>
          <Button 
            isActive={activeTab === "approved"}
            onClick={() => setActiveTab("approved")}
          >
            Approved
          </Button>
        </HStack>

        {/* Customer List */}
        <VStack>
          {filteredCustomers.map(customer => (
            <CustomerCard key={customer.id} customer={customer} />
          ))}
        </VStack>

        {/* Approval Modal */}
        <Modal isOpen={approvalModal.isOpen} onClose={() => setApprovalModal(false)}>
          <ModalContent>
            <ModalHeader>Confirm Approval</ModalHeader>
            <ModalBody>Are you sure?</ModalBody>
            <ModalFooter>
              <Button onClick={() => handleApproveConfirm(approvalModal.customerId)}>
                Yes
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </VStack>
    </DashboardContainer>
  );
};

export default DashboardPage;
```

**What goes here:**
- Component definition
- JSX/HTML structure
- Chakra UI components
- Component sub-components
- Event handlers (passed from controller)

**What NOT to put here:**
- Business logic (goes in controller)
- Styled components (goes in style file)
- TypeScript type definitions (goes in type file)

---

## Data Flow: How the 4 Files Work Together

```
User clicks button
    ↓
dashboard.page.tsx detects click
    ↓
Calls handler from useDashboardController()
    ↓
dashboard.page.controller.tsx handles logic
    ↓
Updates state or calls Context functions
    ↓
useDashboardController() returns new state
    ↓
dashboard.page.tsx receives new props
    ↓
Component re-renders with dashboard.page.style.tsx styles
    ↓
User sees updated UI
```

---

## How to Create a New Page

Follow this exact pattern:

### Step 1: Create Type File
```typescript
// pages/my-feature/my-feature.page.type.ts
export interface MyFeatureState {
  isLoading: boolean;
}
```

### Step 2: Create Style File
```typescript
// pages/my-feature/my-feature.page.style.tsx
import styled from "@emotion/styled";
import { Box } from "@chakra-ui/react";

export const MyContainer = styled(Box)`
  padding: 20px;
`;
```

### Step 3: Create Controller File
```typescript
// pages/my-feature/my-feature.page.controller.tsx
import { useState } from "react";
import { useCustomerContext } from "../../context/CustomerContext";

export const useMyFeatureController = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { customers } = useCustomerContext();
  
  const handleAction = () => {
    // Logic here
  };
  
  return { isLoading, handleAction };
};
```

### Step 4: Create Component File
```typescript
// pages/my-feature/my-feature.page.tsx
import { Box } from "@chakra-ui/react";
import { useMyFeatureController } from "./my-feature.page.controller";
import { MyContainer } from "./my-feature.page.style";

const MyFeaturePage = () => {
  const { isLoading, handleAction } = useMyFeatureController();
  
  return (
    <MyContainer>
      {/* Your UI here */}
    </MyContainer>
  );
};

export default MyFeaturePage;
```

### Step 5: Add to App.tsx
```typescript
import MyFeaturePage from "./pages/my-feature/my-feature.page";

<Route path="/my-feature" element={<MyFeaturePage />} />
```

---

## Common Mistakes

❌ **Mistake 1**: Putting business logic in .page.tsx
```typescript
// ❌ WRONG - Logic in component
const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const handleApprove = () => {
    // Logic here
  };
  return <div>...</div>;
};

// ✅ RIGHT - Logic in controller
export const useDashboardController = () => {
  const [activeTab, setActiveTab] = useState("all");
  const handleApprove = () => { /* ... */ };
  return { activeTab, handleApprove };
};

const DashboardPage = () => {
  const { activeTab, handleApprove } = useDashboardController();
  return <div>...</div>;
};
```

❌ **Mistake 2**: Putting styles inline in component
```typescript
// ❌ WRONG
<Box sx={{ padding: "20px", borderRadius: "12px" }}>

// ✅ RIGHT
// In .page.style.tsx:
export const MyContainer = styled(Box)`
  padding: 20px;
  border-radius: 12px;
`;

// In .page.tsx:
<MyContainer>
```

❌ **Mistake 3**: Mixing navigation logic in component
```typescript
// ❌ WRONG - Navigation in .page.tsx
const DashboardPage = () => {
  const navigate = useNavigate();
  return <Button onClick={() => navigate("/details")}>Go</Button>;
};

// ✅ RIGHT - Navigation in controller
export const useDashboardController = () => {
  const navigate = useNavigate();
  const handleViewDetails = () => navigate("/details");
  return { handleViewDetails };
};
```

---

## Benefits of This Pattern

### 1. **Easy Testing**
```typescript
// Test the controller separately
test("handleApprove updates customer", () => {
  const { handleApprove } = useDashboardController();
  handleApprove("cust_001");
  // Check that customer was updated
});
```

### 2. **Easy Debugging**
- Error in UI? Look in `.page.tsx`
- Logic bug? Look in `.page.controller.tsx`
- Styling issue? Look in `.page.style.tsx`
- Type error? Look in `.page.type.ts`

### 3. **Easy to Reuse**
```typescript
// Use same controller with different UI
const DashboardPage = () => {
  const controller = useDashboardController();
  return <DashboardUI controller={controller} />;
};

const DashboardMobileUI = () => {
  const controller = useDashboardController();
  return <MobileUI controller={controller} />;
};
```

### 4. **Easy to Extend**
```typescript
// Add new feature without touching existing code
export const useDashboardController = () => {
  // Old code stays same
  
  // New code added
  const [newFeature, setNewFeature] = useState(false);
  const handleNewFeature = () => { /* ... */ };
  
  return {
    // Old returns
    // New returns
    newFeature,
    handleNewFeature,
  };
};
```

---

## Summary

| Aspect | Goes In |
|--------|---------|
| **Types & Interfaces** | `.page.type.ts` |
| **State & Logic** | `.page.controller.tsx` |
| **Styling & CSS** | `.page.style.tsx` |
| **UI & Rendering** | `.page.tsx` |

Each file has **one job**. This makes code clean, testable, and maintainable.

**Remember**: When in doubt, ask "which layer does this belong to?"
- User sees it? → `.page.tsx`
- It looks pretty? → `.page.style.tsx`
- It does something? → `.page.controller.tsx`
- It's a type? → `.page.type.ts`
