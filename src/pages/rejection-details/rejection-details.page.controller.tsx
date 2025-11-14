import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCustomerContext } from "../../context/CustomerContext";
import { Customer } from "../../types";

export const useRejectionDetailsController = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCustomerById } = useCustomerContext();
  const [customer, setCustomer] = useState<Customer | null>(null);

  const customerId = (location.state as any)?.customerId;

  useEffect(() => {
    if (customerId) {
      const foundCustomer = getCustomerById(customerId);
      setCustomer(foundCustomer || null);
    }
  }, [customerId, getCustomerById]);

  const handleBackToDashboard = () => {
    navigate("/", { state: { tab: "rejected" } });
  };

  const handleViewAllRejected = () => {
    navigate("/", { state: { tab: "rejected" } });
  };

  return {
    customer,
    handleBackToDashboard,
    handleViewAllRejected,
  };
};
