import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCustomerContext } from "../../context/CustomerContext";
import { Customer } from "../../types";
import { RejectionDetailsRouteState } from "../../types/route-state.types";

export const useRejectionDetailsController = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCustomerById } = useCustomerContext();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const routeState = location.state as RejectionDetailsRouteState | null;
  const customerId = routeState?.customerId;

  useEffect(() => {
    if (customerId) setCustomer(getCustomerById(customerId) || null);
  }, [customerId, getCustomerById]);

  const handleBackToDashboard = () => navigate("/");

  return { customer, handleBackToDashboard };
};