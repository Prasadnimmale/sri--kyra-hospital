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
              {hospitalInfo.whatsappUrl && (
                <a
                  href={hospitalInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-lg ${styles.whatsappBtn}`}
                >
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.031 2C6.508 2 2.02 6.486 2.02 12.008c0 1.763.46 3.485 1.335 5.004L2 22l5.134-1.346a9.98 9.98 0 0 0 4.897 1.278h.004c5.522 0 10.01-4.486 10.01-10.008C22.045 6.486 17.554 2 12.031 2zm5.818 14.122c-.246.693-1.434 1.325-1.99 1.409-.506.077-1.15.109-1.855-.116-.428-.136-.978-.318-1.685-.622-2.966-1.279-4.902-4.267-5.05-4.464-.148-.197-1.205-1.602-1.205-3.056 0-1.454.762-2.169 1.033-2.465.27-.295.59-.37.787-.37.197 0 .394.002.566.01.182.009.426-.069.666.508.246.592.836 2.044.91 2.192.074.148.123.32.025.517-.099.197-.148.32-.295.492-.148.172-.31.385-.443.517-.148.148-.301.309-.13.604.173.296.766 1.263 1.644 2.046 1.13 1.007 2.083 1.32 2.378 1.468.295.148.468.123.64-.074.172-.197.738-.862.935-1.158.197-.295.394-.246.665-.148.27.099 1.722.813 2.017.96.296.148.493.222.566.345.074.123.074.714-.172 1.407z" />
                  </svg>
                  <span>
                    WhatsApp:{" "}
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

