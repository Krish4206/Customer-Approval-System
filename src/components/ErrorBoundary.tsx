import { Component, ErrorInfo, ReactNode } from "react";
import { Box, VStack, Text, Button, Heading } from "@chakra-ui/react";
import { WarningTwoIcon } from "@chakra-ui/icons";

interface Props { children: ReactNode; fallback?: ReactNode; }
interface State { hasError: boolean; error: Error | null; }

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error: Error): State { return { hasError: true, error }; }
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void { console.error("[ErrorBoundary]", error, errorInfo); }
  handleReset = () => this.setState({ hasError: false, error: null });

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (<Box minH="400px" display="flex" alignItems="center" justifyContent="center" bg="white" borderRadius="12px" p={8} maxW="500px" mx="auto" mt={8} boxShadow="0 1px 3px rgba(0,0,0,0.1)">
        <VStack spacing={4} textAlign="center">
          <WarningTwoIcon color="red.500" w={16} h={16} />
          <Heading size="lg" color="red.600">Something Went Wrong</Heading>
          <Text color="gray.600" fontSize="sm">{this.state.error?.message || "An unexpected error occurred."}</Text>
          <Button colorScheme="blue" onClick={this.handleReset}>Try Again</Button>
        </VStack>
      </Box>);
    }
    return this.props.children;
  }
}
export default ErrorBoundary;