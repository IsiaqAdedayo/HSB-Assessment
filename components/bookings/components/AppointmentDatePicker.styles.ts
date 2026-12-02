import styled from "styled-components";

export const CalendarContainer = styled.section`
  width: 100%;
  max-width: 600px;

  h2 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 1rem;
  }

  .ant-picker-calendar {
    background: #fff;
  }

  .ant-picker-calendar-date {
    border-radius: 8px;
  }

  .ant-picker-calendar-date-today {
    border-color: #8b638a !important;
  }

  .ant-picker-cell-selected .ant-picker-calendar-date {
    background: #f4edf4;
  }

  .ant-picker-cell-disabled {
    opacity: 0.35;
  }
`;

export const FeedbackMessage = styled.div`
  padding: 1rem;
  color: #555;
  font-size: 0.9rem;

  button {
    display: block;
    margin-top: 0.75rem;
    cursor: pointer;
  }
`;
