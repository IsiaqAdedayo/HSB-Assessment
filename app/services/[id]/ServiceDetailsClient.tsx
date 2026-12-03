"use client";

import Image from "next/image";

import { useService } from "@/components/services/services.queries";
import { getApiErrorMessage } from "@/lib/api/api";
import AppointmentDatePicker from "@/components/bookings/components/AppointmentDatePicker";
import BookingForm from "@/components/bookings/components/BookingForm";
import { OpenBookingButton } from "@/components/bookings/components/BookingForm.styles";
import ThinkingLoader, { OrbProgressLabel } from "@/components/ThinkingLoader";

import {
  PageContainer, BackLink, DetailsLayout, BookingLayout, BookingPanel, ServiceInfo, CategoryLabel, ServiceName, ProviderName, ServicePrice, Description, FeedbackMessage, RetryButton, ImageGallery, MainImage, ThumbnailButton, ThumbnailList, ProviderTrigger
} from "./page.styles";

import { useState } from "react";
import { AvailableSlot } from "@/components/bookings/types";
import AppointmentTimeSlots from "@/components/bookings/components/AppointmentTimeSlots";

import ProviderDetailsDrawer from "@/components/providers/components/ProviderDetailsDrawer/ProviderDetailsDrawer";
import RelatedServices from "@/components/services/components/RelatedServices/RelatedServices";

interface ServiceDetailsClientProps {
  serviceId: string;
}

export default function ServiceDetailsClient({
  serviceId,
}: ServiceDetailsClientProps) {
	const [activeImageIndex, setActiveImageIndex] = useState(0);
	const [selectedDate, setSelectedDate] = useState<string | null>(null);
	const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);
	const [isBookingOpen, setIsBookingOpen] = useState(false);
	const [isProviderDrawerOpen, setIsProviderDrawerOpen] = useState(false);

  const {
    data: service,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useService(serviceId);

	const images = service?.imageUrls ?? [];
	const activeImage = images[activeImageIndex];


  if (isPending) {
    return (
      <PageContainer>
        <ThinkingLoader
          label="Loading service details..."
          size={64}
          centered
        />
      </PageContainer>
    );
  }

  if (isError) {
    return (
      <PageContainer>
        <FeedbackMessage role="alert">
          {getApiErrorMessage(error)}
        </FeedbackMessage>

        <RetryButton
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? (
            <OrbProgressLabel>Retrying...</OrbProgressLabel>
          ) : (
            "Try again"
          )}
        </RetryButton>
      </PageContainer>
    );
  }

  if (!service) {
    return (
      <PageContainer>
        <FeedbackMessage>This service could not be found.</FeedbackMessage>

        <BackLink href="/">Back to services</BackLink>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <BackLink href="/">← Back to services</BackLink>

      <BookingLayout>
        <DetailsLayout>
          <ImageGallery>
            <MainImage>
              {activeImage ? (
                <Image
                  src={activeImage}
                  alt={`${service.name} - Image ${activeImageIndex + 1}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <span>No image available</span>
              )}
            </MainImage>

            {images.length > 1 && (
              <ThumbnailList aria-label="Service images">
                {images.map((image, index) => (
                  <ThumbnailButton
                    key={image}
                    type="button"
                    $active={activeImageIndex === index}
                    onClick={() => setActiveImageIndex(index)}
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={activeImageIndex === index}
                  >
                    <Image src={image} alt="" fill sizes="100px" />
                  </ThumbnailButton>
                ))}
              </ThumbnailList>
            )}
          </ImageGallery>

          <ServiceInfo>
            <CategoryLabel>{service.category.name}</CategoryLabel>

            <ServiceName>{service.name}</ServiceName>

            <ProviderName>
              Provided by{" "}
              <ProviderTrigger
                type="button"
                onClick={() => setIsProviderDrawerOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={isProviderDrawerOpen}
              >
                {service.provider.name}
              </ProviderTrigger>
            </ProviderName>

            <ServicePrice>
              ₦{service.price.toLocaleString("en-NG")}
            </ServicePrice>

            <Description>
              Explore this service and choose an appointment that works for you.
            </Description>
          </ServiceInfo>
        </DetailsLayout>

        <BookingPanel>
          <AppointmentDatePicker
            providerId={service.provider.id}
            serviceId={service.id}
            selectedDate={selectedDate}
            onDateSelect={(date) => {
              setSelectedDate(date);
              setSelectedSlot(null);
            }}
          />
          {selectedDate && (
            <AppointmentTimeSlots
              providerId={service.provider.id}
              serviceId={service.id}
              date={selectedDate}
              selectedSlot={selectedSlot}
              onSlotSelect={setSelectedSlot}
            />
          )}
          {selectedDate && selectedSlot && (
            <>
              <OpenBookingButton
                type="button"
                onClick={() => setIsBookingOpen(true)}
              >
                Continue to booking
              </OpenBookingButton>

              <BookingForm
                providerId={service.provider.id}
                serviceId={service.id}
                date={selectedDate}
                slot={selectedSlot}
                serviceName={service.name}
                providerName={service.provider.name}
                price={service.price}
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
              />
            </>
          )}
        </BookingPanel>
      </BookingLayout>

      <RelatedServices
        key={service.category.id}
        categoryId={service.category.id}
        categoryName={service.category.name}
        currentServiceId={service.id}
      />
			
      <ProviderDetailsDrawer
        providerId={service.provider.id}
        serviceName={service.name}
        open={isProviderDrawerOpen}
        onClose={() => setIsProviderDrawerOpen(false)}
      />
    </PageContainer>
  );
}
