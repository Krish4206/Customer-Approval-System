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
  Flex,
} from "@chakra-ui/react";
import { ArrowRightIcon, CheckIcon, CloseIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import { useDashboardController } from "./dashboard.page.controller";
import {
  DashboardContainer,
  CustomerCardStyle,
  StatusBadgeStyle,
} from "./dashboard.page.style";
import { Customer } from "../../types";

const DashboardPage = () => {
  const navigate = useNavigate();
  const {
    activeTab,
    setActiveTab,
    customers,
    filteredCustomers,
    approvalModal,
    setApprovalModal,
    rejectionModal,
    setRejectionModal,
    handleApproveClick,
    handleApproveConfirm,
    handleRejectClick,
    handleRejectConfirm,
    tabs,
    rejectionCounts,
  } = useDashboardController();

  

  const CustomerCard = ({ customer }: { customer: Customer }) => (
    <CustomerCardStyle>
      <Flex justifyContent="space-between" alignItems="center" mb={2}>
        <Box>
          <Heading size="sm" mb={1}>
            {customer.name}
          </Heading>
          <Text fontSize="sm" color="gray.600">
            {customer.email}
          </Text>
          <Text fontSize="sm" color="gray.600">
            {customer.phone}
          </Text>
        </Box>
        <StatusBadgeStyle className={customer.status}>
          {customer.status.toUpperCase()}
        </StatusBadgeStyle>
      </Flex>

      <Text fontSize="sm" mb={2} color="gray.600">
        <strong>Address:</strong> {customer.address}, {customer.city}
      </Text>

      {/* Action buttons only for pending customers */}
      {customer.status === "pending" && (
        <HStack spacing={2} mt={4}>
          <Button
            size="sm"
            colorScheme="green"
            onClick={() => handleApproveClick(customer.id)}
            leftIcon={<CheckIcon />}
          >
            Approve
          </Button>
          <Button
            size="sm"
            colorScheme="red"
            onClick={() => handleRejectClick(customer.id)}
            leftIcon={<CloseIcon />}
          >
            Reject
            {rejectionCounts[customer.id] &&
              ` (${rejectionCounts[customer.id]})`}
          </Button>
          <Button
            size="sm"
            colorScheme="blue"
            variant="outline"
            ml="auto"
            rightIcon={<ArrowRightIcon />}
            onClick={() =>
              navigate("/customer-details", {
                state: { customerId: customer.id },
              })
            }
          >
            View Details
          </Button>
        </HStack>
      )}

      {/* View Details button for all non-pending customers */}
      {customer.status !== "pending" && (
        <HStack spacing={2} mt={4}>
          <Button
            size="sm"
            colorScheme="blue"
            variant="outline"
            ml="auto"
            rightIcon={<ArrowRightIcon />}
            onClick={() =>
              navigate("/customer-details", {
                state: { customerId: customer.id },
              })
            }
          >
            View Details
          </Button>
        </HStack>
      )}
    </CustomerCardStyle>
  );

  return (
    <DashboardContainer>
      <VStack align="stretch" spacing={6}>
        {/* Header */}
        <Box>
          <Heading mb={2}>Customer Approval System</Heading>
          <Text color="gray.600">
            Manage and review customer applications
          </Text>
        </Box>

        {/* Tab Navigation */}
        <HStack spacing={4} borderBottom="2px solid #e2e8f0" pb={4}>
          {tabs.map((tab) => {
            let count = 0;
            if (tab.value === "pending") {
              count = customers.filter((c) => c.status === "pending").length;
            } else if (tab.value === "approved") {
              count = customers.filter((c) => c.status === "approved").length;
            } else if (tab.value === "rejected") {
              count = customers.filter((c) => c.status === "rejected").length;
            } else {
              count = customers.length;
            }

            return (
              <Button
                key={tab.value}
                variant={activeTab === tab.value ? "solid" : "ghost"}
                colorScheme={
                  activeTab === tab.value
                    ? tab.value === "pending"
                      ? "orange"
                      : tab.value === "approved"
                      ? "green"
                      : tab.value === "rejected"
                      ? "red"
                      : "blue"
                    : "gray"
                }
                onClick={() => setActiveTab(tab.value)}
                position="relative"
              >
                {tab.label}
                {count > 0 && (
                  <Box
                    position="absolute"
                    top="-8px"
                    right="-8px"
                    bg={
                      tab.value === "pending"
                        ? "orange.500"
                        : tab.value === "approved"
                        ? "green.500"
                        : tab.value === "rejected"
                        ? "red.500"
                        : "blue.500"
                    }
                    color="white"
                    borderRadius="full"
                    width="24px"
                    height="24px"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontSize="xs"
                    fontWeight="bold"
                  >
                    {count}
                  </Box>
                )}
              </Button>
            );
          })}
        </HStack>

        {/* Customers List */}
        <VStack align="stretch" spacing={3}>
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((customer) => (
              <CustomerCard key={customer.id} customer={customer} />
            ))
          ) : (
            <Box
              textAlign="center"
              py={16}
              px={8}
              bg="rgba(255, 255, 255, 0.95)"
              borderRadius="16px"
              boxShadow="0 8px 24px rgba(0, 0, 0, 0.1)"
            >
              <Text fontSize="lg" fontWeight={600} color="gray.600" mb={2}>
                📭 No Customers Found
              </Text>
              <Text fontSize="md" color="gray.500">
                There are no customers in this category yet.
              </Text>
            </Box>
          )}
        </VStack>
      </VStack>

      {/* Approval Modal */}
      <Modal
        isOpen={approvalModal.isOpen}
        onClose={() => setApprovalModal({ isOpen: false, customerId: null })}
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
              <Button
                variant="ghost"
                onClick={() =>
                  setApprovalModal({ isOpen: false, customerId: null })
                }
              >
                No
              </Button>
              <Button
                colorScheme="green"
                onClick={() => {
                  if (approvalModal.customerId) {
                    handleApproveConfirm(approvalModal.customerId);
                  }
                }}
              >
                Yes, Approve
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Rejection Modal */}
      <Modal
        isOpen={rejectionModal.isOpen}
        onClose={() => setRejectionModal({ isOpen: false, customerId: null })}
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
                onClick={() => {
                  setRejectionModal({ isOpen: false, customerId: null });
                  navigate("/edit-customer", {
                    state: { customerId: rejectionModal.customerId },
                  });
                }}
              >
                Edit
              </Button>
              <Button
                colorScheme="red"
                onClick={() => {
                  if (rejectionModal.customerId) {
                    handleRejectConfirm(rejectionModal.customerId);
                  }
                }}
              >
                Reject
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </DashboardContainer>
  );
};

export default DashboardPage;
