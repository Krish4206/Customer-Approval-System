import { VStack, Text, Button, Heading, Spinner, Box } from "@chakra-ui/react";
import { CheckIcon, CloseIcon, ArrowBackIcon } from "@chakra-ui/icons";
import { useEditCustomerController } from "./edit-customer.page.controller";
import { EditFormContainer, FormGroupStyle, FormActionsStyle, FormErrorStyle, InputStyle } from "./edit-customer.page.style";

const EditCustomerPage = () => {
  const { customer, loading, isSaving, formData, errors, handleInputChange, handleSave, handleCancel } = useEditCustomerController();

  if (loading) return <EditFormContainer><VStack justify="center" align="center" minH="400px" spacing={4}><Spinner thickness="4px" speed="0.65s" emptyColor="gray.200" color="#6366f1" size="xl" /><Text color="#64748b" fontWeight={500}>Loading customer data...</Text></VStack></EditFormContainer>;
  if (!customer) return <EditFormContainer><VStack justify="center" align="center" minH="400px" spacing={4}><Box w="64px" h="64px" borderRadius="full" bg="red.100" display="flex" alignItems="center" justifyContent="center"><CloseIcon color="red.500" w={5} h={5} /></Box><Heading size="lg" color="#ef4444">Customer Not Found</Heading><Text color="#64748b">The customer you're trying to edit doesn't exist.</Text><Button leftIcon={<ArrowBackIcon />} onClick={handleCancel} mt={2}>Go Back</Button></VStack></EditFormContainer>;

  return (<EditFormContainer><VStack align="stretch" spacing={6}>
    <Box><Heading size="lg" color="#1e293b" fontWeight={800} letterSpacing="-0.3px">Edit Customer Details</Heading><Text color="#64748b" fontSize="14px" mt={1}>Update the customer information below</Text></Box>
    <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
      <FormGroupStyle><label htmlFor="name">Full Name</label><InputStyle id="name" type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter full name" hasError={!!errors.name} />{errors.name && <FormErrorStyle>⚠ {errors.name}</FormErrorStyle>}</FormGroupStyle>
      <FormGroupStyle><label htmlFor="email">Email Address</label><InputStyle id="email" type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Enter email address" hasError={!!errors.email} />{errors.email && <FormErrorStyle>⚠ {errors.email}</FormErrorStyle>}</FormGroupStyle>
      <FormGroupStyle><label htmlFor="phone">Phone Number</label><InputStyle id="phone" type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Enter phone number" hasError={!!errors.phone} />{errors.phone && <FormErrorStyle>⚠ {errors.phone}</FormErrorStyle>}</FormGroupStyle>
      <FormGroupStyle><label htmlFor="address">Address</label><InputStyle id="address" type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="Enter address" hasError={!!errors.address} />{errors.address && <FormErrorStyle>⚠ {errors.address}</FormErrorStyle>}</FormGroupStyle>
      <FormGroupStyle><label htmlFor="city">City</label><InputStyle id="city" type="text" name="city" value={formData.city} onChange={handleInputChange} placeholder="Enter city" hasError={!!errors.city} />{errors.city && <FormErrorStyle>⚠ {errors.city}</FormErrorStyle>}</FormGroupStyle>
      <FormActionsStyle>
        <Button variant="ghost" onClick={handleCancel} isDisabled={isSaving} leftIcon={<CloseIcon />}>Cancel</Button>
        <Button bg="linear-gradient(135deg,#6366f1,#4f46e5)" color="white" _hover={{ bg: "linear-gradient(135deg,#4f46e5,#4338ca)", boxShadow: "0 8px 25px rgba(99,102,241,0.35)" }} onClick={handleSave} isLoading={isSaving} loadingText="Saving..." leftIcon={<CheckIcon />}>Save Changes</Button>
      </FormActionsStyle>
    </form>
  </VStack></EditFormContainer>);
};

export default EditCustomerPage;