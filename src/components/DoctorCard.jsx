"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, GraduationCap, ArrowRight, CalendarCheck } from "lucide-react";
import styles from "./DoctorCard.module.css";

export default function DoctorCard({ doctor, onSelectForBooking }) {
  const isExternal = doctor.affiliationType === "external";

  return (
    <motion.article
      className={`card ${styles.card}`}
      initial={{
        opacity: 0,
        y: 24,
        clipPath: "inset(0px 0px 24px 0px round 16px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: "inset(0px 0px 0px 0px round 16px)",
      }}
      viewport={{ once: true, amount: "some", margin: "0px 0px 90px 0px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.header}>
        <div
          className={`${styles.avatar} ${
            doctor.accentTone === "green" ? styles.avatarGreen : styles.avatarBlue
          }`}
          aria-hidden="true"
        >
          {doctor.initials}
        </div>

        <div className={styles.meta}>
          <span
            className={`badge ${isExternal ? "badge-neutral" : "badge-blue"}`}
          >
            <Building2 size={12} />
            <span>{isExternal ? "External Affiliation" : "Sri Kyra Center"}</span>
          </span>
          <h3 className={styles.name}>{doctor.name}</h3>
          {doctor.qualifications && (
            <p className={styles.qual}>
              <GraduationCap size={14} />
              <span>{doctor.qualifications}</span>
            </p>
          )}
        </div>
      </div>

      <div className={styles.hospitalRow}>
        <Building2 size={15} className={styles.hospitalIcon} />
        <span>{doctor.hospital}</span>
      </div>

      <p className={styles.specialty}>{doctor.specialtySummary}</p>

      <div className={styles.actions}>
        <Link
          href={`/doctors/${doctor.slug}`}
          className="btn btn-secondary btn-sm"
        >
          <span>View Profile</span>
          <ArrowRight size={15} />
        </Link>

        {onSelectForBooking ? (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onSelectForBooking(doctor.slug)}
          >
            <CalendarCheck size={15} />
            <span>Book Appointment</span>
          </button>
        ) : (
          <Link
            href={`/appointment?doctor=${doctor.slug}`}
            className="btn btn-primary btn-sm"
          >
            <CalendarCheck size={15} />
            <span>Book Appointment</span>
          </Link>
        )}
      </div>
    </motion.article>
  );
}

