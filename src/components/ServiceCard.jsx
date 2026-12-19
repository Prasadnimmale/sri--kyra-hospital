"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MedicalIcon from "./MedicalIcon";
import RevealCard from "./RevealCard";
import styles from "./ServiceCard.module.css";

export default function ServiceCard({ service }) {
  const toneClass =
    service.tone === "red"
      ? styles.iconRed
      : service.tone === "green"
      ? styles.iconGreen
      : styles.iconBlue;

  return (
    <RevealCard
      className={`card ${styles.card} ${service.image ? styles.hasImage : ""}`}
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
            className="btn btn-soft-blue btn-sm"
          >
            <span>Learn More</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </RevealCard>
  );
}

