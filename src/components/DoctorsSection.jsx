"use client";

import { useState } from "react";
import { Info, Stethoscope } from "lucide-react";
import MotionSection from "./MotionSection";
import DoctorCard from "./DoctorCard";
import { doctors } from "@/data/doctors";
import styles from "./DoctorsSection.module.css";

const FILTERS = [
  { id: "all", label: "All Listed Specialists" },
  { id: "sri-kyra", label: "Sri Kyra Center" },
  { id: "external", label: "Other Kakinada Hospitals" },
];

export default function DoctorsSection({ onSelectDoctorForBooking }) {
  const [filter, setFilter] = useState("all");

  const filteredDoctors =
    filter === "all"
      ? doctors
      : doctors.filter((doc) => doc.affiliationType === filter);

  return (
    <MotionSection id="doctors" className="section section-shade-blue">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Stethoscope size={15} />
            <span>Our Doctors &amp; Regional Specialists</span>
          </div>
          <h2 className="section-title">
            Orthopedic &amp; Trauma Specialists
          </h2>
          <p className="section-subtitle">
            Explore orthopedic, joint replacement, fracture, and spine
            specialists with transparent hospital affiliation details across
            Kakinada.
          </p>
        </div>

        <div className={`info-banner ${styles.notice}`}>
          <Info size={18} className={styles.noticeIcon} />
          <p>
            <strong>Hospital Affiliation Notice:</strong> Doctors marked with{" "}
            <em>External Affiliation</em> practice at their respective Kakinada
            hospitals as listed on each card and are not presented as employees
            of Sri Kyra Emergency &amp; Trauma Center.
          </p>
        </div>

        <div className={styles.filterBar} role="tablist" aria-label="Filter doctors by hospital affiliation">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={`${styles.filterBtn} ${
                filter === item.id ? styles.filterActive : ""
              }`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredDoctors.map((doctor) => (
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

