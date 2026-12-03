import styled, { keyframes } from "styled-components";

export const PageContainer = styled.main`
  width: min(100% - 48px, 1200px);
  margin-inline: auto;
  padding-block: 40px;

  @media (max-width: 600px) {
    width: calc(100% - 32px);
    padding-block: 24px;
  }
`;

export const PageHeader = styled.header`
  margin-bottom: 32px;
`;

export const Eyebrow = styled.p`
  margin: 0 0 10px;
  color: #8b638a;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const PageTitle = styled.h1`
  margin: 0;
  color: #211a24;
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 600;
  letter-spacing: -0.04em;
`;

export const PageDescription = styled.p`
  max-width: 540px;
  margin: 12px 0 0;
  color: #77717b;
  font-size: 15px;
  line-height: 1.7;
`;

export const Section = styled.section`
  margin-top: 36px;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
`;

export const SectionTitle = styled.h2`
  margin: 0;
  color: #211a24;
  font-size: 20px;
  font-weight: 600;
`;

export const CategoryList = styled.div`
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: none; /* Firefox and modern browsers */
  -ms-overflow-style: none; /* IE and Edge */
`;

export const CategoryButton = styled.button<{ $active: boolean }>`
  flex: 0 0 auto;
  padding: 10px 18px;
  border: 1px solid ${({ $active }) => ($active ? "#57365e" : "#e8e3e9")};
  border-radius: 999px;
  background: ${({ $active }) => ($active ? "#57365e" : "#ffffff")};
  color: ${({ $active }) => ($active ? "#ffffff" : "#514a55")};
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background 150ms ease,
    border-color 150ms ease;

  &:hover {
    border-color: #57365e;
  }

  &:focus-visible {
    outline: 3px solid #c9a8ce;
    outline-offset: 3px;
  }
`;

export const FilterBar = styled.div`
  display: flex;
  align-items: end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
`;

export const PriceFilters = styled.div`
  display: flex;
  align-items: end;
  flex-wrap: wrap;
  gap: 12px;
`;

export const FilterField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  color: #77717b;
  font-size: 12px;
  font-weight: 500;
`;

export const PriceInput = styled.input`
  width: 130px;
  height: 42px;
  padding: 0 12px;
  border: 1px solid #e8e3e9;
  border-radius: 8px;
  background: #ffffff;
  color: #211a24;
  font: inherit;
  font-size: 14px;

  &:focus {
    outline: 2px solid #c9a8ce;
    border-color: #8b638a;
  }

  @media (max-width: 600px) {
    width: 110px;
  }
`;

export const ClearFiltersButton = styled.button`
  height: 42px;
  padding: 0 14px;
  border: 0;
  background: transparent;
  color: #8b638a;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px 20px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 16px;
  }

  @media (max-width: 600px) {
    gap: 20px 12px;
  }

  @media (max-width: 430px) {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 10px;
  }
`;

export const ResultsCount = styled.p`
  margin: 0;
  color: #77717b;
  font-size: 13px;
`;

export const FeedbackMessage = styled.div`
  padding: 48px 20px;
  border: 1px solid #eee9ef;
  border-radius: 12px;
  text-align: center;
  color: #77717b;

  h3 {
    margin: 0 0 8px;
    color: #211a24;
    font-size: 17px;
  }

  p {
    margin: 0;
    font-size: 14px;
  }
`;

export const Pagination = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 40px;
`;

export const PaginationButton = styled.button`
  min-width: 88px;
  height: 40px;
  padding: 0 14px;
  border: 1px solid #e8e3e9;
  border-radius: 8px;
  background: #ffffff;
  color: #514a55;
  font-size: 13px;
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 3px solid #c9a8ce;
    outline-offset: 3px;
  }
`;

export const PaginationInfo = styled.span`
  color: #77717b;
  font-size: 13px;
`;

export const FilterError = styled.p`
  margin: 8px 0 0;
  color: #b42318;
  font-size: 13px;
`;

export const FilterForm = styled.form`
  display: flex;
  align-items: end;
  flex-wrap: wrap;
  gap: 12px;
`;

export const FilterActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-left: auto;

  @media (max-width: 600px) {
    width: 100%;
    justify-content: space-between;
  }
`;

export const SortControl = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 12px;
  border: 1px solid #e8e3e9;
  border-radius: 8px;
  background: #ffffff;
  color: #514a55;
  font-size: 13px;
  white-space: nowrap;
  cursor: pointer;

  &:focus-within {
    outline: 2px solid #c9a8ce;
    outline-offset: 2px;
    border-color: #8b638a;
  }
`;

export const SortIcon = styled.span`
  color: #57365e;
  font-size: 19px;
  line-height: 1;
`;

export const SortSelect = styled.select`
  max-width: 155px;
  border: 0;
  outline: none;
  background: transparent;
  color: #211a24;
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: none;
  }

  option {
    color: #211a24;
    background: #ffffff;
  }
`;

const categoryShimmer = keyframes`
  from {
    background-position: 100% 0;
  }

  to {
    background-position: -100% 0;
  }
`;

export const CategorySkeletonList = styled.div`
  display: flex;
  gap: 10px;
  overflow: hidden;
  padding-bottom: 8px;
`;

export const CategorySkeletonItem = styled.span`
  flex: 0 0 auto;
  width: 110px;
  height: 37px;
  border-radius: 999px;
  background: linear-gradient(90deg, #f1edf2 25%, #faf8fa 50%, #f1edf2 75%);
  background-size: 200% 100%;
  animation: ${categoryShimmer} 1.4s ease-in-out infinite;

  &:nth-child(2) {
    width: 85px;
  }

  &:nth-child(3) {
    width: 105px;
  }

  &:nth-child(4) {
    width: 95px;
  }

  &:nth-child(5) {
    width: 75px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

