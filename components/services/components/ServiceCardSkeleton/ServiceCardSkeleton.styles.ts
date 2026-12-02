import styled, { keyframes } from "styled-components";

const shimmer = keyframes`
  100% {
    transform: translateX(100%);
  }
`;

export const Skeleton = styled.div`
  position: relative;
  overflow: hidden;
  background: #eeeaf0;
  border-radius: 8px;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    transform: translateX(-100%);
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.65),
      transparent
    );
    animation: ${shimmer} 1.5s infinite;
	}
`;

export const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const ImagePlaceholder = styled(Skeleton)`
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
`;

export const TextPlaceholder = styled(Skeleton)<{
  $width: string;
}>`
  height: 14px;
  width: ${({ $width }) => $width};
  border-radius: 4px;
`;
