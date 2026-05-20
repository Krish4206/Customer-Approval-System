import { Box, Container, Spinner, Center, Flex, Text } from "@chakra-ui/react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { CustomerProvider } from "./context/CustomerContext";
import ErrorBoundary from "./components/ErrorBoundary";
import { lazy, Suspense } from "react";

const DashboardPage = lazy(() => import("./pages/dashboard/dashboard.page"));
const CustomerDetailsPage = lazy(() => import("./pages/customer-details/customer-details.page"));
const EditCustomerPage = lazy(() => import("./pages/edit-customer/edit-customer.page"));
const ApprovalSuccessPage = lazy(() => import("./pages/approval-success/approval-success.page"));
const RejectionDetailsPage = lazy(() => import("./pages/rejection-details/rejection-details.page"));
const ErrorPage = lazy(() => import("./pages/error/error.page"));

const PageLoader = () => (
  <Center minH="100vh" bg="#f1f5f9">
    <Spinner thickness="4px" speed="0.65s" emptyColor="gray.200" color="#6366f1" size="xl" />
  </Center>
);

const AppHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isDashboard = location.pathname === "/";

  return (
    <Box bg="white" borderBottom="1px solid" borderColor="gray.200" position="sticky" top={0} zIndex={100} boxShadow="0 1px 3px rgba(0,0,0,0.04)">
      <Container maxW="1200px" px={{ base: 4, md: 6 }}>
        <Flex h="64px" align="center" justify="space-between">
          <Flex align="center" gap={3} cursor="pointer" onClick={() => navigate("/")}>
            <Box w="36px" h="36px" borderRadius="10px" bg="linear-gradient(135deg,#6366f1,#4f46e5)" display="flex" alignItems="center" justifyContent="center" color="white" fontWeight={800} fontSize="16px">C</Box>
            <Box>
              <Text fontWeight={700} fontSize="16px" color="#1e293b" lineHeight="1.2">Customer Approval</Text>
              <Text fontSize="11px" color="#94a3b8" fontWeight={500}>Management System</Text>
            </Box>
          </Flex>
          <Flex display={{ base: "none", md: "flex" }} align="center" gap={6} fontSize="14px" color="#64748b" fontWeight={500}>
            <Box cursor="pointer" fontWeight={isDashboard ? 700 : 500} color={isDashboard ? "#6366f1" : "#64748b"} borderBottom={isDashboard ? "2px solid #6366f1" : "2px solid transparent"} pb={1} transition="all 0.2s" _hover={{ color: "#6366f1" }} onClick={() => navigate("/")}>Dashboard</Box>
          </Flex>
          <Flex align="center" gap={3}>
            <Box w="32px" h="32px" borderRadius="full" bg="linear-gradient(135deg,#6366f1,#4f46e5)" display="flex" alignItems="center" justifyContent="center" color="white" fontSize="14px" fontWeight={700} cursor="pointer">A</Box>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <CustomerProvider>
        <Router>
          <Box minH="100vh" bg="#f1f5f9">
            <AppHeader />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/customer-details" element={<ErrorBoundary><CustomerDetailsPage /></ErrorBoundary>} />
                <Route path="/edit-customer" element={<ErrorBoundary><EditCustomerPage /></ErrorBoundary>} />
                <Route path="/approval-success" element={<ApprovalSuccessPage />} />
                <Route path="/rejection-details" element={<RejectionDetailsPage />} />
                <Route path="/error" element={<ErrorPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </Box>
        </Router>
      </CustomerProvider>
    </ErrorBoundary>
  );
}

export default App;