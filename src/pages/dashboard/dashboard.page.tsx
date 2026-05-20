import {
  Box,
  Text,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
} from "@chakra-ui/react";
import { CheckIcon, CloseIcon, ViewIcon, EditIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import { useDashboardController } from "./dashboard.page.controller";
import {
  DashboardContainer,
  HeaderSection,
  StatsRow,
  StatCard,
  TabBar,
  TabItem,
  CustomerGrid,
  CustomerCardStyle,
  StatusBadgeStyle,
  EmptyState,
  ChartSection,
  ChartCard,
  LegendRow,
  LegendItem,
} from "./dashboard.page.style";
import { Customer } from "../../types";
import { DonutChart, BarChart } from "../../components/StatusChart";

const DashboardPage = () => {
  const navigate = useNavigate();
  const {
    activeTab,
    setActiveTab,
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
    tabCounts,
    maxBarValue,
  } = useDashboardController();

  const CustomerCard = ({ customer }: { customer: Customer }) => (
    <CustomerCardStyle>
      <div className="card-header">
        <Box>
          <div className="customer-name">{customer.name}</div>
          <div className="customer-email">{customer.email}</div>
        </Box>
        <StatusBadgeStyle className={customer.status}>
          {customer.status === "pending" ? "⏳ Pending" : customer.status === "approved" ? "✓ Approved" : "✗ Rejected"}
        </StatusBadgeStyle>
      </div>

      <div className="card-body">
        <div className="info-row">
          <span>📞</span>
          <span>{customer.phone}</span>
        </div>
        <div className="info-row">
          <span>📍</span>
          <span><strong>Address:</strong> {customer.address}, {customer.city}</span>
        </div>
        <div className="info-row">
          <span>📅</span>
          <span><strong>Applied:</strong> {new Date(customer.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
        </div>
      </div>

      <div className="card-actions">
        <Button
          size="sm"
          variant="secondary"
          leftIcon={<ViewIcon />}
          onClick={() =>
            navigate("/customer-details", {
              state: { customerId: customer.id },
            })
          }
        >
          View
        </Button>
        
        {customer.status === "pending" && (
          <>
            <Button
              size="sm"
              bg="linear-gradient(135deg, #10b981, #059669)"
              color="white"
              _hover={{
                bg: "linear-gradient(135deg, #059669, #047857)",
                boxShadow: "0 4px 12px rgba(16,185,129,0.4)",
              }}
              leftIcon={<CheckIcon />}
              onClick={() => handleApproveClick(customer.id)}
            >
              Approve
            </Button>
            <Button
              size="sm"
              bg="linear-gradient(135deg, #ef4444, #dc2626)"
              color="white"
              _hover={{
                bg: "linear-gradient(135deg, #dc2626, #b91c1c)",
                boxShadow: "0 4px 12px rgba(239,68,68,0.4)",
              }}
              leftIcon={<CloseIcon />}
              onClick={() => handleRejectClick(customer.id)}
            >
              Reject
            </Button>
          </>
        )}
      </div>
    </CustomerCardStyle>
  );

  const getTabColor = (value: string) => {
    switch (value) {
      case "pending": return "linear-gradient(135deg, #f59e0b, #d97706)";
      case "approved": return "linear-gradient(135deg, #10b981, #059669)";
      case "rejected": return "linear-gradient(135deg, #ef4444, #dc2626)";
      default: return "linear-gradient(135deg, #6366f1, #4f46e5)";
    }
  };

  return (
    <DashboardContainer>
      <HeaderSection>
        <h1>Customer Approval Dashboard</h1>
        <p>Manage and review customer applications</p>
      </HeaderSection>

      {/* Stats Cards */}
      <StatsRow>
        <StatCard gradient="linear-gradient(135deg, #6366f1, #4f46e5)">
          <span className="stat-icon">📊</span>
          <div className="stat-number">{tabCounts.all}</div>
          <div className="stat-label">Total Customers</div>
        </StatCard>
        <StatCard gradient="linear-gradient(135deg, #f59e0b, #d97706)">
          <span className="stat-icon">⏳</span>
          <div className="stat-number">{tabCounts.pending}</div>
          <div className="stat-label">Pending Review</div>
        </StatCard>
        <StatCard gradient="linear-gradient(135deg, #10b981, #059669)">
          <span className="stat-icon">✓</span>
          <div className="stat-number">{tabCounts.approved}</div>
          <div className="stat-label">Approved</div>
        </StatCard>
        <StatCard gradient="linear-gradient(135deg, #ef4444, #dc2626)">
          <span className="stat-icon">✗</span>
          <div className="stat-number">{tabCounts.rejected}</div>
          <div className="stat-label">Rejected</div>
        </StatCard>
      </StatsRow>

      {/* Graphical Charts Section */}
      <ChartSection>
        {/* Donut Chart */}
        <ChartCard>
          <div className="chart-title">📈 Status Distribution</div>
          <div className="chart-body">
            <DonutChart
              pending={tabCounts.pending}
              approved={tabCounts.approved}
              rejected={tabCounts.rejected}
              total={tabCounts.all}
            />
          </div>
          <LegendRow>
            <LegendItem>
              <span className="dot" style={{ background: "#f59e0b" }} />
              Pending ({tabCounts.pending})
            </LegendItem>
            <LegendItem>
              <span className="dot" style={{ background: "#10b981" }} />
              Approved ({tabCounts.approved})
            </LegendItem>
            <LegendItem>
              <span className="dot" style={{ background: "#ef4444" }} />
              Rejected ({tabCounts.rejected})
            </LegendItem>
          </LegendRow>
        </ChartCard>

        {/* Bar Chart */}
        <ChartCard>
          <div className="chart-title">📊 Status Comparison</div>
          <div className="chart-body">
            <BarChart
              pending={tabCounts.pending}
              approved={tabCounts.approved}
              rejected={tabCounts.rejected}
              maxValue={maxBarValue}
            />
          </div>
        </ChartCard>
      </ChartSection>

      {/* Tab Navigation */}
      <TabBar>
        {tabs.map((tab) => (
          <TabItem
            key={tab.value}
            active={activeTab === tab.value}
            tabColor={getTabColor(tab.value)}
            onClick={() => setActiveTab(tab.value)}
          >
            {tab.label} {tabCounts[tab.value] > 0 && `(${tabCounts[tab.value]})`}
          </TabItem>
        ))}
      </TabBar>

      {/* Customers Grid */}
      {filteredCustomers.length > 0 ? (
        <CustomerGrid>
          {filteredCustomers.map((customer) => (
            <CustomerCard key={customer.id} customer={customer} />
          ))}
        </CustomerGrid>
      ) : (
        <EmptyState>
          <div className="empty-icon">📭</div>
          <h3>No Customers Found</h3>
          <p>There are no customers in this category yet.</p>
        </EmptyState>
      )}

      {/* Approval Modal */}
      <Modal
        isOpen={approvalModal.isOpen}
        onClose={() => setApprovalModal({ isOpen: false, customerId: null })}
        isCentered
      >
        <ModalOverlay backdropFilter="blur(8px)" />
        <ModalContent>
          <ModalHeader>✓ Confirm Approval</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box bg="green.50" p={4} borderRadius="10px" borderLeft="4px solid #10b981">
              <Text color="green.800" fontWeight={500}>
                Please make sure the customer's documents are verified successfully before approving.
              </Text>
            </Box>
          </ModalBody>
          <ModalFooter gap={3}>
            <Button
              variant="ghost"
              onClick={() => setApprovalModal({ isOpen: false, customerId: null })}
            >
              Cancel
            </Button>
            <Button
              bg="linear-gradient(135deg, #10b981, #059669)"
              color="white"
              _hover={{
                bg: "linear-gradient(135deg, #059669, #047857)",
                boxShadow: "0 4px 12px rgba(16,185,129,0.4)",
              }}
              onClick={() => {
                if (approvalModal.customerId) {
                  handleApproveConfirm(approvalModal.customerId);
                }
              }}
            >
              Yes, Approve
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Rejection Modal */}
      <Modal
        isOpen={rejectionModal.isOpen}
        onClose={() => setRejectionModal({ isOpen: false, customerId: null })}
        isCentered
      >
        <ModalOverlay backdropFilter="blur(8px)" />
        <ModalContent>
          <ModalHeader>✗ Rejection Options</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box bg="orange.50" p={4} borderRadius="10px" borderLeft="4px solid #f59e0b">
              <Text color="orange.800" fontWeight={500} mb={2}>
                Choose an action for this customer:
              </Text>
              <Text fontSize="sm" color="orange.700">
                You can edit their details before rejecting, or reject directly.
              </Text>
            </Box>
          </ModalBody>
          <ModalFooter gap={3}>
            <Button
              variant="secondary"
              leftIcon={<EditIcon />}
              onClick={() => {
                setRejectionModal({ isOpen: false, customerId: null });
                navigate("/edit-customer", {
                  state: { customerId: rejectionModal.customerId },
                });
              }}
            >
              Edit & Resubmit
            </Button>
            <Button
              bg="linear-gradient(135deg, #ef4444, #dc2626)"
              color="white"
              _hover={{
                bg: "linear-gradient(135deg, #dc2626, #b91c1c)",
                boxShadow: "0 4px 12px rgba(239,68,68,0.4)",
              }}
              onClick={() => {
                if (rejectionModal.customerId) {
                  handleRejectConfirm(rejectionModal.customerId);
                }
              }}
            >
              Reject
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </DashboardContainer>
  );
};

export default DashboardPage;