import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Customer } from "../../types";
import { useCustomerContext } from "../../context/CustomerContext";
import { DashboardTabType } from "./dashboard.page.type";

export const useDashboardController = () => {
  const navigate = useNavigate();
  const { customers, approveCustomer, rejectCustomer } = useCustomerContext();
  const [activeTab, setActiveTab] = useState<"all" | "pending" | "approved" | "rejected">(
    "all"
  );
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [approvalModal, setApprovalModal] = useState({
    isOpen: false,
    customerId: null as string | null,
  });
  const [rejectionModal, setRejectionModal] = useState({
    isOpen: false,
    customerId: null as string | null,
  });
  const [rejectionCounts, setRejectionCounts] = useState<{
    [key: string]: number;
  }>({});

  // Filter customers based on active tab
  useEffect(() => {
    let filtered: Customer[] = [];

    switch (activeTab) {
      case "pending":
        filtered = customers.filter((c) => c.status === "pending");
        break;
      case "approved":
        filtered = customers.filter((c) => c.status === "approved");
        break;
      case "rejected":
        filtered = customers.filter((c) => c.status === "rejected");
        break;
      default:
        filtered = customers;
    }

    setFilteredCustomers(filtered);
  }, [activeTab, customers]);

  const handleApproveClick = (customerId: string) => {
    setApprovalModal({ isOpen: true, customerId });
  };

  const handleApproveConfirm = (customerId: string) => {
    approveCustomer(customerId);
    setApprovalModal({ isOpen: false, customerId: null });
    // Navigate to success page
    setTimeout(() => {
      navigate("/approval-success", { state: { customerId } });
    }, 500);
  };

  const handleRejectClick = (customerId: string) => {
    setRejectionModal({ isOpen: true, customerId });
  };

  const handleRejectConfirm = (customerId: string) => {
    rejectCustomer(customerId);
    setRejectionCounts((prev) => ({
      ...prev,
      [customerId]: (prev[customerId] || 0) + 1,
    }));
    setRejectionModal({ isOpen: false, customerId: null });
  };

  const tabs: DashboardTabType[] = [
    { label: "All Customers", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
  ];

  return {
    activeTab,
    setActiveTab,
    customers,
    filteredCustomers,
    approvalModal,
    setApprovalModal,
    rejectionModal,
    setRejectionModal,
    handleApproveClick,
    handleApproveConfirm,
    handleRejectClick,
    handleRejectConfirm,
    tabs,
    rejectionCounts,
  };
};
