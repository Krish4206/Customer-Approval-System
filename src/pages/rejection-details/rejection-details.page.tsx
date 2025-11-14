import {
  Box,
  VStack,
  Text,
  Button,
  Heading,
  SimpleGrid,
  Alert,
  AlertIcon,
  Progress,
  HStack,
} from "@chakra-ui/react";
import { ArrowForwardIcon, CloseIcon, TimeIcon } from "@chakra-ui/icons";
import { useState, useEffect } from "react";
import { useRejectionDetailsController } from "./rejection-details.page.controller";
import {
  RejectionContainer,
  RejectionIconStyle,
} from "./rejection-details.page.style";

const RejectionDetailsPage = () => {
  const { customer, handleBackToDashboard } =
    useRejectionDetailsController();
  
  const [timeRemaining, setTimeRemaining] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
  }>({ hours: 24, minutes: 0, seconds: 0 });

  // Calculate time remaining until deletion
  useEffect(() => {
    if (!customer?.rejectedAt) return;

    const updateCountdown = () => {
      const rejectedTime = new Date(customer.rejectedAt!).getTime();
      const deleteTime = rejectedTime + 24 * 60 * 60 * 1000; // 24 hours
      const now = new Date().getTime();
      const remaining = deleteTime - now;

      if (remaining <= 0) {
        setTimeRemaining({ hours: 0, minutes: 0, seconds: 0 });
      } else {
        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
        setTimeRemaining({ hours, minutes, seconds });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [customer?.rejectedAt]);

  const totalSeconds = timeRemaining.hours * 3600 + timeRemaining.minutes * 60 + timeRemaining.seconds;
  const progressPercent = (totalSeconds / (24 * 3600)) * 100;

  return (
    <RejectionContainer>
      <VStack spacing={8} align="stretch">
        <RejectionIconStyle>
          <CloseIcon color="red.500" w={24} h={24} />
        </RejectionIconStyle>

        <Box textAlign="center">
          <Heading size="lg" mb={2} color="red.600">
            Application Rejected
          </Heading>
          <Text color="gray.600" fontSize="md">
            {customer
              ? `${customer.name}'s application has been rejected.`
              : "The application has been rejected."}
          </Text>
        </Box>

        {/* Auto-Delete Warning */}
        <Box bg="red.50" border="2px solid #fc8181" borderRadius="8px" p={4}>
          <HStack spacing={3} mb={3}>
            <TimeIcon color="red.600" />
            <Heading size="sm" color="red.600">
              Auto-Delete Countdown
            </Heading>
          </HStack>
          
          <Progress 
            value={progressPercent} 
            colorScheme="red" 
            size="lg" 
            borderRadius="full"
            mb={3}
          />
          
          <HStack justifyContent="space-around" mb={2}>
            <Box textAlign="center">
              <Text fontSize="2xl" fontWeight="bold" color="red.600">
                {String(timeRemaining.hours).padStart(2, '0')}
              </Text>
              <Text fontSize="xs" color="gray.600">Hours</Text>
            </Box>
            <Text fontSize="2xl" fontWeight="bold" color="red.600">:</Text>
            <Box textAlign="center">
              <Text fontSize="2xl" fontWeight="bold" color="red.600">
                {String(timeRemaining.minutes).padStart(2, '0')}
              </Text>
              <Text fontSize="xs" color="gray.600">Minutes</Text>
            </Box>
            <Text fontSize="2xl" fontWeight="bold" color="red.600">:</Text>
            <Box textAlign="center">
              <Text fontSize="2xl" fontWeight="bold" color="red.600">
                {String(timeRemaining.seconds).padStart(2, '0')}
              </Text>
              <Text fontSize="xs" color="gray.600">Seconds</Text>
            </Box>
          </HStack>
          
          <Text fontSize="xs" color="gray.600" textAlign="center">
            This record will be automatically deleted from the system in the time shown above.
          </Text>
        </Box>

        {/* Reapply Information */}
        <Alert status="info" borderRadius="6px">
          <AlertIcon />
          <Box textAlign="left">
            <Text fontSize="sm" fontWeight={600} mb={1}>Can the customer reapply?</Text>
            <Text fontSize="sm">
              Yes, the customer can reapply after 7 days if they believe the rejection was made in error.
            </Text>
          </Box>
        </Alert>

        {/* Customer Details */}
        {customer && (
          <Box borderTop="2px solid #fed7d7" pt={6}>
            <Text fontSize="sm" color="gray.600" mb={4} fontWeight={600}>
              REJECTED CUSTOMER DETAILS
            </Text>
            <SimpleGrid columns={2} spacing={4}>
              <Box bg="red.50" p={4} borderRadius="8px">
                <Text fontSize="xs" color="gray.600" mb={1} fontWeight={600}>
                  Name
                </Text>
                <Text fontWeight={700}>{customer.name}</Text>
              </Box>
              
              <Box bg="red.50" p={4} borderRadius="8px">
                <Text fontSize="xs" color="gray.600" mb={1} fontWeight={600}>
                  Email
                </Text>
                <Text fontWeight={600} fontSize="sm">{customer.email}</Text>
              </Box>

              <Box bg="red.50" p={4} borderRadius="8px">
                <Text fontSize="xs" color="gray.600" mb={1} fontWeight={600}>
                  Rejected Date
                </Text>
                <Text fontWeight={600} fontSize="sm">
                  {customer.rejectedAt
                    ? new Date(customer.rejectedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric"
                      })
                    : "N/A"}
                </Text>
              </Box>

              <Box bg="red.50" p={4} borderRadius="8px">
                <Text fontSize="xs" color="gray.600" mb={1} fontWeight={600}>
                  Delete Time
                </Text>
                <Text fontWeight={600} fontSize="sm">
                  {customer.rejectedAt
                    ? new Date(new Date(customer.rejectedAt).getTime() + 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })
                    : "N/A"}
                </Text>
              </Box>
            </SimpleGrid>
          </Box>
        )}

        <Button
          colorScheme="red"
          variant="outline"
          size="lg"
          onClick={handleBackToDashboard}
          rightIcon={<ArrowForwardIcon />}
        >
          Back to Dashboard
        </Button>
      </VStack>
    </RejectionContainer>
  );
};

export default RejectionDetailsPage;
