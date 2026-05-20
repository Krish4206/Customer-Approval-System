import { Box, VStack, Text, Button, Heading, SimpleGrid, Alert, AlertIcon, Progress, HStack } from "@chakra-ui/react";
import { ArrowForwardIcon, CloseIcon, TimeIcon } from "@chakra-ui/icons";
import { useState, useEffect } from "react";
import { useRejectionDetailsController } from "./rejection-details.page.controller";
import { RejectionContainer, RejectionIconWrap, CountdownCard, DetailCard } from "./rejection-details.page.style";

const RejectionDetailsPage = () => {
  const { customer, handleBackToDashboard } = useRejectionDetailsController();
  const [timeRemaining, setTimeRemaining] = useState({ hours: 24, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!customer?.rejectedAt) return;
    const updateCountdown = () => {
      const deleteTime = new Date(customer.rejectedAt!).getTime() + 24 * 60 * 60 * 1000;
      const remaining = deleteTime - Date.now();
      if (remaining <= 0) setTimeRemaining({ hours: 0, minutes: 0, seconds: 0 });
      else setTimeRemaining({
        hours: Math.floor(remaining / (1000 * 60 * 60)),
        minutes: Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((remaining % (1000 * 60)) / 1000),
      });
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [customer?.rejectedAt]);

  const totalSecs = timeRemaining.hours * 3600 + timeRemaining.minutes * 60 + timeRemaining.seconds;
  const progress = ((24 * 3600 - totalSecs) / (24 * 3600)) * 100;

  return (<RejectionContainer><VStack spacing={8} align="stretch">
    <RejectionIconWrap><CloseIcon /></RejectionIconWrap>
    <Box><Heading size="xl" mb={2} color="#991b1b" fontWeight={800}>Application Rejected</Heading>
      <Text color="#6b7280" fontSize="16px">{customer ? `${customer.name}'s application has been rejected.` : "The application has been rejected."}</Text>
    </Box>
    <CountdownCard>
      <HStack spacing={3} mb={4} justifyContent="center"><TimeIcon color="#dc2626" w={5} h={5} /><Heading size="sm" color="#991b1b" fontWeight={700}>Auto-Delete Countdown</Heading></HStack>
      <Progress value={progress} colorScheme="red" size="lg" borderRadius="full" mb={4} bg="#fecaca" />
      <HStack justifyContent="center" spacing={4} mb={2}>
        <Box textAlign="center"><Text fontSize="36px" fontWeight="800" color="#dc2626" lineHeight="1">{String(timeRemaining.hours).padStart(2,'0')}</Text><Text fontSize="11px" color="#991b1b" fontWeight={600}>Hours</Text></Box>
        <Text fontSize="36px" fontWeight="800" color="#dc2626">:</Text>
        <Box textAlign="center"><Text fontSize="36px" fontWeight="800" color="#dc2626" lineHeight="1">{String(timeRemaining.minutes).padStart(2,'0')}</Text><Text fontSize="11px" color="#991b1b" fontWeight={600}>Minutes</Text></Box>
        <Text fontSize="36px" fontWeight="800" color="#dc2626">:</Text>
        <Box textAlign="center"><Text fontSize="36px" fontWeight="800" color="#dc2626" lineHeight="1">{String(timeRemaining.seconds).padStart(2,'0')}</Text><Text fontSize="11px" color="#991b1b" fontWeight={600}>Seconds</Text></Box>
      </HStack>
      <Text fontSize="12px" color="#991b1b" fontWeight={500}>This record will be automatically deleted from the system.</Text>
    </CountdownCard>
    <Alert status="info" borderRadius="12px" bg="#eef2ff" border="1px solid #c7d2fe">
      <AlertIcon color="#6366f1" />
      <Box textAlign="left"><Text fontSize="13px" fontWeight={700} mb={1} color="#4338ca">Can the customer reapply?</Text><Text fontSize="13px" color="#6b7280">Yes, the customer can reapply after 7 days if they believe the rejection was made in error.</Text></Box>
    </Alert>
    {customer && <Box pt={4}><Text fontSize="11px" fontWeight={700} textTransform="uppercase" letterSpacing="1px" color="#6b7280" mb={4} textAlign="left">Rejected Customer Details</Text>
      <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={3}>
        <DetailCard><div className="label">Name</div><div className="value">{customer.name}</div></DetailCard>
        <DetailCard><div className="label">Email</div><div className="value">{customer.email}</div></DetailCard>
        <DetailCard><div className="label">Rejected Date</div><div className="value">{customer.rejectedAt ? new Date(customer.rejectedAt).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"}) : "N/A"}</div></DetailCard>
        <DetailCard><div className="label">Delete Time</div><div className="value">{customer.rejectedAt ? new Date(new Date(customer.rejectedAt).getTime()+24*60*60*1000).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}) : "N/A"}</div></DetailCard>
      </SimpleGrid></Box>}
    <Button variant="secondary" size="lg" onClick={handleBackToDashboard} rightIcon={<ArrowForwardIcon />} mt={4}>Back to Dashboard</Button>
  </VStack></RejectionContainer>);
};

export default RejectionDetailsPage;