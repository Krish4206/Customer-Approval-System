import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCustomerContext } from "../../context/CustomerContext";
import { DashboardTabType } from "./dashboard.page.type";

export const useDashboardController = () => {
  const navigate = useNavigate();
  const { customers, approveCustomer, rejectCustomer } = useCustomerContext();
  const [activeTab, setActiveTab] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [approvalModal, setApprovalModal] = useState({ isOpen: false, customerId: null as string | null });
  const [rejectionModal, setRejectionModal] = useState({ isOpen: false, customerId: null as string | null });

  const filteredCustomers = useMemo(() => {
    switch (activeTab) {
      case "pending": return customers.filter((c) => c.status === "pending");
      case "approved": return customers.filter((c) => c.status === "approved");
      case "rejected": return customers.filter((c) => c.status === "rejected");
      default: return customers;
    }
  }, [activeTab, customers]);

  const tabCounts = useMemo(() => ({
    all: customers.length,
    pending: customers.filter((c) => c.status === "pending").length,
    approved: customers.filter((c) => c.status === "approved").length,
    rejected: customers.filter((c) => c.status === "rejected").length,
  }), [customers]);

  const maxBarValue = useMemo(() => Math.max(tabCounts.pending, tabCounts.approved, tabCounts.rejected, 1), [tabCounts]);

  const handleApproveClick = (customerId: string) => setApprovalModal({ isOpen: true, customerId });
  const handleApproveConfirm = (customerId: string) => {
    approveCustomer(customerId);
    setApprovalModal({ isOpen: false, customerId: null });
    navigate("/approval-success", { state: { customerId } });
  };
  const handleRejectClick = (customerId: string) => setRejectionModal({ isOpen: true, customerId });
  const handleRejectConfirm = (customerId: string) => {
    rejectCustomer(customerId);
    setRejectionModal({ isOpen: false, customerId: null });
  };

  const tabs: DashboardTabType[] = [
    { label: "All Customers", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
  ];

  return {
    activeTab, setActiveTab, customers, filteredCustomers,
    approvalModal, setApprovalModal, rejectionModal, setRejectionModal,
    handleApproveClick, handleApproveConfirm, handleRejectClick, handleRejectConfirm,
    tabs, tabCounts, maxBarValue,
  };
};