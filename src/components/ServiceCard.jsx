"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";
import MedicalIcon from "./MedicalIcon";
import styles from "./ServiceCard.module.css";

export default function ServiceCard({ service, onSelectForBooking }) {
  const toneClass =
    service.tone === "red"
      ? styles.iconRed
      : service.tone === "green"
      ? styles.iconGreen
      : styles.iconBlue;

  return (
    <motion.article
      className={`card ${styles.card} ${service.image ? styles.hasImage : ""}`}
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
      {service.image ? (
        <div
          className={`${styles.mediaWrap} ${
            service.imageFit === "contain" ? styles.mediaWrapDiagram : ""
          }`}
        >
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            decoding="async"
            className={`${styles.media} ${
              service.imageFit === "contain" ? styles.mediaContain : ""
            }`}
          />
          <span
            className={`badge ${
              service.tone === "red"
                ? "badge-red"
                : service.tone === "green"
                ? "badge-green"
                : "badge-blue"
            } ${styles.mediaBadge}`}
          >
            {service.badgeLabel || service.category}
          </span>
        </div>
      ) : (
        <div className={styles.topRow}>
          <span className={`${styles.iconBox} ${toneClass}`}>
            <MedicalIcon name={service.iconName} size={22} />
          </span>
          <span className="badge badge-neutral">
            {service.badgeLabel || service.category}
          </span>
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.titleRow}>
          {service.image && (
            <span className={`${styles.iconBoxSm} ${toneClass}`}>
              <MedicalIcon name={service.iconName} size={17} />
            </span>
          )}
          <h3 className={styles.title}>{service.title}</h3>
        </div>
        <p className={styles.desc}>{service.shortDescription}</p>

        <div className={styles.actions}>
          <Link
            href={`/treatments/${service.slug}`}
            className="btn btn-secondary btn-sm"
          >
            <span>Learn More</span>
            <ArrowRight size={14} />
          </Link>

          {onSelectForBooking ? (
            <button
              type="button"
              className="btn btn-soft-blue btn-sm"
              onClick={() => onSelectForBooking(service.slug)}
            >
              <CalendarCheck size={14} />
              <span>Book</span>
            </button>
          ) : (
            <Link
              href={`/appointment?service=${service.slug}`}
              className="btn btn-soft-blue btn-sm"
            >
              <CalendarCheck size={14} />
              <span>Book</span>
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}

