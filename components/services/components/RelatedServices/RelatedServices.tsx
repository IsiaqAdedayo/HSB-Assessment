"use client";

import { useMemo } from "react";

import { useServices } from "@/components/services/services.queries";
import type { ServiceListRequest } from "@/components/services/types";

import ServiceCard from "@/components/services/components/ServiceCard/ServiceCard";
import ServiceCardSkeleton from "@/components/services/components/ServiceCardSkeleton/ServiceCardSkeleton";
import {
  RelatedServicesSection,
  RelatedServicesHeader,
  RelatedServicesTitle,
  RelatedServicesDescription,
  RelatedServicesGrid,
  RelatedServicesFeedback,
  RetryButton,
} from "./RelatedServices.styles";

interface RelatedServicesProps {
  categoryId: string;
  categoryName: string;
  currentServiceId: string;
}

export default function RelatedServices({
  categoryId,
  categoryName,
  currentServiceId,
}: RelatedServicesProps) {
  const request = useMemo<ServiceListRequest>(
    () => ({
      filters: {
        categoryIds: [categoryId],
      },
      pagination: {
        page: 1,
        perPage: 5,
      },
    }),
    [categoryId],
  );

  const { data, isPending, isError, refetch, isFetching } =
    useServices(request);

  const relatedServices = useMemo(
    () =>
      (data?.data ?? [])
        .filter((service) => service.id !== currentServiceId)
        .slice(0, 4),
    [data, currentServiceId],
  );

  // Keep the recommendations out of the page until we have a result.
  if (isError && !data) {
    return (
      <RelatedServicesSection>
        <RelatedServicesFeedback role="alert">
          <p>We couldn&apos;t load related services.</p>

          <RetryButton
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Retrying..." : "Try again"}
          </RetryButton>
        </RelatedServicesFeedback>
      </RelatedServicesSection>
    );
  }

  // Only show skeletons during the initial request.
  if (isPending) {
    return (
      <RelatedServicesSection>
        <RelatedServicesHeader>
          <RelatedServicesTitle>You might also like</RelatedServicesTitle>
          <RelatedServicesDescription>
            More services in {categoryName}
          </RelatedServicesDescription>
        </RelatedServicesHeader>

        <RelatedServicesGrid aria-label="Loading related services">
          {Array.from({ length: 4 }).map((_, index) => (
            <ServiceCardSkeleton key={index} />
          ))}
        </RelatedServicesGrid>
      </RelatedServicesSection>
    );
  }

  if (relatedServices.length === 0) {
    return null;
  }

  return (
    <RelatedServicesSection>
      <RelatedServicesHeader>
        <RelatedServicesTitle>You might also like</RelatedServicesTitle>

        <RelatedServicesDescription>
          Explore more services in {categoryName}.
        </RelatedServicesDescription>
      </RelatedServicesHeader>

      <RelatedServicesGrid>
        {relatedServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </RelatedServicesGrid>
    </RelatedServicesSection>
  );
}
