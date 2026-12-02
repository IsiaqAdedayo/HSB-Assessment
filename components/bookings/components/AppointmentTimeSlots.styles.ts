import styled from "styled-components";

export const SlotsContainer = styled.section`
  margin-top: 28px;

  h3 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 16px;
  }
`;

export const SlotsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
`;

export const SlotButton = styled.button<{ $selected: boolean }>`
  padding: 12px 8px;
  border: 1px solid ${({ $selected }) => ($selected ? "#8b638a" : "#ddd")};
  border-radius: 8px;
  background: ${({ $selected }) => ($selected ? "#f4edf4" : "#fff")};
  color: #333;
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: #8b638a;
  }

  &:focus-visible {
    outline: 2px solid #8b638a;
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

export const FeedbackMessage = styled.p`
  color: #666;
  font-size: 0.875rem;
  margin: 12px 0;

  button {
    display: block;
    margin-top: 8px;
  }
`;
