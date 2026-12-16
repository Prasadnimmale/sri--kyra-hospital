"use client";

import { MapPin, Navigation, Phone, Siren, ExternalLink } from "lucide-react";
import MotionSection from "./MotionSection";
import { hospitalInfo } from "@/data/hospitalData";
import styles from "./MapContactSection.module.css";

export default function MapContactSection() {
  return (
    <MotionSection id="contact" className="section section-shade-tri">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <MapPin size={15} />
            <span>Location &amp; Directions</span>
          </div>
          <h2 className="section-title">Visit Sri Kyra Emergency &amp; Trauma Center</h2>
          <p className="section-subtitle">
            Located in Santhi Nagar, G.O. Colony, Kakinada with direct Google
            Maps navigation for patients and emergency visits.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.infoCard}>
            <div className={styles.block}>
              <span className={`${styles.iconBox} ${styles.iconBlue}`}>
                <MapPin size={20} />
              </span>
              <div>
                <h3 className={styles.blockTitle}>Hospital Address</h3>
                <address className={styles.address}>
                  {hospitalInfo.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
            </div>

            <div className={styles.block}>
              <span className={`${styles.iconBox} ${styles.iconRed}`}>
                <Siren size={20} />
              </span>
              <div>
                <h3 className={styles.blockTitle}>Emergency &amp; Trauma Desk</h3>
                <p className={styles.blockText}>
                  For urgent trauma or fracture emergencies, proceed directly to
                  the hospital location in Santhi Nagar, G.O. Colony, Kakinada.
                </p>
              </div>
            </div>

            <div className={styles.block}>
              <span className={`${styles.iconBox} ${styles.iconGreen}`}>
                <Phone size={20} />
              </span>
              <div>
                <h3 className={styles.blockTitle}>Contact Number</h3>
                {hospitalInfo.verifiedPhone ? (
                  <a
                    href={`tel:${hospitalInfo.verifiedPhone}`}
                    className={styles.phoneLink}
                  >
                    {hospitalInfo.verifiedPhoneDisplay || hospitalInfo.verifiedPhone}
                  </a>
                ) : (
                  <p className={styles.blockText}>
                    Verified hospital telephone number is pending official
                    update. Please refer to the hospital&apos;s Google Maps
                    listing or visit the front desk directly.
                  </p>
                )}
              </div>
            </div>

            <div className={styles.ctaGroup}>
              {hospitalInfo.verifiedPhone && (
                <a
                  href={`tel:${hospitalInfo.verifiedPhone}`}
                  className="btn btn-emergency btn-lg"
                >
                  <Phone size={18} />
                  <span>
                    Call Emergency:{" "}
                    {hospitalInfo.verifiedPhoneDisplay ||
                      hospitalInfo.verifiedPhone}
                  </span>
                </a>
              )}
              <a
                href={hospitalInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                <Navigation size={18} />
                <span>Get Directions on Google Maps</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          <div className={styles.mapWrap}>
            <iframe
              title="Sri Kyra Emergency & Trauma Center Location Map"
              src={hospitalInfo.googleMapsEmbedUrl}
              className={styles.mapFrame}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </MotionSection>
  );
}

