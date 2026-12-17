import Link from "next/link";
import { MapPin, Navigation, Instagram, Facebook, Phone, ArrowRight } from "lucide-react";
import { hospitalInfo, navLinks } from "@/data/hospitalData";
import { services } from "@/data/services";
import { doctors } from "@/data/doctors";
import styles from "./Footer.module.css";

export default function Footer() {
  const featuredServices = services.slice(0, 6);
  const featuredDoctors = doctors.slice(0, 5);
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brand}>
            <span className={styles.logoCard}>
              <img
                src="/images/sri-kyra-logo.png?v=5"
                alt="Sri Kyra Emergency & Trauma Center — Revive, Regenerate, Relive"
                className={styles.footerLogoImg}
              />
            </span>
          </Link>

          <p className={styles.intro}>
            Dedicated to timely emergency intake, orthopedic surgical care,
            joint care, and patient-focused trauma recovery in Kakinada, Andhra
            Pradesh.
          </p>

          <div className={styles.socialIconsRow} aria-label="Social media links">
            <a
              href={hospitalInfo.instagramUrl || "https://www.instagram.com/"}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIconBtn} ${styles.instaBtn}`}
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram size={18} />
            </a>

            <a
              href={hospitalInfo.facebookUrl || "https://www.facebook.com/"}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIconBtn} ${styles.fbBtn}`}
              aria-label="Facebook"
              title="Facebook"
            >
              <Facebook size={18} />
            </a>

            <a
              href={hospitalInfo.whatsappUrl || "https://wa.me/919256725567"}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIconBtn} ${styles.waBtn}`}
              aria-label="WhatsApp"
              title="Chat on WhatsApp"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.031 2C6.508 2 2.02 6.486 2.02 12.008c0 1.763.46 3.485 1.335 5.004L2 22l5.134-1.346a9.98 9.98 0 0 0 4.897 1.278h.004c5.522 0 10.01-4.486 10.01-10.008C22.045 6.486 17.554 2 12.031 2zm5.818 14.122c-.246.693-1.434 1.325-1.99 1.409-.506.077-1.15.109-1.855-.116-.428-.136-.978-.318-1.685-.622-2.966-1.279-4.902-4.267-5.05-4.464-.148-.197-1.205-1.602-1.205-3.056 0-1.454.762-2.169 1.033-2.465.27-.295.59-.37.787-.37.197 0 .394.002.566.01.182.009.426-.069.666.508.246.592.836 2.044.91 2.192.074.148.123.32.025.517-.099.197-.148.32-.295.492-.148.172-.31.385-.443.517-.148.148-.301.309-.13.604.173.296.766 1.263 1.644 2.046 1.13 1.007 2.083 1.32 2.378 1.468.295.148.468.123.64-.074.172-.197.738-.862.935-1.158.197-.295.394-.246.665-.148.27.099 1.722.813 2.017.96.296.148.493.222.566.345.074.123.074.714-.172 1.407z" />
              </svg>
            </a>
          </div>

          <div className={styles.socialRow}>
            <a
              href={hospitalInfo.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerPill}
            >
              <Navigation size={15} />
              <span>Google Maps Directions</span>
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h4 className={styles.heading}>Quick Navigation</h4>
          <ul className={styles.list}>
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/appointment" className={styles.link}>
                Book Appointment
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.heading}>Medical Services</h4>
          <ul className={styles.list}>
            {featuredServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/treatments/${service.slug}`}
                  className={styles.link}
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.heading}>Doctors Directory</h4>
          <ul className={styles.list}>
            {featuredDoctors.map((doctor) => (
              <li key={doctor.slug}>
                <Link href={`/doctors/${doctor.slug}`} className={styles.link}>
                  {doctor.name}
                </Link>
              </li>
            ))}
            <li className={styles.viewAllItem}>
              <Link href="/doctors" className={styles.viewAllBtn}>
                <span>View All Specialists</span>
                <ArrowRight size={14} />
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.heading}>Hospital Location</h4>
          <div className={styles.addressBlock}>
            <MapPin size={16} className={styles.addrIcon} />
            <p className={styles.addressText}>{hospitalInfo.fullAddress}</p>
          </div>
          <div className={styles.addressBlock}>
            <Phone size={16} className={styles.addrIcon} />
            <p className={styles.addressText}>
              {hospitalInfo.verifiedPhone ? (
                <a
                  href={`tel:${hospitalInfo.verifiedPhone}`}
                  className={styles.linkStrong}
                >
                  {hospitalInfo.verifiedPhoneDisplay || hospitalInfo.verifiedPhone}
                </a>
              ) : (
                "Verified phone number pending official update."
              )}
            </p>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <p>
            © {currentYear} {hospitalInfo.name}, Kakinada. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

