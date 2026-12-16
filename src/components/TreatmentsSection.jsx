"use client";

import { useState } from "react";
import { Activity, Info } from "lucide-react";
import MotionSection from "./MotionSection";
import ServiceCard from "./ServiceCard";
import { services } from "@/data/services";
import styles from "./TreatmentsSection.module.css";

const CATEGORIES = [
  "All Services",
  "Emergency & Trauma",
  "Joint & Knee Care",
  "Sports & Arthroscopy",
  "Fracture & Spine Care",
];

export default function TreatmentsSection({ onSelectServiceForBooking }) {
  const [activeCategory, setActiveCategory] = useState("All Services");

  const visibleServices =
    activeCategory === "All Services"
      ? services
      : services.filter((svc) => svc.category === activeCategory);

  return (
    <MotionSection id="treatments" className="section section-shade-red">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Activity size={15} />
            <span>Treatments &amp; Surgeries</span>
          </div>
          <h2 className="section-title">
            Orthopedic, Joint &amp; Trauma Care Services
          </h2>
          <p className="section-subtitle">
            Medical services reflecting the clinical specialties of the listed
            orthopedic and trauma doctors. Click any service to view detailed
            information and relevant specialists.
          </p>
        </div>

        <div className={styles.filterRow} role="tablist" aria-label="Filter medical services">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`${styles.filterBtn} ${
                activeCategory === category ? styles.filterActive : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visibleServices.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              onSelectForBooking={onSelectServiceForBooking}
            />
          ))}
        </div>

        <div className={`info-banner ${styles.disclaimer}`}>
          <Info size={18} className={styles.disclaimerIcon} />
          <p>
            <strong>Service Availability Note:</strong> Services shown above are
            compiled from the listed doctor specialties across Kakinada. Please
            confirm exact procedure availability directly with Sri Kyra
            Emergency &amp; Trauma Center or the respective specialist&apos;s
            affiliated hospital.
          </p>
        </div>
      </div>
    </MotionSection>
  );
}

