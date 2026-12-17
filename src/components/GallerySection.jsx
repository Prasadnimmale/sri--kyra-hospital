"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Instagram, ExternalLink, Film } from "lucide-react";
import MotionSection from "./MotionSection";
import { galleryVideos } from "@/data/reviewsAndGallery";
import { hospitalInfo } from "@/data/hospitalData";
import styles from "./GallerySection.module.css";

export default function GallerySection() {
  const sectionRef = useRef(null);
  const [shouldLoadVideos, setShouldLoadVideos] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideos(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const instagramHref =
    hospitalInfo.instagramUrl || "https://www.instagram.com/";

  return (
    <MotionSection id="gallery" className="section section-shade-blue">
      <div className="container" ref={sectionRef}>
        <div className="section-header">
          <div className="eyebrow">
            <Film size={15} />
            <span>Hospital Video Gallery &amp; Instagram</span>
          </div>
          <h2 className="section-title">
            Emergency &amp; Orthopedic Care Reels
          </h2>
          <p className="section-subtitle">
            Watch hospital updates, emergency trauma readiness, and orthopedic
            care highlights from Sri Kyra Emergency &amp; Trauma Center,
            Kakinada.
          </p>
        </div>

        <div className={styles.videoGrid}>
          {galleryVideos.map((item) => {
            const badgeClass =
              item.tone === "red"
                ? "badge-red"
                : item.tone === "green"
                ? "badge-green"
                : "badge-blue";

            return (
              <motion.article
                key={item.id}
                className={`card ${styles.card}`}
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
                <div className={styles.videoWrap}>
                  <video
                    className={styles.video}
                    src={
                      shouldLoadVideos ? `${item.videoSrc}#t=0.5` : undefined
                    }
                    controls
                    playsInline
                    preload={shouldLoadVideos ? "metadata" : "none"}
                  />
                  <span className={`badge ${badgeClass} ${styles.floatingTag}`}>
                    {item.tag}
                  </span>
                </div>

                <div className={styles.body}>
                  <span className={styles.category}>{item.category}</span>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.desc}>{item.description}</p>

                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardInstaBtn}
                  >
                    <Instagram size={16} />
                    <span>View on Instagram</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className={styles.instagramFooter}>
          <div className={styles.instagramMeta}>
            <span className={styles.instaIcon}>
              <Instagram size={22} />
            </span>
            <div>
              <strong>Follow Sri Kyra Emergency &amp; Trauma Center on Instagram</strong>
              <p>
                Stay connected for orthopedic awareness videos, trauma care
                updates, and hospital highlights.
              </p>
            </div>
          </div>

          <a
            href={instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.followInstaBtn}
          >
            <Instagram size={18} />
            <span>Follow on Instagram</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </MotionSection>
  );
}
