import styled, { keyframes } from "styled-components";

const celebrationPop = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.35) rotate(-18deg);
  }

  70% {
    opacity: 1;
    transform: scale(1.12) rotate(5deg);
  }

  100% {
    transform: scale(1) rotate(0);
  }
`;

const checkDraw = keyframes`
  to {
    stroke-dashoffset: 0;
  }
`;

const sparkleFlash = keyframes`
  0%, 100% {
    opacity: 0.35;
    transform: scale(0.8);
  }

  50% {
    opacity: 1;
    transform: scale(1.15);
  }
`;

export const BookingDialog = styled.dialog`
  width: min(92vw, 480px);
  max-height: 90dvh;
  overflow-y: auto;
  padding: 0;
  border: none;
  border-radius: 18px;
  margin: auto;
  background: transparent;

  &::backdrop {
    background: rgba(20, 16, 24, 0.6);
    backdrop-filter: blur(3px);
  }

  &:focus {
    outline: none;
  }
`;

export const BookingFormContainer = styled.section`
  background: #fff;
  padding: 28px;
  border-radius: 18px;

  h3 {
    font-size: 1.25rem;
    font-weight: 650;
    margin-bottom: 8px;
    color: #242024;
  }

  p {
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 12px;
    color: #68616a;
  }

  @media (max-width: 480px) {
    padding: 24px 20px;
    border-radius: 18px;
  }
`;

export const BookingDialogHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 22px;
`;

export const CelebrationIcon = styled.svg`
  display: block;
  width: 56px;
  height: 56px;
  margin-bottom: 12px;
  overflow: visible;

  .badge {
    fill: #f0e7f1;
    stroke: #8b638a;
    stroke-width: 2;
    transform-origin: center;
    animation: ${celebrationPop} 550ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  }

  .check {
    fill: none;
    stroke: #57365e;
    stroke-width: 3.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 34;
    stroke-dashoffset: 34;
    animation: ${checkDraw} 350ms 350ms ease-out forwards;
  }

  .spark {
    fill: none;
    stroke: #c9a8ce;
    stroke-width: 2;
    stroke-linecap: round;
    transform-origin: center;
    animation: ${sparkleFlash} 900ms 250ms ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .badge,
    .check,
    .spark {
      animation: none;
    }

    .check {
      stroke-dashoffset: 0;
    }
  }
`;

export const CloseButton = styled.button`
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  background: #f4f1f4;
  color: #39313a;
  font-size: 1.25rem;
  cursor: pointer;

  &:hover {
    background: #eae4eb;
  }

  &:focus-visible {
    outline: 2px solid #8b638a;
    outline-offset: 3px;
  }
`;

export const BookingSummary = styled.div`
  padding: 16px;
  margin-bottom: 20px;
  border-radius: 12px;
  background: #f8f5f8;

  strong {
    display: block;
    margin-bottom: 6px;
    color: #29232b;
  }

  p {
    margin: 4px 0;
  }
`;

export const OpenBookingButton = styled.button`
  width: 100%;
  margin-top: 20px;
  padding: 15px;
  border: 0;
  border-radius: 10px;
  background: #8b638a;
  color: white;
  font: inherit;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #745073;
  }

  &:focus-visible {
    outline: 2px solid #8b638a;
    outline-offset: 3px;
  }
`;

export const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 20px 0;

  label {
    font-size: 0.9rem;
    font-weight: 500;
  }

  input {
    width: 100%;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font: inherit;
    box-sizing: border-box;
  }

  input:focus {
    outline: 2px solid #8b638a;
    outline-offset: 2px;
  }

  span {
    color: #c0392b;
    font-size: 0.8rem;
  }
`;

export const SubmitButton = styled.button`
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 8px;
  background: #8b638a;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover:not(:disabled) {
    background: #745073;
  }

  &:focus-visible {
    outline: 2px solid #8b638a;
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const FeedbackMessage = styled.p`
  color: #c0392b;
  font-size: 0.85rem;
  margin: 12px 0;
`;
