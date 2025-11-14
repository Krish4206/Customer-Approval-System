import {
  Box,
  VStack,
  Text,
  Button,
  Heading,
} from "@chakra-ui/react";
import { ArrowBackIcon, WarningTwoIcon } from "@chakra-ui/icons";
import { useErrorPageController } from "./error.page.controller";
import {
  ErrorContainer,
  ErrorCodeStyle,
  ErrorMessageStyle,
} from "./error.page.style";

const ErrorPage = () => {
  const { handleGoHome, handleGoBack } = useErrorPageController();

  return (
    <ErrorContainer>
      <VStack spacing={6} align="stretch">
        <WarningTwoIcon color="red.500" w={20} h={20} mx="auto" />

        <Box>
          <ErrorCodeStyle>Oops!</ErrorCodeStyle>
          <Heading size="lg" mb={2} color="red.600">
            Something Went Wrong
          </Heading>
          <Text color="gray.600">
            An unexpected error occurred while processing your request.
          </Text>
        </Box>

        <ErrorMessageStyle>
          <Text fontSize="sm">
            Please try again or contact support if the problem persists.
          </Text>
        </ErrorMessageStyle>

        <VStack spacing={3}>
          <Button
            colorScheme="blue"
            size="lg"
            width="100%"
            onClick={handleGoHome}
          >
            Go to Dashboard
          </Button>
          <Button
            colorScheme="gray"
            variant="outline"
            size="lg"
            width="100%"
            onClick={handleGoBack}
            leftIcon={<ArrowBackIcon />}
          >
            Go Back
          </Button>
        </VStack>
      </VStack>
    </ErrorContainer>
  );
};

export default ErrorPage;
