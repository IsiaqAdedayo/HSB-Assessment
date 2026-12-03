import styled from "styled-components";

export const RelatedServicesSection = styled.section`
  margin-top: 64px;
  padding-top: 36px;
  border-top: 1px solid #eee9ef;
`;

export const RelatedServicesHeader = styled.header`
  margin-bottom: 22px;
`;

export const RelatedServicesTitle = styled.h2`
  margin: 0;
  color: #211a24;
  font-size: clamp(20px, 3vw, 25px);
  font-weight: 600;
  letter-spacing: -0.03em;
`;

export const RelatedServicesDescription = styled.p`
  margin: 8px 0 0;
  color: #77717b;
  font-size: 14px;
  line-height: 1.6;
`;

export const RelatedServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px 18px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 750px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 14px;
  }

  @media (max-width: 430px) {
    grid-template-columns: 1fr;
  }
`;

export const RelatedServicesFeedback = styled.div`
  padding: 20px;
  border: 1px solid #eee9ef;
  border-radius: 12px;
  color: #77717b;
  font-size: 14px;

  p {
    margin: 0;
  }
`;

export const RetryButton = styled.button`
  margin-top: 12px;
  padding: 9px 14px;
  border: 1px solid #57365e;
  border-radius: 8px;
  background: #ffffff;
  color: #57365e;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #f4edf4;
  }

  &:focus-visible {
    outline: 3px solid #c9a8ce;
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
