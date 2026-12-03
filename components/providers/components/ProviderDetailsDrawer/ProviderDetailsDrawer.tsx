"use client";

import Image from "next/image";
import { Drawer, Skeleton } from "antd";

import { useProvider } from "@/components/providers/providers.queries";
import { getApiErrorMessage } from "@/lib/api/api";

import {
  ProviderHeader,
  ProviderAvatar,
  ProviderIdentity,
  ProviderName,
  ProviderSlug,
  CurrentService,
  SectionHeading,
  CategoryGrid,
  CategoryCard,
  CategoryImage,
  CategoryName,
  FeedbackMessage,
  RetryButton,
} from "./ProviderDetailsDrawer.styles";

interface ProviderDetailsDrawerProps {
  providerId: string;
  serviceName: string;
  open: boolean;
  onClose: () => void;
}

export default function ProviderDetailsDrawer({
  providerId,
  serviceName,
  open,
  onClose,
}: ProviderDetailsDrawerProps) {
  const {
    data: provider,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useProvider(providerId, open);

  const initials = provider?.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <Drawer
      title="Provider profile"
      placement="right"
      width={460}
      open={open}
      onClose={onClose}
      keyboard
      maskClosable
    >
      {isPending && (
        <div role="status" aria-label="Loading provider profile">
          <Skeleton active avatar paragraph={{ rows: 3 }} />
          <Skeleton active paragraph={{ rows: 3 }} />
        </div>
      )}

      {isError && (
        <FeedbackMessage role="alert">
          <h3>Unable to load provider details</h3>
          <p>{getApiErrorMessage(error)}</p>

          <RetryButton
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Retrying..." : "Try again"}
          </RetryButton>
        </FeedbackMessage>
      )}

      {provider && (
        <>
          <ProviderHeader>
            <ProviderAvatar aria-hidden="true">{initials}</ProviderAvatar>

            <ProviderIdentity>
              <ProviderName>{provider.name}</ProviderName>
              <ProviderSlug>Beauty service provider</ProviderSlug>
            </ProviderIdentity>
          </ProviderHeader>

          <CurrentService>
            <span>Currently viewing</span>
            <strong>{serviceName}</strong>
          </CurrentService>

          <section aria-labelledby="provider-specialties">
            <SectionHeading id="provider-specialties">
              Specialties
            </SectionHeading>

            {provider.serviceCategories.length > 0 ? (
              <CategoryGrid>
                {provider.serviceCategories.map((category) => (
                  <CategoryCard key={category.id}>
                    {category.imageUrl && (
                      <CategoryImage>
                        <Image
                          src={category.imageUrl}
                          alt=""
                          fill
                          sizes="(max-width: 600px) 100vw, 200px"
                        />
                      </CategoryImage>
                    )}

                    <CategoryName>{category.name}</CategoryName>
                  </CategoryCard>
                ))}
              </CategoryGrid>
            ) : (
              <FeedbackMessage>
                No specialties are currently listed.
              </FeedbackMessage>
            )}
          </section>
        </>
      )}
    </Drawer>
  );
}
