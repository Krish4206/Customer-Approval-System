import React, { createContext, useContext, useState, useEffect } from "react";
import { Customer, CustomerContextType } from "../types/index";
import { DASHBOARD_MOCK_CUSTOMERS } from "../services/index";

const CustomerContext = createContext<CustomerContextType | undefined>(
  undefined
);

export const CustomerProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [customers, setCustomersState] = useState<Customer[]>([]);

  // Initialize with mock data from dashboard service
  useEffect(() => {
    setCustomersState(DASHBOARD_MOCK_CUSTOMERS);
  }, []);

  // Auto-cleanup: Remove rejected customers after 24 hours
  useEffect(() => {
    const cleanupInterval = setInterval(() => {
      setCustomersState((prevCustomers) => {
        const now = new Date();
        const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

        return prevCustomers.filter((customer) => {
          if (customer.status === "rejected" && customer.rejectedAt) {
            // Keep customers rejected less than 24 hours ago
            const rejectedTime = new Date(customer.rejectedAt);
            return rejectedTime > oneDayAgo;
          }
          // Keep all non-rejected customers
          return true;
        });
      });
    }, 60000); // Check every minute (60000ms)

    return () => clearInterval(cleanupInterval);
  }, []);

  const setCustomers = (updatedCustomers: Customer[]) => {
    setCustomersState(updatedCustomers);
  };

  const approveCustomer = (id: string) => {
    const updated = customers.map((customer) =>
      customer.id === id ? { ...customer, status: "approved" as const } : customer
    );
    setCustomersState(updated);
  };

  const rejectCustomer = (id: string) => {
    const updated = customers.map((customer) =>
      customer.id === id
        ? {
            ...customer,
            status: "rejected" as const,
            rejectedAt: new Date(),
          }
        : customer
    );
    setCustomersState(updated);
  };

  const updateCustomer = (updatedCustomer: Customer) => {
    const updated = customers.map((customer) =>
      customer.id === updatedCustomer.id ? updatedCustomer : customer
    );
    setCustomersState(updated);
  };

  const deleteRejectedCustomers = () => {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const updated = customers.filter((customer) => {
      if (customer.status === "rejected" && customer.rejectedAt) {
        return customer.rejectedAt > oneDayAgo;
      }
      return true;
    });
    setCustomersState(updated);
  };

  const getCustomerById = (id: string): Customer | undefined => {
    return customers.find((customer) => customer.id === id);
  };

  const approvedCustomers = customers.filter((c) => c.status === "approved");
  const rejectedCustomers = customers.filter((c) => c.status === "rejected");

  const value: CustomerContextType = {
    customers,
    approvedCustomers,
    rejectedCustomers,
    setCustomers,
    approveCustomer,
    rejectCustomer,
    updateCustomer,
    deleteRejectedCustomers,
    getCustomerById,
  };

  return (
    <CustomerContext.Provider value={value}>{children}</CustomerContext.Provider>
  );
};

export const useCustomerContext = (): CustomerContextType => {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error(
      "useCustomerContext must be used within a CustomerProvider"
    );
  }
  return context;
};
