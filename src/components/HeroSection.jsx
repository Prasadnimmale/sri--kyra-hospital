"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  ArrowRight,
  Siren,
  ShieldCheck,
  Clock,
  HeartPulse,
} from "lucide-react";
import { hospitalInfo } from "@/data/hospitalData";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlay = () => {
      const promise = video.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {
          // If browser/Low Power Mode blocks autoplay, keep poster visible cleanly
        });
      }
    };

    if (video.readyState >= 2) {
      tryPlay();
    } else {
      video.addEventListener("loadeddata", tryPlay, { once: true });
      video.load();
    }

    return () => {
      video.removeEventListener("loadeddata", tryPlay);
    };
  }, []);

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.content}
          initial={{
            opacity: 0,
            y: 36,
            clipPath: "inset(12% 0% 0% 0% round 20px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0% round 0px)",
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow eyebrow-red">
            <Siren size={15} />
            <span>24/7 Emergency &amp; Orthopedic Trauma Focus</span>
          </div>

          <h1 className={styles.headline}>
            Trusted Emergency, Orthopedic &amp; Trauma Care in{" "}
            <span className={styles.highlight}>Kakinada</span>
          </h1>

          <p className={styles.description}>
            <strong>{hospitalInfo.name}</strong> provides dedicated emergency
            response, orthopedic surgical expertise, joint replacement care, and
            patient-centered trauma management in Santhi Nagar, G.O. Colony,
            Kakinada.
          </p>

          <div className={styles.ctaRow}>
            <Link
              href="/appointment"
              className={`btn btn-primary btn-lg ${styles.bookCta}`}
            >
              <CalendarCheck size={18} />
              <span>Book Appointment</span>
              <ArrowRight size={18} className={styles.ctaArrow} />
            </Link>

            <Link
              href="/contact"
              className={`btn btn-emergency btn-lg ${styles.bookCta}`}
            >
              <Siren size={18} />
              <span>Emergency Call</span>
              <ArrowRight size={18} className={styles.ctaArrow} />
            </Link>
          </div>

          <div className={styles.highlights}>
            <div className={styles.highlightItem}>
              <span className={`${styles.highlightIcon} ${styles.iconRed}`}>
                <Clock size={17} />
              </span>
              <div>
                <div className={styles.highlightTitle}>Immediate Intake</div>
                <div className={styles.highlightSub}>
                  Prompt emergency evaluation
                </div>
              </div>
            </div>

            <div className={styles.highlightItem}>
              <span className={`${styles.highlightIcon} ${styles.iconBlue}`}>
                <HeartPulse size={17} />
              </span>
              <div>
                <div className={styles.highlightTitle}>Orthopedic Focus</div>
                <div className={styles.highlightSub}>
                  Joint, fracture &amp; trauma care
                </div>
              </div>
            </div>

            <div className={styles.highlightItem}>
              <span className={`${styles.highlightIcon} ${styles.iconGreen}`}>
                <ShieldCheck size={17} />
              </span>
              <div>
                <div className={styles.highlightTitle}>Transparent Care</div>
                <div className={styles.highlightSub}>
                  Clean facility &amp; supportive staff
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className={styles.visualCol}>
          <div className={styles.videoFrame}>
            {videoFailed ? (
              <img
                src="/images/sri-kyra-logo.png?v=5"
                alt="Sri Kyra Emergency & Trauma Center Logo"
                className={styles.fallbackLogo}
              />
            ) : (
              <video
                ref={videoRef}
                className={styles.heroVideo}
                poster="/images/sri-kyra-logo.png?v=5"
                autoPlay
                muted
                playsInline
                preload="auto"
                onError={() => setVideoFailed(true)}
                aria-label="Sri Kyra Emergency & Trauma Center medical logo animation"
              >
                <source
                  src="/videos/hero-logo-animation.mp4"
                  type="video/mp4"
                />
              </video>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
