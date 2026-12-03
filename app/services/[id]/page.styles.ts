import Link from "next/link";
import styled from "styled-components";

export const PageContainer = styled.main`
  width: min(1200px, calc(100% - 40px));
  margin: 0 auto;
  padding: 48px 0 80px;
`;

export const BackLink = styled(Link)`
  display: inline-block;
  margin-bottom: 32px;
  color: #57365e;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #8b638a;
    outline-offset: 4px;
  }
`;

export const DetailsLayout = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 16px;
  background: #eeeaf0;

  img {
    object-fit: cover;
  }

  span {
    display: grid;
    width: 100%;
    height: 100%;
    place-items: center;
    color: #77717b;
    font-size: 14px;
  }
`;

export const ServiceInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: 20px;
`;

export const CategoryLabel = styled.span`
  padding: 7px 12px;
  border-radius: 20px;
  background: #eee6f0;
  color: #57365e;
  font-size: 12px;
  font-weight: 600;
`;

export const ServiceName = styled.h1`
  margin: 20px 0 8px;
  color: #211a24;
  font-size: clamp(28px, 4vw, 40px);
  line-height: 1.2;
`;

export const ProviderName = styled.p`
  margin: 0;
  color: #77717b;
  font-size: 15px;
`;

export const ServicePrice = styled.p`
  margin: 20px 0 0;
  color: #57365e;
  font-size: 28px;
  font-weight: 700;
`;

export const Description = styled.p`
  margin-top: 14px;
  color: #77717b;
  font-size: 15px;
  line-height: 1.7;
`;

export const FeedbackMessage = styled.p`
  margin: 24px 0;
  color: #77717b;
  font-size: 15px;
`;

export const RetryButton = styled.button`
  padding: 12px 20px;
  border: 0;
  border-radius: 8px;
  background: #57365e;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 3px solid #c9a8ce;
    outline-offset: 3px;
  }
`;

export const ImageGallery = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
`;

export const MainImage = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 16px;
  background: #eeeaf0;

  img {
    object-fit: cover;
  }

  span {
    display: grid;
    width: 100%;
    height: 100%;
    place-items: center;
    color: #77717b;
  }
`;

export const ThumbnailList = styled.div`
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 2px 2px 8px;
`;

export const ThumbnailButton = styled.button<{ $active: boolean }>`
  position: relative;
  flex: 0 0 88px;
  aspect-ratio: 1;
  overflow: hidden;
  padding: 0;
  border: 2px solid ${({ $active }) => ($active ? "#57365e" : "transparent")};
  border-radius: 10px;
  background: #eeeaf0;
  cursor: pointer;
  opacity: ${({ $active }) => ($active ? 1 : 0.7)};

  img {
    object-fit: cover;
  }

  &:hover {
    opacity: 1;
  }

  &:focus-visible {
    outline: 3px solid #c9a8ce;
    outline-offset: 3px;
  }
`;

export const BookingLayout = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 420px);
  gap: 40px;
  align-items: start;
  margin-top: 48px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

export const BookingPanel = styled.div`
  padding: 24px;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 16px;

  position: sticky;
  top: 24px;

  @media (max-width: 768px) {
    position: static;
    padding: 16px;
  }
`;

export const ProviderTrigger = styled.button`
  padding: 0;
  border: 0;
  background: transparent;
  color: #8b638a;
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
  cursor: pointer;

  transition: color 150ms ease;

  &:hover {
    color: #57365e;
  }

  &:focus-visible {
    outline: 2px solid #8b638a;
    outline-offset: 4px;
    border-radius: 2px;
  }
`;

