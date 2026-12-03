import styled from "styled-components";

export const CalendarContainer = styled.section`
  width: 100%;
  max-width: 600px;

  h2 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: #211a24;
  }

  .ant-picker-calendar {
    background: #ffffff;
  }

  .ant-picker-calendar .ant-picker-header {
    border-bottom-color: #eee9ef;
  }

  .ant-picker-calendar .ant-picker-header button,
  .ant-picker-calendar .ant-picker-header-view {
    color: #57365e;
  }

  .ant-picker-calendar .ant-picker-header button:hover {
    color: #8b638a;
  }

  .ant-picker-calendar .ant-picker-content th {
    color: #77717b;
    font-weight: 500;
  }

  .ant-picker-calendar-date {
    border: 1px solid transparent;
    border-radius: 8px;
    transition:
      background 150ms ease,
      border-color 150ms ease;
  }

  /* Available dates */
  .ant-picker-cell-in-view:not(.ant-picker-cell-disabled)
    .ant-picker-calendar-date {
    background: #f0fdf4;
    border-color: #dcfce7;
  }

  .ant-picker-cell-in-view:not(.ant-picker-cell-disabled)
    .ant-picker-calendar-date-value {
    color: #166534;
    font-weight: 600;
  }

  /* Unavailable dates */
  .ant-picker-cell-disabled .ant-picker-calendar-date {
    background: #fafafa;
    border-color: transparent;
  }

  .ant-picker-cell-disabled .ant-picker-calendar-date-value {
    color: #a8a29e;
  }

  /* Selected date */
  .ant-picker-cell-selected .ant-picker-calendar-date {
    background: #57365e !important;
    border-color: #57365e !important;
  }

  .ant-picker-cell-selected .ant-picker-calendar-date-value {
    color: #ffffff !important;
    font-weight: 600;
  }

  /* Today's date */
  .ant-picker-cell-today .ant-picker-calendar-date {
    border: 1px solid #8b638a !important;
  }

  /* Hover */
  .ant-picker-cell-in-view:not(.ant-picker-cell-disabled):hover
    .ant-picker-calendar-date {
    background: #e9f5ec;
    border-color: #86c99b;
  }

  /* Keep selected treatment stronger than hover */
  .ant-picker-cell-selected .ant-picker-calendar-date {
    background: #57365e !important;
    border-color: #57365e !important;
  }

  .ant-picker-calendar
    .ant-picker-cell-in-view.ant-picker-cell-today
    .ant-picker-cell-inner::before {
    border: none !important;
  }

  /* Keyboard focus */
  .ant-picker-cell:focus-within .ant-picker-calendar-date {
    outline: 2px solid #c9a8ce;
    outline-offset: 2px;
  }

  .ant-select-dropdown
    .ant-select-item-option-selected.ant-select-item-option-active:not(
      .ant-select-item-option-disabled
    ),
  .ant-select-dropdown
    .ant-select-item-option-selected:not(.ant-select-item-option-disabled) {
    background: #f4edf4 !important;
    color: #333 !important;
  }

  .ant-select.ant-select-outlined:not(.ant-select-disabled):hover,
  .ant-radio-button-wrapper-checked:not(
      .ant-radio-button-wrapper-disabled
    ):first-child {
    border: 1px solid #8b638a !important;
    background: #f4edf4 !important;
    color: #333 !important;
  }
`;

export const CalendarLegend = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px 18px;
  margin-top: 14px;
`;

export const CalendarLegendItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #77717b;
  font-size: 12px;
`;

export const CalendarLegendSwatch = styled.span<{
  $status: "available" | "selected" | "unavailable" | "today";
}>`
  width: 10px;
  height: 10px;
  flex: 0 0 auto;
  border-radius: 50%;

  background: ${({ $status }) => {
    switch ($status) {
      case "available":
        return "#86efac";
      case "selected":
        return "#57365e";
      case "unavailable":
        return "#d6d3d1";
      case "today":
        return "#ffffff";
    }
  }};

  border: ${({ $status }) =>
    $status === "today" ? "2px solid #8b638a" : "1px solid transparent"};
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
