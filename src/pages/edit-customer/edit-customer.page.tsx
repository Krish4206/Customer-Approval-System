import {
  VStack,
  Text,
  Button,
  Heading,
  Spinner,
} from "@chakra-ui/react";
import { CheckIcon, CloseIcon } from "@chakra-ui/icons";
import { useEditCustomerController } from "./edit-customer.page.controller";
import {
  EditFormContainer,
  FormGroupStyle,
  FormActionsStyle,
} from "./edit-customer.page.style";

const EditCustomerPage = () => {
  const {
    customer,
    loading,
    isSaving,
    formData,
    handleInputChange,
    handleSave,
    handleCancel,
  } = useEditCustomerController();

  if (loading) {
    return (
      <EditFormContainer>
        <VStack justify="center" align="center" minH="400px" spacing={4}>
          <Spinner size="xl" color="blue.500" />
          <Text>Loading customer data...</Text>
        </VStack>
      </EditFormContainer>
    );
  }

  if (!customer) {
    return (
      <EditFormContainer>
        <VStack justify="center" align="center" minH="400px" spacing={4}>
          <Heading color="red.500">Customer Not Found</Heading>
          <Text>The customer you're trying to edit doesn't exist.</Text>
          <Button colorScheme="blue" onClick={handleCancel}>
            Go Back
          </Button>
        </VStack>
      </EditFormContainer>
    );
  }

  return (
    <EditFormContainer>
      <VStack align="stretch" spacing={6}>
        {/* Header */}
        <Heading>Edit Customer Details</Heading>

        {/* Form */}
        <form>
          <FormGroupStyle>
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter full name"
            />
          </FormGroupStyle>

          <FormGroupStyle>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter email address"
            />
          </FormGroupStyle>

          <FormGroupStyle>
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter phone number"
            />
          </FormGroupStyle>

          <FormGroupStyle>
            <label htmlFor="address">Address</label>
            <input
              id="address"
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Enter address"
            />
          </FormGroupStyle>

          <FormGroupStyle>
            <label htmlFor="city">City</label>
            <input
              id="city"
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="Enter city"
            />
          </FormGroupStyle>

          {/* Action Buttons */}
          <FormActionsStyle>
            <Button
              colorScheme="gray"
              onClick={handleCancel}
              isDisabled={isSaving}
              leftIcon={<CloseIcon />}
            >
              Cancel
            </Button>
            <Button
              colorScheme="green"
              onClick={handleSave}
              isLoading={isSaving}
              loadingText="Saving..."
              leftIcon={<CheckIcon />}
            >
              Save Changes
            </Button>
          </FormActionsStyle>
        </form>
      </VStack>
    </EditFormContainer>
  );
};

export default EditCustomerPage;
