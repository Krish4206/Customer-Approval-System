import styled from "@emotion/styled";
import { Box } from "@chakra-ui/react";

export const SuccessContainer = styled(Box)`
  background: white;
  border-radius: 12px;
  padding: 48px 32px;
  box-shadow: 0 4px 12px rgba(72, 187, 120, 0.15);
  max-width: 700px;
  margin: 0 auto;
  border-top: 4px solid #48bb78;
`;

export const SuccessIconStyle = styled(Box)`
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

export const SuccessMessageStyle = styled(Box)`
  background: #f0fff4;
  border-left: 4px solid #48bb78;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
`;
