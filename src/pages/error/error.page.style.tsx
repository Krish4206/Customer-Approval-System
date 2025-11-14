import styled from "@emotion/styled";
import { Box } from "@chakra-ui/react";

export const ErrorContainer = styled(Box)`
  background: white;
  border-radius: 12px;
  padding: 40px 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  margin: 0 auto;
  text-align: center;
`;

export const ErrorCodeStyle = styled(Box)`
  font-size: 120px;
  font-weight: 900;
  color: #fc8181;
  margin-bottom: 20px;
  line-height: 1;
`;

export const ErrorMessageStyle = styled(Box)`
  background: #fed7d7;
  border: 2px solid #fc8181;
  border-radius: 8px;
  padding: 16px;
  margin: 20px 0;
  color: #742a2a;
`;
