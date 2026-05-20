import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCustomerContext } from "../../context/CustomerContext";
import { Customer } from "../../types";
import { CustomerDetailsRouteState } from "../../types/route-state.types";

export const useCustomerDetailsController = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCustomerById, approveCustomer, rejectCustomer } = useCustomerContext();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [approvalModal, setApprovalModal] = useState(false);
  const [rejectionModal, setRejectionModal] = useState(false);

  const routeState = location.state as CustomerDetailsRouteState | null;
  const customerId = routeState?.customerId;

  useEffect(() => {
    if (customerId) {
      const found = getCustomerById(customerId);
      setCustomer(found || null);
    }
    setLoading(false);
  }, [customerId, getCustomerById]);

  const handleApprove = () => {
    if (customer) {
      approveCustomer(customer.id);
      setApprovalModal(false);
      navigate("/approval-success", { state: { customerId: customer.id } });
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
  const handleBackToDashboard = () => navigate("/");

  return { customer, loading, approvalModal, setApprovalModal, rejectionModal, setRejectionModal, handleApprove, handleRejectWithEdit, handleRejectConfirm, handleBackToDashboard };
};