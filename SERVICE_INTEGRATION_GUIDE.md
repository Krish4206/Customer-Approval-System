# Service Integration & Usage Guide

## Quick Start

### 1. Import Services

```typescript
// Option A: Import specific service
import { validateCustomerData, saveCustomerChanges } from "../services/edit-customer.service";

// Option B: Import from index (recommended)
import { 
  validateCustomerData, 
  saveCustomerChanges,
  DASHBOARD_MOCK_CUSTOMERS 
} from "../services";
```

### 2. Use in Controllers

```typescript
// dashboard.page.controller.tsx
import { DASHBOARD_MOCK_CUSTOMERS, simulateDelay } from "../services";

export const useDashboardController = () => {
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  
  useEffect(() => {
    // Access mock data
    setFilteredCustomers(DASHBOARD_MOCK_CUSTOMERS);
  }, []);
  
  return { filteredCustomers };
};
```

---

## Complete Usage Examples

### Example 1: Dashboard Controller

```typescript
// src/pages/dashboard/dashboard.page.controller.tsx
import { useState, useEffect } from "react";
import { DASHBOARD_MOCK_CUSTOMERS, simulateDelay } from "../../services";
import { useCustomerContext } from "../../context/CustomerContext";
import { Customer } from "../../types/index";

export const useDashboardController = () => {
  const { customers, approveCustomer, rejectCustomer } = useCustomerContext();
  const [activeTab, setActiveTab] = useState<"all" | "approved" | "rejected">("all");
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Initialize with mock data
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      // Simulate network delay
      await simulateDelay(300);
      setIsLoading(false);
    };
    loadData();
  }, []);
  
  // Filter based on active tab
  useEffect(() => {
    let filtered = customers;
    
    switch (activeTab) {
      case "approved":
        filtered = customers.filter(c => c.status === "approved");
        break;
      case "rejected":
        filtered = customers.filter(c => c.status === "rejected");
        break;
      default:
        filtered = customers;
    }
    
    setFilteredCustomers(filtered);
  }, [activeTab, customers]);
  
  return {
    activeTab,
    setActiveTab,
    filteredCustomers,
    isLoading,
  };
};
```

---

### Example 2: Edit Customer Controller

```typescript
// src/pages/edit-customer/edit-customer.page.controller.tsx
import { useNavigate, useLocation } from "react-router-dom";
import { useCustomerContext } from "../../context/CustomerContext";
import { validateCustomerData, saveCustomerChanges } from "../../services";
import { EditFormData } from "./edit-customer.page.type";
import { Customer } from "../../types/index";

export const useEditCustomerController = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCustomerById, updateCustomer } = useCustomerContext();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState<EditFormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSaving, setIsSaving] = useState(false);
  
  const customerId = (location.state as any)?.customerId;
  
  useEffect(() => {
    if (customerId) {
      const found = getCustomerById(customerId);
      if (found) {
        setCustomer(found);
        setFormData({
          name: found.name,
          email: found.email,
          phone: found.phone,
          address: found.address,
          city: found.city,
        });
      }
    }
  }, [customerId, getCustomerById]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  const handleSave = async () => {
    if (!customer) return;
    
    // Validate form data using service
    const validation = validateCustomerData(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    
    setIsSaving(true);
    try {
      // Save changes using service
      const updatedCustomer = await saveCustomerChanges(customer, formData);
      
      // Update context
      updateCustomer(updatedCustomer);
      
      // Navigate back to details
      navigate("/customer-details", {
        state: { customerId: customer.id },
      });
    } catch (error) {
      setErrors({ form: (error as Error).message });
    } finally {
      setIsSaving(false);
    }
  };
  
  return {
    customer,
    formData,
    errors,
    isSaving,
    handleInputChange,
    handleSave,
  };
};
```

---

### Example 3: Approval Workflow

