import styled from "@emotion/styled";
import { Box } from "@chakra-ui/react";

export const DetailsContainer = styled(Box)`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 900px;
  margin: 0 auto;
`;

export const DetailRowStyle = styled(Box)`
  padding: 16px 0;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &:last-child {
    border-bottom: none;
  }
`;

export const ActionButtonContainerStyle = styled(Box)`
  margin-top: 32px;
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
`;
