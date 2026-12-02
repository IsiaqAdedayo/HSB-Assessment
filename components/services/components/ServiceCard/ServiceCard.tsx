import Image from "next/image";

import type { Service } from "../../types";
import {
  Card,
  ImageFallback,
  ImageWrapper,
  Content,
  ServiceName,
  ProviderName,
  ServicePrice,
} from "./ServiceCard.styles";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card href={`/services/${service.id}`}>
      <ImageWrapper>
        {service.imageUrls?.[0] ? (
          <Image
            src={service.imageUrls[0]}
            alt={service.name}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
          />
        ) : (
          <ImageFallback>No image available</ImageFallback>
        )}
      </ImageWrapper>

      <Content>
        <ServiceName>{service.name}</ServiceName>
        <ProviderName>{service.provider.name}</ProviderName>
        <ServicePrice>₦{service.price.toLocaleString("en-NG")}</ServicePrice>
      </Content>
    </Card>
  );
}
