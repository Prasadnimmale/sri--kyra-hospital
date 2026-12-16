"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Building2,
  GraduationCap,
  CalendarCheck,
  CheckCircle2,
  ArrowRight,
  Info,
} from "lucide-react";
import { services } from "@/data/services";
import MedicalIcon from "./MedicalIcon";
import styles from "./DoctorDetails.module.css";

export default function DoctorDetails({ doctor }) {
  const isExternal = doctor.affiliationType === "external";
  const relatedServices = services.filter((svc) =>
    doctor.serviceSlugs.includes(svc.slug)
  );

  return (
    <div className={styles.page}>
      <div className="container">
        <Link href="/doctors" className={styles.backLink}>
          <ArrowLeft size={16} />
          <span>Back to All Specialists</span>
        </Link>

        <motion.div
          className={styles.profileCard}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className={styles.topRow}>
            <div
              className={`${styles.avatar} ${
                doctor.accentTone === "green"
                  ? styles.avatarGreen
                  : styles.avatarBlue
              }`}
            >
              {doctor.initials}
            </div>

            <div className={styles.headerInfo}>
              <div className={styles.badgeRow}>
                <span
                  className={`badge ${
                    isExternal ? "badge-neutral" : "badge-blue"
                  }`}
                >
                  <Building2 size={13} />
                  <span>
                    {isExternal
                      ? "External Hospital Affiliation"
                      : "Sri Kyra Emergency & Trauma Center"}
                  </span>
                </span>
              </div>

              <h1 className={styles.name}>{doctor.name}</h1>

              {doctor.qualifications && (
                <p className={styles.qual}>
                  <GraduationCap size={18} />
                  <span>{doctor.qualifications}</span>
                </p>
              )}

              <p className={styles.hospital}>
                <Building2 size={17} />
                <span>{doctor.hospital}</span>
              </p>
            </div>

            <div className={styles.ctaCol}>
              <Link
                href={`/appointment?doctor=${doctor.slug}`}
                className="btn btn-primary btn-lg"
              >
                <CalendarCheck size={18} />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>

          {isExternal && (
            <div className={`info-banner ${styles.externalNote}`}>
              <Info size={18} className={styles.noteIcon} />
              <p>
                <strong>Affiliation Clarification:</strong> {doctor.name} is
                affiliated with <strong>{doctor.hospital}</strong> and is not
                presented as an employee of Sri Kyra Emergency &amp; Trauma
                Center.
              </p>
            </div>
          )}

          <div className={styles.bodyGrid}>
            <div className={styles.sectionBlock}>
              <h2 className={styles.subHeading}>Clinical Overview</h2>
              <p className={styles.bio}>{doctor.bio}</p>

              <h3 className={styles.minorHeading}>Key Areas of Focus</h3>
              <ul className={styles.focusList}>
                {doctor.focusAreas.map((area) => (
                  <li key={area}>
                    <CheckCircle2 size={17} className={styles.checkIcon} />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.subHeading}>Relevant Treatments &amp; Services</h2>
              <div className={styles.servicesList}>
                {relatedServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/treatments/${svc.slug}`}
                    className={styles.serviceItem}
                  >
                    <span className={styles.svcIcon}>
                      <MedicalIcon name={svc.iconName} size={18} />
                    </span>
                    <div className={styles.svcText}>
                      <strong>{svc.title}</strong>
                      <span>{svc.category}</span>
                    </div>
                    <ArrowRight size={16} className={styles.svcArrow} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

