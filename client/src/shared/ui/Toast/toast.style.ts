import styled, { keyframes } from "styled-components";
import * as ToastPrimitive from '@radix-ui/react-toast';
import { ToastType } from "./types";
import { toastStyles } from "./config";
const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(calc(100% + 16px));
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideOut = keyframes`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(calc(100% + 16px));
  }
`;

export const ToastViewport = styled(ToastPrimitive.Viewport)`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;

  display: flex;
  flex-direction: column;
  gap: 12px;

  width: 380px;
  max-width: calc(100vw - 32px);

  margin: 0;
  padding: 0;
  list-style: none;

  outline: none;
`;

export const ToastRoot = styled(ToastPrimitive.Root)<{
  $type: ToastType;
}>`
  position: relative;

  display: flex;
  align-items: flex-start;
  gap: 12px;

  padding: 16px;
  border-radius: 12px;

  background: #fff;
  border: 1px solid
    ${({ $type }) => toastStyles[$type].border};

  box-shadow:
    0 4px 12px rgba(0, 0, 0, 0.06),
    0 12px 32px rgba(0, 0, 0, 0.08);

  &[data-state='open'] {
    animation: ${slideIn} 250ms ease-out;
  }

  &[data-state='closed'] {
    animation: ${slideOut} 200ms ease-in;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none !important;
  }
`;

export const Indicator = styled.div<{
  $type: ToastType;
}>`
  flex-shrink: 0;

  width: 10px;
  height: 10px;
  margin-top: 5px;

  border-radius: 50%;
  background: ${({ $type }) => toastStyles[$type].color};
`;

export const Content = styled.div`
  flex: 1;
  min-width: 0;
`;

export const Title = styled(ToastPrimitive.Title)`
  margin: 0;

  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: #18181b;
`;

export const Description = styled(ToastPrimitive.Description)`
  margin-top: 4px;

  font-size: 13px;
  line-height: 18px;
  color: #71717a;
`;

export const CloseButton = styled(ToastPrimitive.Close)`
  flex-shrink: 0;

  border: none;
  background: transparent;
  color: #a1a1aa;

  cursor: pointer;
  font-size: 20px;
  line-height: 1;

  padding: 0;

  &:hover {
    color: #18181b;
  }
`;