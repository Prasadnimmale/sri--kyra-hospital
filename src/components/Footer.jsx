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
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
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

