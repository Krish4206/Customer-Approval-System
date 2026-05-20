import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCustomerContext } from "../../context/CustomerContext";
import { Customer } from "../../types";
import { ApprovalSuccessRouteState } from "../../types/route-state.types";

export const useApprovalSuccessController = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCustomerById } = useCustomerContext();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const routeState = location.state as ApprovalSuccessRouteState | null;
  const customerId = routeState?.customerId;

  useEffect(() => {
    if (customerId) setCustomer(getCustomerById(customerId) || null);
  }, [customerId, getCustomerById]);

  const handleBackToDashboard = () => navigate("/");

  return { customer, handleBackToDashboard };
};