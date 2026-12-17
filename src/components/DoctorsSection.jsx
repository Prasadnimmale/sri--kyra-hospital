"use client";

import { Stethoscope } from "lucide-react";
import MotionSection from "./MotionSection";
import DoctorCard from "./DoctorCard";
import { doctors } from "@/data/doctors";
import styles from "./DoctorsSection.module.css";

export default function DoctorsSection({ onSelectDoctorForBooking }) {
  return (
    <MotionSection id="doctors" className="section section-shade-blue">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Stethoscope size={15} />
            <span>Our Doctors</span>
          </div>
          <h2 className="section-title">
            Orthopedic &amp; Trauma Specialists
          </h2>
          <p className="section-subtitle">
            Dedicated orthopedic, joint replacement, arthroscopy, rheumatology,
            and 24/7 emergency trauma care specialists at Sri Kyra Emergency
            &amp; Trauma Center, Kakinada.
          </p>
        </div>

        <div className={styles.grid}>
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.slug}
              doctor={doctor}
              onSelectForBooking={onSelectDoctorForBooking}
            />
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
