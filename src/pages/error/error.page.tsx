import { Box, VStack, Text, Button, Heading } from "@chakra-ui/react";
import { ArrowBackIcon, WarningTwoIcon } from "@chakra-ui/icons";
import { useErrorPageController } from "./error.page.controller";
import { ErrorContainer, ErrorIconWrap } from "./error.page.style";

const ErrorPage = () => {
  const { handleGoHome, handleGoBack } = useErrorPageController();

  return (
    <ErrorContainer>
      <VStack spacing={6} align="stretch">
        <ErrorIconWrap>
          <WarningTwoIcon color="white" w={8} h={8} />
        </ErrorIconWrap>
        <Box>
          <Heading size="lg" mb={2} color="#1e293b" fontWeight={800}>Something Went Wrong</Heading>
          <Text color="#64748b" fontSize="15px">An unexpected error occurred while processing your request.</Text>
        </Box>
        <Box bg="#f8fafc" p={4} borderRadius="12px" border="1px solid #e2e8f0">
          <Text fontSize="13px" color="#6b7280">Please try again or contact support if the problem persists.</Text>
        </Box>
        <VStack spacing={3}>
          <Button size="lg" width="100%" onClick={handleGoHome}>Go to Dashboard</Button>
          <Button variant="secondary" size="lg" width="100%" onClick={handleGoBack} leftIcon={<ArrowBackIcon />}>Go Back</Button>
        </VStack>
      </VStack>
    </ErrorContainer>
  );
};

export default ErrorPage;