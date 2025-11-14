import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Heading,
  Spinner,
  Divider,
  Grid,
  GridItem,
  Badge,
} from "@chakra-ui/react";
import {
  ArrowBackIcon,
  CheckIcon,
  CloseIcon,
  EditIcon,
} from "@chakra-ui/icons";
import { useCustomerDetailsController } from "./customer-details.page.controller";
import {
  DetailsContainer,
  ActionButtonContainerStyle,
} from "./customer-details.page.style";

const CustomerDetailsPage = () => {
  const {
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
  } = useCustomerDetailsController();

  if (loading) {
    return (
      <DetailsContainer>
        <VStack justify="center" align="center" minH="400px" spacing={4}>
          <Spinner size="xl" color="blue.500" />
          <Text>Loading customer details...</Text>
        </VStack>
      </DetailsContainer>
    );
  }

  if (!customer) {
    return (
      <DetailsContainer>
        <VStack justify="center" align="center" minH="400px" spacing={4}>
          <Heading color="red.500">Customer Not Found</Heading>
          <Text>The customer you're looking for doesn't exist.</Text>
          <Button
            colorScheme="blue"
            onClick={handleBackToDashboard}
            leftIcon={<ArrowBackIcon />}
          >
            Back to Dashboard
          </Button>
        </VStack>
      </DetailsContainer>
    );
  }

  

  return (
    <DetailsContainer>
      <VStack align="stretch" spacing={8}>
        {/* Header Section */}
        <Box>
          <HStack mb={4}>
            <Button
              variant="ghost"
              leftIcon={<ArrowBackIcon />}
              onClick={handleBackToDashboard}
            >
              Back to Dashboard
            </Button>
          </HStack>
          
          <HStack spacing={4} alignItems="flex-start" mb={6}>
            <Box>
              <Heading size="lg" mb={2}>{customer.name}</Heading>
              <HStack spacing={2} alignItems="center">
                <Badge
                  px={3}
                  py={1}
                  borderRadius="full"
                  fontSize="sm"
                  fontWeight={600}
                  colorScheme={
                    customer.status === "approved"
                      ? "green"
                      : customer.status === "rejected"
                      ? "red"
                      : "blue"
                  }
                >
                  {customer.status.toUpperCase()}
                </Badge>
                <Text fontSize="xs" color="gray.500">ID: {customer.id}</Text>
              </HStack>
            </Box>
          </HStack>
        </Box>

        <Divider />

        {/* Personal Information Section */}
        <Box>
          <Heading size="md" mb={4} color="blue.600">Personal Information</Heading>
          <Grid templateColumns="repeat(2, 1fr)" gap={6}>
            <GridItem>
              <VStack align="start" spacing={1}>
                <Text fontSize="xs" color="gray.500" fontWeight={600} textTransform="uppercase">Email Address</Text>
                <Text fontSize="md" fontWeight={500}>{customer.email}</Text>
              </VStack>
            </GridItem>
            
            <GridItem>
              <VStack align="start" spacing={1}>
                <Text fontSize="xs" color="gray.500" fontWeight={600} textTransform="uppercase">Phone Number</Text>
                <Text fontSize="md" fontWeight={500}>{customer.phone}</Text>
              </VStack>
            </GridItem>

            <GridItem colSpan={2}>
              <VStack align="start" spacing={1}>
                <Text fontSize="xs" color="gray.500" fontWeight={600} textTransform="uppercase">Full Address</Text>
                <Text fontSize="md" fontWeight={500}>{customer.address}</Text>
              </VStack>
            </GridItem>

            <GridItem>
              <VStack align="start" spacing={1}>
                <Text fontSize="xs" color="gray.500" fontWeight={600} textTransform="uppercase">City</Text>
                <Text fontSize="md" fontWeight={500}>{customer.city}</Text>
              </VStack>
            </GridItem>
          </Grid>
        </Box>

        <Divider />

        {/* Timeline & Status Section */}
        <Box>
          <Heading size="md" mb={4} color="blue.600">Application Timeline</Heading>
          <Grid templateColumns="repeat(2, 1fr)" gap={6}>
            <GridItem>
              <Box
                p={4}
                borderLeft="4px solid #4299e1"
                bg="blue.50"
                borderRadius="md"
              >
                <Text fontSize="xs" color="gray.600" mb={1}>Application Submitted</Text>
                <Text fontSize="md" fontWeight={600}>
                  {new Date(customer.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </Text>
                <Text fontSize="xs" color="gray.600" mt={1}>
                  {new Date(customer.createdAt).toLocaleTimeString()}
                </Text>
              </Box>
            </GridItem>

            {customer.status === "approved" && (
              <GridItem>
                <Box
                  p={4}
                  borderLeft="4px solid #48bb78"
                  bg="green.50"
                  borderRadius="md"
                >
                  <Text fontSize="xs" color="gray.600" mb={1}>Approved On</Text>
                  <Text fontSize="md" fontWeight={600}>
                    {new Date(customer.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </Text>
                  <Badge colorScheme="green" mt={2}>✓ Active</Badge>
                </Box>
              </GridItem>
            )}

            {customer.status === "rejected" && customer.rejectedAt && (
              <GridItem>
                <Box
                  p={4}
                  borderLeft="4px solid #f56565"
                  bg="red.50"
                  borderRadius="md"
                >
                  <Text fontSize="xs" color="gray.600" mb={1}>Rejected On</Text>
                  <Text fontSize="md" fontWeight={600}>
                    {new Date(customer.rejectedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </Text>
                  <Badge colorScheme="red" mt={2}>✗ Rejected</Badge>
                </Box>
              </GridItem>
            )}

            {customer.status === "pending" && (
              <GridItem>
                <Box
                  p={4}
                  borderLeft="4px solid #ed8936"
                  bg="orange.50"
                  borderRadius="md"
                >
                  <Text fontSize="xs" color="gray.600" mb={1}>Current Status</Text>
                  <Text fontSize="md" fontWeight={600}>Pending Review</Text>
                  <Badge colorScheme="orange" mt={2}>⏳ In Review</Badge>
                </Box>
              </GridItem>
            )}
          </Grid>
        </Box>

        <Divider />

        {/* Action Buttons - Only for pending customers */}
        {customer.status === "pending" && (
          <ActionButtonContainerStyle>
            <Button
              colorScheme="green"
              size="lg"
              onClick={() => setApprovalModal(true)}
              leftIcon={<CheckIcon />}
            >
              Approve Customer
            </Button>
            <Button
              colorScheme="red"
              size="lg"
              onClick={() => setRejectionModal(true)}
              leftIcon={<CloseIcon />}
            >
              Reject Application
            </Button>
          </ActionButtonContainerStyle>
        )}

        {customer.status !== "pending" && (
          <Box textAlign="center" py={4} px={4} bg="gray.50" borderRadius="md">
            <Text fontSize="sm" color="gray.600">
              This application is {customer.status}. No further actions available.
            </Text>
          </Box>
        )}
      </VStack>

      {/* Approval Modal */}
      <Modal
        isOpen={approvalModal}
        onClose={() => setApprovalModal(false)}
        isCentered
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Confirm Approval</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text>
              Please make sure provided user is verified successfully before
              approving.
            </Text>
          </ModalBody>
          <ModalFooter>
            <HStack spacing={3}>
              <Button variant="ghost" onClick={() => setApprovalModal(false)}>
                No
              </Button>
              <Button colorScheme="green" onClick={handleApprove}>
                Yes, Approve
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Rejection Modal */}
      <Modal
        isOpen={rejectionModal}
        onClose={() => setRejectionModal(false)}
        isCentered
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Rejection Options</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text mb={4}>Choose an action for this customer:</Text>
          </ModalBody>
          <ModalFooter>
            <HStack spacing={3}>
              <Button
                colorScheme="orange"
                variant="outline"
                onClick={handleRejectWithEdit}
                leftIcon={<EditIcon />}
              >
                Edit & Resubmit
              </Button>
              <Button
                colorScheme="red"
                onClick={handleRejectConfirm}
                leftIcon={<CloseIcon />}
              >
                Reject
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </DetailsContainer>
  );
};

export default CustomerDetailsPage;
