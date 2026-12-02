"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";

import { useServiceCategories } from "@/components/categories/categories.queries";
import { useServices } from "@/components/services/services.queries";

import {
  buildServiceRequest,
  getDiscoveryFilters,
} from "@/lib/util/discovery.utils";

import ServiceCard from "@/components/services/components/ServiceCard/ServiceCard";
import ServiceCardSkeleton from "@/components/services/components/ServiceCardSkeleton/ServiceCardSkeleton";

import {
  CategoryButton, CategoryList, ClearFiltersButton, Eyebrow, FeedbackMessage, FilterBar,
  PageContainer, PageDescription, PageHeader, PageTitle, Pagination, PaginationButton,PaginationInfo, ResultsCount, Section, SectionHeader, SectionTitle, ServicesGrid,
} from "./page.styles";
import PriceFilter from "@/components/PriceFilter/PriceFilter";

function DiscoveryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const searchParamsString = searchParams.toString();

  const filters = useMemo(
    () => getDiscoveryFilters(new URLSearchParams(searchParamsString)),
    [searchParamsString],
  );

  const serviceRequest = useMemo(() => buildServiceRequest(filters), [filters]);

  const servicesQuery = useServices(serviceRequest);

  const categoriesQuery = useServiceCategories({
    pagination: {
      page: 1,
      perPage: 50,
    },
  });

  // Update filters and reset pagination.
  function updateFilters(updates: Record<string, string>) {
    const params = new URLSearchParams(searchParamsString);

    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    params.delete("page");

    const query = params.toString();

    router.push(query ? `/?${query}` : "/", {
      scroll: false,
    });
  }

  // Pagination preserves the active filters.
  function updatePage(page: number) {
    const params = new URLSearchParams(searchParamsString);

    params.set("page", String(page));

    router.push(`/?${params.toString()}`, {
      scroll: false,
    });
  }

  function handleClearFilters() {
    updateFilters({
      category: "",
      minPrice: "",
      maxPrice: "",
    });
  }

  const pagination = servicesQuery.data?.pagination;

  const hasActiveFilters =
    Boolean(filters.categoryId) ||
    Boolean(filters.minPrice) ||
    Boolean(filters.maxPrice);

  return (
    <PageContainer>
      <PageHeader>
        <Eyebrow>Discover your next beauty experience</Eyebrow>

        <PageTitle>Find your perfect beauty service.</PageTitle>

        <PageDescription>
          Explore beauty services from professionals and find the right
          appointment for you.
        </PageDescription>
      </PageHeader>

      <Section aria-labelledby="categories-heading">
        <SectionHeader>
          <SectionTitle id="categories-heading">
            Explore categories
          </SectionTitle>
        </SectionHeader>

        {categoriesQuery.isPending && (
          <ResultsCount>Loading categories...</ResultsCount>
        )}

        {categoriesQuery.isError && (
          <FeedbackMessage>
            <p>Unable to load categories.</p>
            <button type="button" onClick={() => categoriesQuery.refetch()}>
              Try again
            </button>
          </FeedbackMessage>
        )}

        {categoriesQuery.data && (
          <CategoryList>
            <CategoryButton
              type="button"
              $active={!filters.categoryId}
              aria-pressed={!filters.categoryId}
              onClick={() => updateFilters({ category: "" })}
            >
              All services
            </CategoryButton>

            {categoriesQuery.data.data.map((category) => (
              <CategoryButton
                key={category.id}
                type="button"
                $active={filters.categoryId === category.id}
                aria-pressed={filters.categoryId === category.id}
                onClick={() =>
                  updateFilters({
                    category:
                      filters.categoryId === category.id ? "" : category.id,
                  })
                }
              >
                {category.name}
              </CategoryButton>
            ))}
          </CategoryList>
        )}
      </Section>

      <Section aria-labelledby="services-heading">
        <SectionHeader>
          <SectionTitle id="services-heading">Browse services</SectionTitle>

          {pagination && (
            <ResultsCount>{pagination.total} services found</ResultsCount>
          )}
        </SectionHeader>

        <FilterBar>
          <PriceFilter
            key={`${filters.minPrice}-${filters.maxPrice}`}
            initialMinPrice={filters.minPrice}
            initialMaxPrice={filters.maxPrice}
            onApply={(min, max) =>
              updateFilters({
                minPrice: min,
                maxPrice: max,
              })
            }
          />

          {hasActiveFilters && (
            <ClearFiltersButton type="button" onClick={handleClearFilters}>
              Clear filters
            </ClearFiltersButton>
          )}
        </FilterBar>

        {servicesQuery.isPending && (
          <ServicesGrid aria-label="Loading services">
            {Array.from({ length: 6 }).map((_, index) => (
              <ServiceCardSkeleton key={index} />
            ))}
          </ServicesGrid>
        )}

        {servicesQuery.isError && !servicesQuery.data && (
          <FeedbackMessage role="alert">
            <h3>We couldn&apos;t load the services.</h3>
            <p>Please check your connection and try again.</p>

            <button type="button" onClick={() => servicesQuery.refetch()}>
              Try again
            </button>
          </FeedbackMessage>
        )}

        {servicesQuery.data?.data.length === 0 && (
          <FeedbackMessage>
            <h3>No services found</h3>
            <p>Try changing your category or price filters.</p>
          </FeedbackMessage>
        )}

        {servicesQuery.data && servicesQuery.data.data.length > 0 && (
          <>
            <ServicesGrid>
              {servicesQuery.data.data.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </ServicesGrid>

            {pagination && pagination.totalPages > 1 && (
              <Pagination aria-label="Service pagination">
                <PaginationButton
                  type="button"
                  disabled={pagination.isFirst}
                  onClick={() => updatePage(pagination.page - 1)}
                >
                  Previous
                </PaginationButton>

                <PaginationInfo>
                  Page {pagination.page} of {pagination.totalPages}
                </PaginationInfo>

                <PaginationButton
                  type="button"
                  disabled={pagination.isLast}
                  onClick={() => updatePage(pagination.page + 1)}
                >
                  Next
                </PaginationButton>
              </Pagination>
            )}
          </>
        )}
      </Section>
    </PageContainer>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <PageContainer>
          <ResultsCount>Loading discovery page...</ResultsCount>
        </PageContainer>
      }
    >
      <DiscoveryContent />
    </Suspense>
  );
}
