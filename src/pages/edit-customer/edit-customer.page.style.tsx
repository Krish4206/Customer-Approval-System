import styled from "@emotion/styled";
import { Box } from "@chakra-ui/react";

export const EditFormContainer = styled(Box)`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  margin: 0 auto;
`;

export const FormGroupStyle = styled(Box)`
  margin-bottom: 16px;

  label {
    display: block;
    font-weight: 600;
    margin-bottom: 8px;
    color: #2d3748;
    font-size: 14px;
  }

  input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 14px;
    transition: border-color 0.2s;

    &:focus {
      outline: none;
      border-color: #4299e1;
      box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
    }
  }
`;

export const FormActionsStyle = styled(Box)`
  display: flex;
  gap: 12px;
  margin-top: 24px;
  justify-content: center;
`;