```typescript
// src/pages/customer-details/customer-details.page.controller.tsx
import { useNavigate, useParams } from "react-router-dom";
import { useCustomerContext } from "../../context/CustomerContext";
import { 
  approveCustomerAPI, 
  sendApprovalNotification,
  APPROVAL_MESSAGES 
} from "../../services";
import { Customer } from "../../types/index";

export const useCustomerDetailsController = () => {
  const navigate = useNavigate();
  const { customerId } = useParams<{ customerId: string }>();
  const { getCustomerById, approveCustomer } = useCustomerContext();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [approvalModal, setApprovalModal] = useState(false);
  
  useEffect(() => {
    if (customerId) {
      const found = getCustomerById(customerId);
      setCustomer(found || null);
    }
  }, [customerId, getCustomerById]);
  
  const handleApprove = async () => {
    if (!customer) return;
    
    try {
      // Call approval API service
      const result = await approveCustomerAPI(customer.id);
      
      if (result.success) {
        // Send notification
        await sendApprovalNotification(customer);
        
        // Update context
        approveCustomer(customer.id);
        
        // Navigate to success page
        setApprovalModal(false);
        setTimeout(() => {
          navigate("/approval-success", {
            state: { customerId: customer.id },
          });
        }, 500);
      }
    } catch (error) {
      console.error("Approval failed:", error);
      navigate("/error");
    }
  };
  
  return {
    customer,
    approvalModal,
    setApprovalModal,
    handleApprove,
  };
};
```

---

### Example 4: Rejection Workflow

```typescript
// src/pages/customer-details/customer-details.page.controller.tsx
import {
  rejectCustomerAPI,
  sendRejectionNotification,
  REJECTION_REASONS,
  calculateAutoDeleteTime
} from "../../services";

const handleReject = async (reason: string) => {
  if (!customer) return;
  
  try {
    // Call rejection API service
    const result = await rejectCustomerAPI(
      customer.id,
      reason,
      "Customer does not meet requirements"
    );
    
    if (result.success) {
      // Send notification
      const notification = await sendRejectionNotification(customer, reason);
      
      // Calculate when record will auto-delete
      const deleteTime = calculateAutoDeleteTime(new Date());
      
      // Update context
      rejectCustomer(customer.id);
      
      // Show rejection details
      setRejectionModal(false);
      setTimeout(() => {
        navigate("/rejection-details", {
          state: { customerId: customer.id },
        });
      }, 500);
    }
  } catch (error) {
    console.error("Rejection failed:", error);
    navigate("/error");
  }
};
```

---

### Example 5: Success Page with Messages

```typescript
// src/pages/approval-success/approval-success.page.tsx
import { Box, VStack, Text, Button, Heading } from "@chakra-ui/react";
import { SUCCESS_MESSAGES } from "../../services";
import { useApprovalSuccessController } from "./approval-success.page.controller";

const ApprovalSuccessPage = () => {
  const { customer, handleBackToDashboard } = useApprovalSuccessController();
  
  // Get success message from service
  const message = SUCCESS_MESSAGES.APPROVAL;
  
  return (
    <VStack spacing={4}>
      <Heading>{message.title}</Heading>
      <Text>{message.mainMessage}</Text>
      <Text fontSize="sm" color="gray.600">{message.subMessage}</Text>
      <Button onClick={handleBackToDashboard}>
        {message.actionButton}
      </Button>
    </VStack>
  );
};
```

---

### Example 6: Error Handling

```typescript
// Error page component
import { ERROR_MESSAGES, logError } from "../../services";

const handleError = async (errorCode: string) => {
  const errorInfo = ERROR_MESSAGES[errorCode] || ERROR_MESSAGES.NETWORK_ERROR;
  
  // Log error for debugging
  await logError(errorCode, errorInfo.message, {
    timestamp: new Date(),
    userAction: "view_customer_details",
  });
  
  // Show error to user
  return errorInfo;
};
```

---

## Service Call Flow Diagram

