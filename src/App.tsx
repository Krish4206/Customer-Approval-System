import { Box, Container } from "@chakra-ui/react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { CustomerProvider } from "./context/CustomerContext";
import DashboardPage from "./pages/dashboard/dashboard.page";
import CustomerDetailsPage from "./pages/customer-details/customer-details.page";
import EditCustomerPage from "./pages/edit-customer/edit-customer.page";
import ApprovalSuccessPage from "./pages/approval-success/approval-success.page";
import RejectionDetailsPage from "./pages/rejection-details/rejection-details.page";
import ErrorPage from "./pages/error/error.page";

function App() {
  return (
    <CustomerProvider>
      <Router>
        <Box bg="bg.surface" minH="100vh">
          {/* Top maroon header similar to Axis Bank */}
          <Box bg="axis.500" color="white" py={3} px={6}>
            <Container maxW="7xl" display="flex" alignItems="center" justifyContent="space-between">
              <Box fontWeight={700} fontSize="lg">AXIS BANK</Box>
              <Box display="flex" gap={4} alignItems="center" fontSize="sm">
                <Box _hover={{ textDecoration: 'underline', cursor: 'pointer' }}>Explore Products</Box>
                <Box _hover={{ textDecoration: 'underline', cursor: 'pointer' }}>Make Payments</Box>
                <Box _hover={{ textDecoration: 'underline', cursor: 'pointer' }}>Support</Box>
                <Box bg="white" color="axis.500" px={4} py={1} borderRadius="md" fontWeight={600}>Login</Box>
              </Box>
            </Container>
          </Box>

          <Container maxW="7xl" py={8}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/customer-details" element={<CustomerDetailsPage />} />
              <Route path="/edit-customer" element={<EditCustomerPage />} />
              <Route path="/approval-success" element={<ApprovalSuccessPage />} />
              <Route path="/rejection-details" element={<RejectionDetailsPage />} />
              <Route path="/error" element={<ErrorPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Container>
        </Box>
      </Router>
    </CustomerProvider>
  );
}

export default App;
