"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarCheck, MapPin, Siren, Navigation, Phone } from "lucide-react";
import { hospitalInfo, navLinks } from "@/data/hospitalData";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      {/* Top Hospital Utility Bar */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.topBarLeft}>
            <span className={styles.topBarItem}>
              <MapPin size={13} />
              <span>Santhi Nagar, G.O. Colony, Kakinada – 533003</span>
            </span>
          </div>
          <div className={styles.topBarRight}>
            <span className={styles.emergencyTag}>
              <Siren size={13} />
              <span>24/7 Emergency &amp; Orthopedic Trauma Care</span>
            </span>
            {hospitalInfo.verifiedPhone && (
              <a
                href={`tel:${hospitalInfo.verifiedPhone}`}
                className={styles.topBarPhoneBtn}
              >
                <Phone size={12} />
                <span>{hospitalInfo.verifiedPhoneDisplay || hospitalInfo.verifiedPhone}</span>
              </a>
            )}
            <a
              href={hospitalInfo.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.topBarDirBtn}
            >
              <Navigation size={12} />
              <span>Directions</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className={styles.mainBar}>
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brand} onClick={closeMenu}>
            <img
              src="/images/sri-kyra-nav-2x.png?v=6"
              srcSet="/images/sri-kyra-nav-2x.png?v=6 1x, /images/sri-kyra-nav-3x.png?v=6 2x, /images/sri-kyra-logo-horizontal.png?v=6 3x"
              alt="Sri Kyra Emergency & Trauma Center — Revive, Regenerate, Relive"
              width={255}
              height={91}
              className={styles.fullLogoImg}
            />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${
                  isActive(item.href) ? styles.navLinkActive : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link
              href="/appointment"
              className={`btn btn-primary ${styles.desktopBookBtn}`}
            >
              <CalendarCheck size={17} />
              <span>Book Appointment</span>
            </Link>

            <button
              type="button"
              className={styles.menuBtn}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileDrawer}>
          <nav className={styles.mobileNav} aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.mobileLink} ${
                  isActive(item.href) ? styles.mobileLinkActive : ""
                }`}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <div className={styles.mobileActions}>
              <Link
                href="/appointment"
                className={`btn btn-primary ${styles.mobileCta}`}
                onClick={closeMenu}
              >
                <CalendarCheck size={17} />
                <span>Book Appointment</span>
              </Link>
              <a
                href={hospitalInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-soft-blue ${styles.mobileCta}`}
                onClick={closeMenu}
              >
                <Navigation size={16} />
                <span>Get Directions</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

