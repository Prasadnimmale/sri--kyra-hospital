"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import DoctorsSection from "./DoctorsSection";
import TreatmentsSection from "./TreatmentsSection";
import ReviewsSection from "./ReviewsSection";
import GallerySection from "./GallerySection";
import AppointmentSection from "./AppointmentSection";
import MapContactSection from "./MapContactSection";

export default function HomeClient() {
  const searchParams = useSearchParams();
  const [bookingDoctor, setBookingDoctor] = useState("");
  const [bookingService, setBookingService] = useState("");

  useEffect(() => {
    const doctorParam = searchParams.get("doctor");
    const serviceParam = searchParams.get("service");
    if (doctorParam) {
      setBookingDoctor(doctorParam);
      setBookingService("");
    } else if (serviceParam) {
      setBookingService(serviceParam);
      setBookingDoctor("");
    }
  }, [searchParams]);

  const scrollToAppointment = () => {
    const el = document.getElementById("appointment");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectDoctorForBooking = (doctorSlug) => {
    setBookingService("");
    setBookingDoctor(doctorSlug);
    scrollToAppointment();
  };

  const handleSelectServiceForBooking = (serviceSlug) => {
    setBookingDoctor("");
    setBookingService(serviceSlug);
    scrollToAppointment();
  };

  return (
    <>
      <HeroSection />
      <AboutSection />
      <DoctorsSection onSelectDoctorForBooking={handleSelectDoctorForBooking} />
      <TreatmentsSection
        onSelectServiceForBooking={handleSelectServiceForBooking}
      />
      <ReviewsSection />
      <GallerySection />
      <AppointmentSection
        preselectedDoctorSlug={bookingDoctor}
        preselectedServiceSlug={bookingService}
      />
      <MapContactSection />
    </>
  );
}
