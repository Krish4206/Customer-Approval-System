import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { useCustomerContext } from "../../context/CustomerContext";
import { EditFormData } from "./edit-customer.page.type";
import { Customer } from "../../types";
import { EditCustomerRouteState } from "../../types/route-state.types";

export const useEditCustomerController = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCustomerById, updateCustomer } = useCustomerContext();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState<EditFormData>({ name: "", email: "", phone: "", address: "", city: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const routeState = location.state as EditCustomerRouteState | null;
  const customerId = routeState?.customerId;

  useEffect(() => {
    if (customerId) {
      const found = getCustomerById(customerId);
      if (found) {
        setCustomer(found);
        setFormData({ name: found.name, email: found.email, phone: found.phone, address: found.address, city: found.city });
      }
    }
    setLoading(false);
  }, [customerId, getCustomerById]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => { const u = { ...prev }; delete u[name]; return u; });
  };

  const handleSave = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!formData.name || formData.name.trim().length < 3) newErrors.name = "Name must be at least 3 characters";
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email address";
    if (!formData.phone || formData.phone.trim().length < 10) newErrors.phone = "Invalid phone number";
    if (!formData.address || formData.address.trim().length < 5) newErrors.address = "Address must be at least 5 characters";
    if (!formData.city || formData.city.trim().length < 2) newErrors.city = "City name is required";
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

    if (customer) {
      setIsSaving(true);
      setTimeout(() => {
        updateCustomer({ ...customer, ...formData });
        setIsSaving(false);
        navigate("/customer-details", { state: { customerId: customer.id } });
      }, 500);
    }
  }, [customer, formData, updateCustomer, navigate]);

  const handleCancel = () => navigate(-1);

  return { customer, loading, isSaving, formData, errors, handleInputChange, handleSave, handleCancel };
};