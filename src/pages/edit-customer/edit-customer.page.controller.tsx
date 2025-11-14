import { useNavigate, useLocation } from "react-router-dom";
import { useCustomerContext } from "../../context/CustomerContext";
import { useState, useEffect } from "react";
import { EditFormData } from "./edit-customer.page.type";
import { Customer } from "../../types";

export const useEditCustomerController = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCustomerById, updateCustomer } = useCustomerContext();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState<EditFormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const customerId = (location.state as any)?.customerId;

  useEffect(() => {
    if (customerId) {
      const foundCustomer = getCustomerById(customerId);
      if (foundCustomer) {
        setCustomer(foundCustomer);
        setFormData({
          name: foundCustomer.name,
          email: foundCustomer.email,
          phone: foundCustomer.phone,
          address: foundCustomer.address,
          city: foundCustomer.city,
        });
      }
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [customerId, getCustomerById]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    if (customer) {
      setIsSaving(true);
      setTimeout(() => {
        const updatedCustomer: Customer = {
          ...customer,
          ...formData,
        };
        updateCustomer(updatedCustomer);
        setIsSaving(false);
        navigate("/customer-details", {
          state: { customerId: customer.id },
        });
      }, 500);
    }
  };

  const handleCancel = () => {
    navigate(-1); // Go back to previous page
  };

  return {
    customer,
    loading,
    isSaving,
    formData,
    handleInputChange,
    handleSave,
    handleCancel,
  };
};
