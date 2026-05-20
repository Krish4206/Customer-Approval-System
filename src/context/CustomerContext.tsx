import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { Customer, CustomerContextType } from "../types";
import { DASHBOARD_MOCK_CUSTOMERS } from "../services";

const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

export const CustomerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customers, setCustomersState] = useState<Customer[]>([]);
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      setCustomersState(DASHBOARD_MOCK_CUSTOMERS);
    }
  }, []);

  useEffect(() => {
    const cleanupInterval = setInterval(() => {
      setCustomersState((prev) => {
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        return prev.filter((c) => !(c.status === "rejected" && c.rejectedAt && new Date(c.rejectedAt) <= oneDayAgo));
      });
    }, 60000);
    return () => clearInterval(cleanupInterval);
  }, []);

  const setCustomers = (updatedCustomers: Customer[]) => setCustomersState(updatedCustomers);

  const approveCustomer = (id: string) => {
    setCustomersState((prev) => prev.map((c) => (c.id === id ? { ...c, status: "approved" as const } : c)));
  };

  const rejectCustomer = (id: string) => {
    setCustomersState((prev) => prev.map((c) => (c.id === id ? { ...c, status: "rejected" as const, rejectedAt: new Date() } : c)));
  };

  const updateCustomer = (updatedCustomer: Customer) => {
    setCustomersState((prev) => prev.map((c) => (c.id === updatedCustomer.id ? updatedCustomer : c)));
  };

  const deleteRejectedCustomers = () => {
    setCustomersState((prev) => prev.filter((c) => c.status !== "rejected"));
  };

  const getCustomerById = (id: string): Customer | undefined => customers.find((c) => c.id === id);

  const value: CustomerContextType = {
    customers,
    approvedCustomers: customers.filter((c) => c.status === "approved"),
    rejectedCustomers: customers.filter((c) => c.status === "rejected"),
    setCustomers,
    approveCustomer,
    rejectCustomer,
    updateCustomer,
    deleteRejectedCustomers,
    getCustomerById,
  };

  return <CustomerContext.Provider value={value}>{children}</CustomerContext.Provider>;
};

export const useCustomerContext = (): CustomerContextType => {
  const context = useContext(CustomerContext);
  if (!context) throw new Error("useCustomerContext must be used within a CustomerProvider");
  return context;
};