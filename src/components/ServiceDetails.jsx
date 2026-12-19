"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Building2,
  ArrowRight,
  Phone,
  Stethoscope,
} from "lucide-react";
import { doctors } from "@/data/doctors";
import { hospitalInfo } from "@/data/hospitalData";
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

  const badgeClass =
    service.tone === "red"
      ? "badge-red"
      : service.tone === "green"
      ? "badge-green"
      : "badge-blue";

  return (
    <div className={styles.page}>
      <div className="container">
        <Link href="/treatments" className={styles.backLink}>
          <ArrowLeft size={16} />
          <span>Back to Treatments &amp; Surgeries</span>
        </Link>

        {/* Split Hero Card */}
        <motion.div
          className={styles.heroCard}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.heroLeft}>
            <div className={styles.badgeRow}>
              <span className={`${styles.iconBox} ${toneClass}`}>
                <MedicalIcon name={service.iconName} size={22} />
              </span>
              <span className={`badge ${badgeClass}`}>
                {service.badgeLabel || service.category}
              </span>
            </div>

            <h1 className={styles.title}>{service.title}</h1>
            <p className={styles.subtitle}>{service.shortDescription}</p>

            <div className={styles.heroActions}>
              <Link
                href={`/appointment?service=${service.slug}`}
                className="btn btn-primary btn-lg"
              >
                <CalendarCheck size={18} />
                <span>Book Appointment</span>
              </Link>

              {hospitalInfo.verifiedPhone && (
                <a
                  href={`tel:${hospitalInfo.verifiedPhone}`}
                  className="btn btn-secondary btn-lg"
                >
                  <Phone size={17} />
                  <span>
                    {hospitalInfo.verifiedPhoneDisplay ||
                      hospitalInfo.verifiedPhone}
                  </span>
                </a>
              )}
            </div>
          </div>

          {service.image && (
            <div
              className={`${styles.heroMedia} ${
                service.imageFit === "contain" ? styles.heroMediaDiagram : ""
              }`}
            >
              <img
                src={service.image}
                alt={service.title}
                className={`${styles.heroImg} ${
                  service.imageFit === "contain" ? styles.heroImgContain : ""
                }`}
              />
            </div>
          )}
        </motion.div>

        {/* Details Two-Column Section */}
        <motion.div
          className={styles.detailsGrid}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          {/* Left: Clinical Overview & Symptoms */}
          <div className={styles.detailCard}>
            <div className={styles.sectionBlock}>
              <h2 className={styles.subHeading}>Treatment Overview</h2>
              <p className={styles.bodyText}>{service.overview}</p>
            </div>

            <div className={styles.divider} />

            <div className={styles.sectionBlock}>
              <h3 className={styles.minorHeading}>
                When Patients Commonly Seek Evaluation
              </h3>
              <ul className={styles.checklist}>
                {service.whenToSeekCare.map((item) => (
                  <li key={item} className={styles.checkItem}>
                    <span className={styles.checkIconWrap}>
                      <CheckCircle2 size={17} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Specialists & Quick Help */}
          <div className={styles.sideCol}>
            <div className={styles.detailCard}>
              <div className={styles.sideHeader}>
                <Stethoscope size={19} className={styles.sideIcon} />
                <h2 className={styles.subHeadingNoMargin}>
                  Specialists at Sri Kyra
                </h2>
              </div>

              <div className={styles.doctorList}>
                {matchingDoctors.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/doctors/${doc.slug}`}
                    className={styles.doctorItem}
                  >
                    <div
                      className={`${styles.docAvatar} ${
                        doc.accentTone === "green"
                          ? styles.docAvatarGreen
                          : styles.docAvatarBlue
                      }`}
                    >
                      {doc.initials}
                    </div>
                    <div className={styles.docInfo}>
                      <strong>{doc.name}</strong>
                      {doc.qualifications && (
                        <span className={styles.docQual}>
                          {doc.qualifications}
                        </span>
                      )}
                      <span className={styles.docHospital}>
                        <Building2 size={12} />
                        <span>{doc.hospital}</span>
                      </span>
                    </div>
                    <ArrowRight size={16} className={styles.arrow} />
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.helpCard}>
              <h3>Need Immediate Guidance?</h3>
              <p>
                Speak directly with Sri Kyra Emergency &amp; Trauma Center in
                Kakinada for consultation timings or urgent care.
              </p>
              <div className={styles.helpActions}>
                {hospitalInfo.verifiedPhone && (
                  <a
                    href={`tel:${hospitalInfo.verifiedPhone}`}
                    className="btn btn-primary btn-sm"
                  >
                    <Phone size={15} />
                    <span>Call Hospital</span>
                  </a>
                )}
                {hospitalInfo.whatsappUrl && (
                  <a
                    href={hospitalInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-sm ${styles.waBtn}`}
                  >
                    <span>WhatsApp Chat</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
