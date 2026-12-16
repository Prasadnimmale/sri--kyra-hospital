import { notFound } from "next/navigation";
import { doctors, getDoctorBySlug } from "@/data/doctors";
import DoctorDetails from "@/components/DoctorDetails";

export function generateStaticParams() {
  return doctors.map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) {
    return { title: "Doctor Not Found | Sri Kyra Emergency & Trauma Center" };
  }
  return {
    title: `${doctor.name} | Sri Kyra Emergency & Trauma Center`,
    description: `${doctor.name} — ${doctor.specialtySummary}`,
  };
}

export default async function DoctorProfilePage({ params }) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);

  if (!doctor) {
    notFound();
  }

  return <DoctorDetails doctor={doctor} />;
}

