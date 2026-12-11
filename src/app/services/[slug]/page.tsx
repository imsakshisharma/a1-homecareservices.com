import { notFound } from "next/navigation";
import { SERVICES } from "@/data/siteConfig";
import { ServiceDetailView } from "@/components/shared/ServiceDetailView";

export function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export default async function SingleServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailView service={service} />;
}
