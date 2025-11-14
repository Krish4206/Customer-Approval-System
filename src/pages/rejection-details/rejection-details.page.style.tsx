import styled from "@emotion/styled";
import { Box } from "@chakra-ui/react";

export const RejectionContainer = styled(Box)`
  background: white;
  border-radius: 12px;
  padding: 48px 32px;
  box-shadow: 0 4px 12px rgba(245, 101, 101, 0.15);
  max-width: 700px;
  margin: 0 auto;
  border-top: 4px solid #f56565;
`;

export const RejectionIconStyle = styled(Box)`
  text-align: center;
  margin-bottom: 24px;
  animation: scaleIn 0.8s ease-out;

  @keyframes scaleIn {
    from {
      transform: scale(0);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
`;

export const RejectionMessageStyle = styled(Box)`
  background: #fed7d7;
  border: 2px solid #fc8181;
  border-radius: 8px;
  padding: 16px;
  margin: 20px 0;
  color: #742a2a;
`;
