import { Box, VStack, Text, Button, Heading, SimpleGrid } from "@chakra-ui/react";
import { ArrowForwardIcon, CheckIcon } from "@chakra-ui/icons";
import { useApprovalSuccessController } from "./approval-success.page.controller";
import { SuccessContainer, SuccessIconWrap, DetailCard } from "./approval-success.page.style";

const ApprovalSuccessPage = () => {
  const { customer, handleBackToDashboard } = useApprovalSuccessController();

  return (<SuccessContainer><VStack spacing={8} align="stretch">
    <SuccessIconWrap><CheckIcon /></SuccessIconWrap>
    <Box><Heading size="xl" mb={2} color="#065f46" fontWeight={800}>Approval Successful!</Heading>
      <Text color="#6b7280" fontSize="16px">{customer ? `${customer.name} has been successfully approved.` : "Customer has been successfully approved."}</Text>
      <Box display="inline-block" mt={3} px={4} py={2} bg="#10b981" color="white" borderRadius="full" fontSize="14px" fontWeight={700}>✓ Status: Active</Box>
    </Box>
    <Box bg="#f0fdf4" borderRadius="12px" p={5} border="1px solid #d1fae5" textAlign="left">
      <VStack spacing={3} align="stretch">{["Account Activated","Full Access Granted","Welcome Email Sent","Notifications Enabled"].map(item => (
        <Box key={item} display="flex" alignItems="center" gap={3}>
          <Box w="24px" h="24px" borderRadius="full" bg="#10b981" display="flex" alignItems="center" justifyContent="center"><CheckIcon color="white" w={3} h={3} /></Box>
          <Text fontSize="14px" fontWeight={600} color="#065f46">{item}</Text>
        </Box>
      ))}</VStack>
    </Box>
    {customer && <Box pt={4}><Text fontSize="11px" fontWeight={700} textTransform="uppercase" letterSpacing="1px" color="#6b7280" mb={4} textAlign="left">Approved Customer Details</Text>
      <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={3}>
        <DetailCard><div className="label">Name</div><div className="value">{customer.name}</div></DetailCard>
        <DetailCard><div className="label">Email</div><div className="value">{customer.email}</div></DetailCard>
        <DetailCard><div className="label">Phone</div><div className="value">{customer.phone}</div></DetailCard>
        <DetailCard><div className="label">Status</div><div className="value" style={{color:"#10b981"}}>ACTIVE</div></DetailCard>
      </SimpleGrid></Box>}
    <Button bg="linear-gradient(135deg,#10b981,#059669)" color="white" size="lg" _hover={{bg:"linear-gradient(135deg,#059669,#047857)",boxShadow:"0 8px 25px rgba(16,185,129,0.35)"}} onClick={handleBackToDashboard} rightIcon={<ArrowForwardIcon />} mt={4}>Back to Dashboard</Button>
  </VStack></SuccessContainer>);
};

export default ApprovalSuccessPage;