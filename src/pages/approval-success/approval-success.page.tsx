import {
  Box,
  VStack,
  Text,
  Button,
  Heading,
  SimpleGrid,
  HStack,
  Badge,
} from "@chakra-ui/react";
import { ArrowForwardIcon, CheckCircleIcon } from "@chakra-ui/icons";
import { useApprovalSuccessController } from "./approval-success.page.controller";
import {
  SuccessContainer,
  SuccessIconStyle,
  SuccessMessageStyle,
} from "./approval-success.page.style";

const ApprovalSuccessPage = () => {
  const { customer, handleBackToDashboard } = useApprovalSuccessController();

  return (
    <SuccessContainer>
      <VStack spacing={8} align="stretch">
        {/* Success Icon */}
        <SuccessIconStyle>
          <CheckCircleIcon color="green.500" w={24} h={24} />
        </SuccessIconStyle>

        {/* Success Header */}
        <Box textAlign="center">
          <Heading size="xl" mb={3} color="green.600">
            ✓ Approval Successful!
          </Heading>
          <Text fontSize="md" color="gray.600" mb={2}>
            {customer
              ? `${customer.name} has been successfully approved.`
              : "Customer has been successfully approved."}
          </Text>
          <Badge colorScheme="green" fontSize="md" px={3} py={1}>
            Status: Active
          </Badge>
        </Box>

        {/* Success Message */}
        <SuccessMessageStyle>
          <VStack spacing={2} align="start">
            <Text fontSize="sm" fontWeight={600}>✓ Account Activated</Text>
            <Text fontSize="sm" fontWeight={600}>✓ Full Access Granted</Text>
            <Text fontSize="sm" fontWeight={600}>✓ Welcome Email Sent</Text>
          </VStack>
        </SuccessMessageStyle>

        {/* Customer Details */}
        {customer && (
          <Box borderTop="2px solid #c6f6d5" pt={6}>
            <Text fontSize="sm" color="gray.600" mb={4} fontWeight={600}>
              APPROVED CUSTOMER DETAILS
            </Text>
            <SimpleGrid columns={2} spacing={4}>
              <Box bg="green.50" p={4} borderRadius="8px">
                <Text fontSize="xs" color="gray.600" mb={1} fontWeight={600}>
                  Name
                </Text>
                <Text fontWeight={700} fontSize="md">{customer.name}</Text>
              </Box>
              
              <Box bg="green.50" p={4} borderRadius="8px">
                <Text fontSize="xs" color="gray.600" mb={1} fontWeight={600}>
                  Email
                </Text>
                <Text fontWeight={700} fontSize="sm">{customer.email}</Text>
              </Box>

              <Box bg="green.50" p={4} borderRadius="8px">
                <Text fontSize="xs" color="gray.600" mb={1} fontWeight={600}>
                  Phone
                </Text>
                <Text fontWeight={700} fontSize="sm">{customer.phone}</Text>
              </Box>

              <Box bg="green.50" p={4} borderRadius="8px">
                <Text fontSize="xs" color="gray.600" mb={1} fontWeight={600}>
                  Status
                </Text>
                <Badge colorScheme="green" fontSize="sm">
                  {customer.status.toUpperCase()}
                </Badge>
              </Box>
            </SimpleGrid>
          </Box>
        )}

        {/* Action Button */}
        <HStack spacing={3} justifyContent="center" pt={6}>
          <Button
            colorScheme="green"
            size="lg"
            onClick={handleBackToDashboard}
            rightIcon={<ArrowForwardIcon />}
          >
            Back to Dashboard
          </Button>
        </HStack>
      </VStack>
    </SuccessContainer>
  );
};

export default ApprovalSuccessPage;
