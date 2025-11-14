import { simulateDelay } from "./dashboard.service";

/**
 * SUCCESS & ERROR SCREEN MOCK DATA
 * Used for: Approval success, rejection details, and error pages
 * Purpose: Display confirmations and handle error states
 */

/**
 * Mock success response data
 */
export const SUCCESS_MESSAGES = {
  APPROVAL: {
    title: "Approval Successful!",
    icon: "checkmark",
    mainMessage: "Customer has been successfully approved and activated.",
    subMessage:
      "The customer will now have full access to all features and services.",
    actionButton: "Back to Dashboard",
  },
  EDIT: {
    title: "Changes Saved!",
    icon: "checkmark",
    mainMessage: "Customer information has been updated successfully.",
    subMessage: "The changes are now reflected in the system.",
    actionButton: "Back to Details",
  },
  REJECTION: {
    title: "Application Rejected",
    icon: "alert",
    mainMessage: "The customer application has been rejected.",
    subMessage:
      "This record will be automatically deleted from the system after 24 hours for privacy.",
    actionButton: "Back to Dashboard",
  },
};

/**
 * Mock error response data
 */
export const ERROR_MESSAGES = {
  CUSTOMER_NOT_FOUND: {
    code: 404,
    title: "Customer Not Found",
    message: "The customer you are looking for does not exist in the system.",
    suggestion: "Please go back to the dashboard and select a valid customer.",
  },
  INVALID_OPERATION: {
    code: 400,
    title: "Invalid Operation",
    message:
      "This operation cannot be performed on the selected customer at this time.",
    suggestion: "Please refresh and try again.",
  },
  NETWORK_ERROR: {
    code: 500,
    title: "Network Error",
    message: "Unable to connect to the server. Please check your connection.",
    suggestion: "Please try again later or contact support.",
  },
  UNAUTHORIZED: {
    code: 401,
    title: "Unauthorized",
    message: "You do not have permission to perform this action.",
    suggestion: "Please contact your administrator.",
  },
  VALIDATION_ERROR: {
    code: 422,
    title: "Validation Error",
    message: "The information provided is invalid or incomplete.",
    suggestion: "Please review the form and try again.",
  },
};

/**
 * Mock function to simulate operation results
 */
export const simulateOperationResult = async (
  success: boolean = true,
  delay: number = 1000
): Promise<{ success: boolean; timestamp: Date }> => {
  await simulateDelay(delay);
  return {
    success,
    timestamp: new Date(),
  };
};

/**
 * Mock success animation data
 */
export const SUCCESS_ANIMATION_CONFIG = {
  duration: 600,
  easing: "ease-out",
  scale: 1.2,
  opacity: 1,
};

/**
 * Mock error logging function
 * In production: Send to error tracking service (Sentry, etc.)
 */
export const logError = async (
  errorCode: string,
  errorMessage: string,
  context: Record<string, unknown>
): Promise<void> => {
  console.error(`[ERROR ${errorCode}] ${errorMessage}`, context);

  // In production:
  // await sendToErrorTrackingService({
  //   code: errorCode,
  //   message: errorMessage,
  //   context,
  //   timestamp: new Date(),
  // });
};

/**
 * Mock function to retry failed operations
 */
export const retryWithExponentialBackoff = async <T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  initialDelay: number = 1000
): Promise<T> => {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;
      const delay = initialDelay * Math.pow(2, attempt);
      await simulateDelay(delay);
    }
  }

  throw lastError || new Error("Operation failed after retries");
};
