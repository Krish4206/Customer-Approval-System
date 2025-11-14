import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Box, Button } from "@chakra-ui/react";

export const DashboardContainer = styled(Box)`
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 20px;
  padding: 48px;
  min-height: 100vh;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.03);
`;

export const TabButtonStyle = css`
  font-weight: 700;
  padding: 12px 24px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-size: 14px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
`;


export const TabsRail = styled(Box)`
  display: flex;
  gap: 10px;
  padding: 8px;
  background: #ffffff; /* white rail to contrast with page */
  border-radius: 12px;
  border: 1px solid rgba(11,15,20,0.04);
  box-shadow: 0 2px 8px rgba(11,15,20,0.03);
`;

export const HR = styled(Box)`
  height: 1px;
  background: linear-gradient(90deg, rgba(11,15,20,0.04), rgba(11,15,20,0.02));
  margin: 18px 0;
  border-radius: 1px;
`;
export const CustomerCardStyle = styled(Box)`
  padding: 22px;
  border: none;
  border-radius: 12px;
  margin-bottom: 16px;
  background: #ffffff;
  box-shadow: 0 6px 20px rgba(18, 20, 25, 0.04);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  border-left: 6px solid #8b1538; /* Axis maroon */

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 36px rgba(11, 15, 20, 0.06);
    border-left-color: #6b102a;
  }
`;

export const ActionButtonStyle = styled(Button)`
  margin-right: 8px;
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.2s ease;

  &.primary {
    background: #8b1538;
    color: #fff;
    border: none;

    &:hover {
      background: #6b102a;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(107, 16, 42, 0.12);
    }
  }

  &.outline {
    background: transparent;
    color: #8b1538;
    border: 1px solid rgba(139,21,56,0.12);

    &:hover {
      background: rgba(139,21,56,0.04);
      transform: translateY(-2px);
    }
  }
`;

export const StatusBadgeStyle = styled(Box)`
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  display: inline-block;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &.approved {
    background: linear-gradient(135deg, #2f9e44 0%, #2b8a3e 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(47, 158, 68, 0.18);
  }

  &.pending {
    background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    color: #222;
    box-shadow: 0 4px 12px rgba(245, 158, 11, 0.12);
  }

  &.rejected {
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.12);
  }
`;
