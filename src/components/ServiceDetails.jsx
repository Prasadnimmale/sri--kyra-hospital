"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Building2,
  Info,
  ArrowRight,
} from "lucide-react";
import { doctors } from "@/data/doctors";
import MedicalIcon from "./MedicalIcon";
import styles from "./ServiceDetails.module.css";

export default function ServiceDetails({ service }) {
  const matchingDoctors = doctors.filter((doc) =>
    doc.serviceSlugs.includes(service.slug)
  );

  const toneClass =
    service.tone === "red"
      ? styles.iconRed
      : service.tone === "green"
      ? styles.iconGreen
      : styles.iconBlue;

  return (
    <div className={styles.page}>
      <div className="container">
        <Link href="/treatments" className={styles.backLink}>
          <ArrowLeft size={16} />
          <span>Back to Treatments &amp; Surgeries</span>
        </Link>

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className={styles.heroRow}>
            <span className={`${styles.iconBox} ${toneClass}`}>
              <MedicalIcon name={service.iconName} size={30} />
            </span>

            <div className={styles.heroText}>
              <span className="badge badge-blue">
                {service.badgeLabel || service.category}
              </span>
              <h1 className={styles.title}>{service.title}</h1>
              <p className={styles.subtitle}>{service.shortDescription}</p>
            </div>

            <div className={styles.heroCta}>
              <Link
                href={`/appointment?service=${service.slug}`}
                className="btn btn-primary btn-lg"
              >
                <CalendarCheck size={18} />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>

          {service.image && (
            <div className={styles.bannerWrap}>
              <img
                src={service.image}
                alt={service.title}
                className={styles.bannerImg}
              />
            </div>
          )}

          <div className={`info-banner ${styles.availability}`}>
            <Info size={18} className={styles.noteIcon} />
            <p>
              <strong>Availability Information:</strong>{" "}
              {service.availabilityNote}
            </p>
          </div>

          <div className={styles.grid}>
            <div>
              <h2 className={styles.subHeading}>Overview</h2>
              <p className={styles.bodyText}>{service.overview}</p>

              <h3 className={styles.minorHeading}>
                When Patients Commonly Seek Evaluation
              </h3>
              <ul className={styles.list}>
                {service.whenToSeekCare.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} className={styles.checkIcon} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={styles.subHeading}>
                Listed Specialists for This Service
              </h2>
              <div className={styles.doctorList}>
                {matchingDoctors.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/doctors/${doc.slug}`}
                    className={styles.doctorItem}
                  >
                    <div className={styles.docAvatar}>{doc.initials}</div>
                    <div className={styles.docInfo}>
                      <strong>{doc.name}</strong>
                      <span className={styles.docHospital}>
                        <Building2 size={13} />
                        <span>{doc.hospital}</span>
                      </span>
                    </div>
                    <ArrowRight size={16} className={styles.arrow} />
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

