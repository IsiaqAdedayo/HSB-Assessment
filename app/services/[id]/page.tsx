import { Suspense } from "react";

import ServiceDetailsClient from "./ServiceDetailsClient";
import { PageContainer, FeedbackMessage } from "./page.styles";

interface ServiceDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function ServiceDetailsContent({ params }: ServiceDetailsPageProps) {
  const { id } = await params;

  return <ServiceDetailsClient serviceId={id} />;
}

export default function ServiceDetailsPage({
  params,
}: ServiceDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <PageContainer>
          <FeedbackMessage>Loading service details...</FeedbackMessage>
        </PageContainer>
      }
    >
      <ServiceDetailsContent params={params} />
    </Suspense>
  );
}
