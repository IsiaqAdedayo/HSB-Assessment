import styled from "styled-components";

export const ProviderHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
`;

export const ProviderAvatar = styled.div`
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: #f4edf4;
  color: #57365e;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.04em;
`;

export const ProviderIdentity = styled.div`
  min-width: 0;
`;

export const ProviderName = styled.h2`
  margin: 0;
  color: #211a24;
  font-size: 21px;
  font-weight: 650;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
`;

export const ProviderSlug = styled.p`
  margin: 5px 0 0;
  color: #77717b;
  font-size: 13px;
`;

export const CurrentService = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  margin-bottom: 28px;
  border: 1px solid #eee9ef;
  border-radius: 12px;
  background: #faf8fa;

  span {
    color: #77717b;
    font-size: 12px;
  }

  strong {
    color: #57365e;
    font-size: 14px;
    font-weight: 600;
  }
`;

export const SectionHeading = styled.h3`
  margin: 0 0 16px;
  color: #211a24;
  font-size: 16px;
  font-weight: 600;
`;

export const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`;

export const CategoryCard = styled.article`
  min-width: 0;
  overflow: hidden;
  border: 1px solid #eee9ef;
  border-radius: 12px;
  background: #ffffff;
`;

export const CategoryImage = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  background: #f4edf4;

  img {
    object-fit: cover;
    transition: transform 200ms ease;
  }

  @media (prefers-reduced-motion: no-preference) {
    ${CategoryCard}:hover & img {
      transform: scale(1.04);
    }
  }
`;

export const CategoryName = styled.p`
  margin: 0;
  padding: 12px;
  color: #514a55;
  font-size: 13px;
  font-weight: 600;
`;

export const FeedbackMessage = styled.div`
  padding: 20px;
  border: 1px solid #eee9ef;
  border-radius: 12px;
  color: #77717b;
  font-size: 14px;

  h3 {
    margin: 0 0 8px;
    color: #211a24;
    font-size: 16px;
  }

  p {
    margin: 0;
    line-height: 1.6;
  }
`;

export const RetryButton = styled.button`
  min-height: 40px;
  margin-top: 14px;
  padding: 0 16px;
  border: 1px solid #57365e;
  border-radius: 8px;
  background: #57365e;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #44294a;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 3px solid #c9a8ce;
    outline-offset: 3px;
  }
`;
