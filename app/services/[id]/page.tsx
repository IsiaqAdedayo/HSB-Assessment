import { Suspense } from "react";

import ThinkingLoader from "@/components/ThinkingLoader";
import ServiceDetailsClient from "./ServiceDetailsClient";
import { PageContainer } from "./page.styles";

interface ServiceDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function ServiceDetailsContent({ params }: ServiceDetailsPageProps) {
  const { id } = await params;

  return <ServiceDetailsClient key={id} serviceId={id} />;
}

export default function ServiceDetailsPage({
  params,
}: ServiceDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <PageContainer>
          <ThinkingLoader
            label="Loading service details..."
            size={64}
            centered
          />
        </PageContainer>
      }
    >
      <ServiceDetailsContent params={params} />
    </Suspense>
  );
}
