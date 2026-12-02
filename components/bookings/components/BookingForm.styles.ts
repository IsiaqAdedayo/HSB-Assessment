import styled from "styled-components";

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
