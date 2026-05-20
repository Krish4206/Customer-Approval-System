import styled from "@emotion/styled";
import { Box } from "@chakra-ui/react";

export const EditFormContainer = styled(Box)`max-width:640px;margin:32px auto;background:white;border-radius:20px;padding:36px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border:1px solid #e2e8f0`;
export const FormGroupStyle = styled(Box)`margin-bottom:20px;label{display:block;font-weight:600;margin-bottom:8px;color:#1e293b;font-size:14px}`;
export const InputStyle = styled("input")<{hasError?:boolean}>`width:100%;padding:12px 16px;border:1.5px solid ${p=>p.hasError?"#ef4444":"#e2e8f0"};border-radius:10px;font-size:14px;transition:all 0.2s;outline:none;background:#f8fafc;color:#1e293b;&:focus{border-color:${p=>p.hasError?"#ef4444":"#6366f1"};background:white;box-shadow:0 0 0 3px ${p=>p.hasError?"rgba(239,68,68,0.1)":"rgba(99,102,241,0.1)"}}&::placeholder{color:#94a3b8}`;
export const FormErrorStyle = styled(Box)`color:#ef4444;font-size:13px;margin-top:6px;font-weight:500;display:flex;align-items:center;gap:4px`;
export const FormActionsStyle = styled(Box)`display:flex;gap:12px;margin-top:32px;justify-content:flex-end;padding-top:24px;border-top:1px solid #f1f5f9`;