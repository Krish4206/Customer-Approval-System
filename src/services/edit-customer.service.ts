import { Customer } from "../types";
import { EditFormData } from "../pages/edit-customer/edit-customer.page.type";
import { simulateDelay } from "./dashboard.service";

/**
 * EDIT CUSTOMER MOCK DATA & FUNCTIONS
 * Used for: Edit customer page - update customer information
 * Purpose: Form data validation and update operations
 */

/**
 * Mock validation rules for customer editing
 * In production: Backend would validate these
 */
export const EDIT_VALIDATION_RULES = {
  name: {
    minLength: 3,
    maxLength: 50,
    pattern: /^[a-zA-Z\s]*$/,
    errorMessage: "Name should contain only letters and spaces",
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMessage: "Invalid email address",
  },
  phone: {
    pattern: /^[+]?[(]?[0-9]{1,3}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/,
    errorMessage: "Invalid phone number",
  },
  address: {
    minLength: 5,
    maxLength: 100,
    errorMessage: "Address should be between 5-100 characters",
  },
  city: {
    minLength: 2,
    maxLength: 50,
    errorMessage: "City name should be between 2-50 characters",
  },
};

/**
 * Mock function to validate customer form data
 * In production: POST /api/customers/validate
 */
export const validateCustomerData = (
  formData: EditFormData
): { isValid: boolean; errors: { [key: string]: string } } => {
  const errors: { [key: string]: string } = {};

  // Name validation
  if (!formData.name || formData.name.trim().length < 3) {
    errors.name = "Name is required and should be at least 3 characters";
  }

  // Email validation
  if (!formData.email || !EDIT_VALIDATION_RULES.email.pattern.test(formData.email)) {
    errors.email = EDIT_VALIDATION_RULES.email.errorMessage;
  }

  // Phone validation
  if (!formData.phone || !EDIT_VALIDATION_RULES.phone.pattern.test(formData.phone)) {
    errors.phone = EDIT_VALIDATION_RULES.phone.errorMessage;
  }

  // Address validation
  if (!formData.address || formData.address.trim().length < 5) {
    errors.address = "Address should be at least 5 characters";
  }

  // City validation
  if (!formData.city || formData.city.trim().length < 2) {
    errors.city = "City name is required";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Mock function to save/update customer
 * In production: PUT /api/customers/:id
 */
export const saveCustomerChanges = async (
  customer: Customer,
  updatedData: EditFormData
): Promise<Customer> => {
  // Validate before saving
  const validation = validateCustomerData(updatedData);
  if (!validation.isValid) {
    throw new Error("Validation failed: " + JSON.stringify(validation.errors));
  }

  // Simulate network delay
  await simulateDelay(600);

  // Return updated customer
  return {
    ...customer,
    ...updatedData,
  };
};

/**
 * Mock function to check email uniqueness
 * In production: GET /api/customers/check-email/:email
 */
export const checkEmailUniqueness = async (
  email: string,
  excludeCustomerId?: string
): Promise<boolean> => {
  // reference optional param to avoid unused variable warning
  void excludeCustomerId;
  await simulateDelay(300);

  // Mock email list
  const existingEmails = [
    "rajesh.kumar@email.com",
    "priya.singh@email.com",
    "amit.patel@email.com",
  ];

  return !existingEmails.includes(email);
};
