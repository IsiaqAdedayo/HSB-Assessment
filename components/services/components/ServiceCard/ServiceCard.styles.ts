import Link from "next/link";
import styled from "styled-components";

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  background: #eeeaf0;

  img {
    object-fit: cover;
    transition: transform 300ms ease;
  }

  &:hover img {
    transform: scale(1.04);
  }
`;

export const ImageFallback = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background: #eeeaf0;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 12px;
`;

export const ServiceName = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #57365e;
`;

export const ProviderName = styled.p`
  margin: 0;
  font-size: 13px;
  color: #77717b;
`;

export const ServicePrice = styled.p`
  margin: 4px 0 0;
  font-size: 15px;
  font-weight: 600;
  color: #57365e;
`;

export const Card = styled(Link)`
  display: block;
  overflow: hidden;
  border-radius: 12px;
  background: #fff;
  text-decoration: none;
  color: inherit;
	padding: 8px;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  }

  &:focus-visible {
    outline: 3px solid #8b638a;
    outline-offset: 3px;
  }

  &:hover ${ImageWrapper} img {
    transform: scale(1.04);
  }
`;
