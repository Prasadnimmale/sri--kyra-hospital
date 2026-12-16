import { Suspense } from "react";
import AppointmentPageClient from "@/components/AppointmentPageClient";

export const metadata = {
  title: "Book Appointment | Sri Kyra Emergency & Trauma Center",
  description:
    "Interactive frontend appointment booking preview for orthopedic and trauma specialists in Kakinada.",
};

export default function AppointmentPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "70vh" }} />}>
      <AppointmentPageClient />
    </Suspense>
  );
}