```
User Action (Click Button)
    ↓
Component Event Handler
    ↓
Controller Function (handleApprove, handleEdit, etc.)
    ↓
Validation (if needed)
    ├─ validateCustomerData()
    └─ checkEmailUniqueness()
    ↓
API Service Function
    ├─ approveCustomerAPI()
    ├─ rejectCustomerAPI()
    ├─ saveCustomerChanges()
    └─ Other operations
    ↓
Simulation (with simulateDelay)
    ↓
Return Result/Error
    ↓
Context Update (if successful)
    ├─ approveCustomer()
    ├─ rejectCustomer()
    └─ updateCustomer()
    ↓
Navigation to Next Page
    ├─ Success page
    ├─ Details page
    └─ Error page
    ↓
UI Updates
```

---

## Testing Services

### Unit Test Example

```typescript
// __tests__/services/edit-customer.service.test.ts
import { validateCustomerData, EDIT_VALIDATION_RULES } from "../edit-customer.service";

describe("Edit Customer Service", () => {
  test("should validate valid form data", () => {
    const formData = {
      name: "John Doe",
      email: "john@example.com",
      phone: "+91-9876543210",
      address: "123 Main Street",
      city: "New York",
    };
    
    const result = validateCustomerData(formData);
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });
  
  test("should reject invalid email", () => {
    const formData = {
      name: "John Doe",
      email: "invalid-email",
      phone: "+91-9876543210",
      address: "123 Main Street",
      city: "New York",
    };
    
    const result = validateCustomerData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.email).toBeDefined();
  });
  
  test("should reject name shorter than 3 characters", () => {
    const formData = {
      name: "Jo",
      email: "john@example.com",
      phone: "+91-9876543210",
      address: "123 Main Street",
      city: "New York",
    };
    
    const result = validateCustomerData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.name).toBeDefined();
  });
});
```

---

## Migration Checklist

- [ ] Understand service organization by screen
- [ ] Know which service to import for each page
- [ ] Import from `services/index.ts` (central export)
- [ ] Use validation services before updating
- [ ] Handle errors with try-catch
- [ ] Use simulateDelay for realistic UX
- [ ] Log errors for debugging
- [ ] Test with mock data
- [ ] Plan API migration path
- [ ] Document custom services you add

---

## Best Practices

### ✅ Do

```typescript
// ✓ Import from central index
import { validateCustomerData, DASHBOARD_MOCK_CUSTOMERS } from "../services";

// ✓ Use validation services
const validation = validateCustomerData(formData);
if (!validation.isValid) {
  setErrors(validation.errors);
  return;
}

// ✓ Handle errors
try {
  await approveCustomerAPI(customerId);
} catch (error) {
  await logError("APPROVAL_FAILED", error.message, { customerId });
}

// ✓ Simulate delays for realistic UX
await simulateDelay(500);

// ✓ Use constants instead of hardcoding
const message = APPROVAL_MESSAGES.DEFAULT;
```

### ❌ Don't

```typescript
// ✗ Hardcode values
if (customer.status === "approved") { /* ... */ }

// ✗ Skip validation
await saveCustomerChanges(customer, formData);

// ✗ Ignore errors
approveCustomerAPI(id).then(/* ... */);

// ✗ Import from multiple places
import { MOCK_CUSTOMERS } from "./mockData";
import { DASHBOARD_MOCK_CUSTOMERS } from "./dashboard.service";

// ✗ Put logic directly in components
const [validated, setValidated] = useState(false);
// validation logic here...
```

---

## Summary

| Task | Service | Function |
|------|---------|----------|
| Get all customers | `dashboard.service.ts` | `DASHBOARD_MOCK_CUSTOMERS` |
| Fetch one customer | `customer-details.service.ts` | `fetchCustomerDetails()` |
| Validate form | `edit-customer.service.ts` | `validateCustomerData()` |
| Save changes | `edit-customer.service.ts` | `saveCustomerChanges()` |
| Approve customer | `approval.service.ts` | `approveCustomerAPI()` |
| Reject customer | `rejection.service.ts` | `rejectCustomerAPI()` |
| Show messages | `response.service.ts` | `SUCCESS_MESSAGES`, `ERROR_MESSAGES` |
| Log errors | `response.service.ts` | `logError()` |
| Simulate delay | `dashboard.service.ts` | `simulateDelay()` |

All services follow coding standards and are ready for production migration!
