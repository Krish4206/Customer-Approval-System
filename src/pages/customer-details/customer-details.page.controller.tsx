import { useNavigate, useLocation } from "react-router-dom";
import { useCustomerContext } from "../../context/CustomerContext";
import { Customer } from "../../types";
import { useState, useEffect } from "react";

export const useCustomerDetailsController = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCustomerById, approveCustomer, rejectCustomer } =
    useCustomerContext();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [approvalModal, setApprovalModal] = useState(false);
  const [rejectionModal, setRejectionModal] = useState(false);

  const customerId = (location.state as any)?.customerId;

  useEffect(() => {
    if (customerId) {
      const foundCustomer = getCustomerById(customerId);
      setCustomer(foundCustomer || null);
    }
    setLoading(false);
  }, [customerId, getCustomerById]);

  const handleApprove = () => {
    if (customer) {
      approveCustomer(customer.id);
      setApprovalModal(false);
      // Navigate to success page after 1 second
      setTimeout(() => {
        navigate("/approval-success", { state: { customerId: customer.id } });
      }, 500);
    }
  };

  const handleRejectWithEdit = () => {
    setRejectionModal(false);
    navigate("/edit-customer", { state: { customerId: customer?.id } });
  };

  const handleRejectConfirm = () => {
    if (customer) {
      rejectCustomer(customer.id);
      setRejectionModal(false);
      navigate("/rejection-details", { state: { customerId: customer.id } });
    }
  };

  const handleBackToDashboard = () => {
    navigate("/");
  };

  return {
    customer,
    loading,
    approvalModal,
    setApprovalModal,
    rejectionModal,
    setRejectionModal,
    handleApprove,
    handleRejectWithEdit,
    handleRejectConfirm,
    handleBackToDashboard,
  };
};
