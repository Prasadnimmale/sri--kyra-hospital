import { notFound } from "next/navigation";
import { services, getServiceBySlug } from "@/data/services";
import ServiceDetails from "@/components/ServiceDetails";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found | Sri Kyra Emergency & Trauma Center" };
  }
  return {
    title: `${service.title} | Sri Kyra Emergency & Trauma Center`,
    description: service.shortDescription,
  };
}

export default async function TreatmentDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetails service={service} />;
}

