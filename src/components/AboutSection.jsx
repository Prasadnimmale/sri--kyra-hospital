"use client";

import { ShieldCheck, Siren, HeartHandshake, Sparkles } from "lucide-react";
import MotionSection from "./MotionSection";
import { hospitalInfo } from "@/data/hospitalData";
import styles from "./AboutSection.module.css";

const pillars = [
  {
    icon: Siren,
    tone: "red",
    title: "Emergency & Trauma Readiness",
    text: "Focused on rapid emergency intake and timely clinical stabilization for acute orthopedic and trauma cases.",
  },
  {
    icon: HeartHandshake,
    tone: "blue",
    title: "Patient-Focused Treatment",
    text: "Clear communication, compassionate nursing support, and individualized recovery guidance for patients and families.",
  },
  {
    icon: Sparkles,
    tone: "green",
    title: "Hygienic & Accessible Care",
    text: "Clean clinical facilities paired with transparent, reasonable charges and attention to eligible healthcare subsidies.",
  },
];

export default function AboutSection() {
  return (
    <MotionSection id="about" className="section section-shade-green">
      <div className={`container ${styles.grid}`}>
        <div className={styles.imageCol}>
          <div className={styles.imageWrap}>
            <img
              src="/images/sri-kyra-building-hd.jpg"
              alt="Sri Kyra Emergency & Trauma Center hospital building in Santhi Nagar, G.O. Colony, Kakinada"
              className={styles.image}
            />
          </div>
          <div className={styles.captionCard}>
            <ShieldCheck size={20} className={styles.captionIcon} />
            <div>
              <strong>Santhi Nagar, G.O. Colony, Kakinada</strong>
              <p>
                Accessible emergency and orthopedic care in the 100 Building
                Area, near Priya Hotel Management College.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.contentCol}>
          <div className="eyebrow">
            <span>About Us</span>
          </div>

          <h2 className="section-title">
            Dedicated to Timely Trauma &amp; Orthopedic Care
          </h2>

          <p className={styles.lead}>
            <strong>{hospitalInfo.name}</strong> in Kakinada, Andhra Pradesh is
            built around a straightforward medical philosophy: deliver prompt
            emergency evaluation, attentive orthopedic care, and clear,
            patient-friendly guidance when it matters most.
          </p>

          <p className={styles.bodyText}>
            Whether addressing urgent accident trauma, complex bone fractures,
            sports injuries, or chronic knee and back conditions, our approach
            prioritizes reduced waiting before initial emergency care, clinical
            hygiene, and supportive doctors and nursing staff.
          </p>

          <div className={styles.pillars}>
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className={styles.pillarCard}>
                  <span
                    className={`${styles.pillarIcon} ${
                      pillar.tone === "red"
                        ? styles.toneRed
                        : pillar.tone === "green"
                        ? styles.toneGreen
                        : styles.toneBlue
                    }`}
                  >
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                    <p className={styles.pillarText}>{pillar.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}

