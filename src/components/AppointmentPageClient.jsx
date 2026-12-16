"use client";

import { useSearchParams } from "next/navigation";
import AppointmentSection from "./AppointmentSection";

export default function AppointmentPageClient() {
  const searchParams = useSearchParams();
  const doctorParam = searchParams.get("doctor") || "";
  const serviceParam = searchParams.get("service") || "";

  return (
    <AppointmentSection
      preselectedDoctorSlug={doctorParam}
      preselectedServiceSlug={serviceParam}
    />
  );
}
