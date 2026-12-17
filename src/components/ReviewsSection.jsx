"use client";

import { motion } from "framer-motion";
import { MessageSquareHeart, ExternalLink, Star, CheckCircle2 } from "lucide-react";
import MotionSection from "./MotionSection";
import MedicalIcon from "./MedicalIcon";
import { reviewThemes, googleReviews } from "@/data/reviewsAndGallery";
import { hospitalInfo } from "@/data/hospitalData";
import styles from "./ReviewsSection.module.css";

export default function ReviewsSection() {
  const reviewCtaHref =
    hospitalInfo.googleReviewsUrl || hospitalInfo.googleMapsDirectionsUrl;

  return (
    <MotionSection id="reviews" className="section section-shade-green">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow eyebrow-green">
            <MessageSquareHeart size={15} />
            <span>Verified Google Patient Reviews</span>
          </div>
          <h2 className="section-title">What Our Patients Say</h2>
          <p className="section-subtitle">
            Real patient experiences at Sri Kyra Emergency &amp; Trauma Center,
            Kakinada—highlighting immediate emergency intake, surgical expertise,
            affordability, and caring staff.
          </p>
        </div>

        {/* Highlight Themes Strip */}
        <div className={styles.themesGrid}>
          {reviewThemes.map((item) => {
            const toneClass =
              item.tone === "red"
                ? styles.iconRed
                : item.tone === "green"
                ? styles.iconGreen
                : styles.iconBlue;

            return (
              <div key={item.id} className={styles.themeChip}>
                <span className={`${styles.chipIcon} ${toneClass}`}>
                  <MedicalIcon name={item.iconName} size={17} />
                </span>
                <div>
                  <strong className={styles.chipTitle}>{item.title}</strong>
                  <p className={styles.chipSub}>{item.summary}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verified Google Reviews Cards */}
        <div className={styles.reviewsGrid}>
          {googleReviews.map((review) => (
            <motion.article
              key={review.id}
              className={`card ${styles.reviewCard}`}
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
              <div className={styles.reviewHeader}>
                <span
                  className={styles.avatar}
                  style={{ backgroundColor: review.avatarBg }}
                  aria-hidden="true"
                >
                  {review.initials}
                </span>
                <div className={styles.authorInfo}>
                  <h3 className={styles.authorName}>{review.author}</h3>
                  <span className={styles.authorMeta}>{review.meta}</span>
                </div>
                <span className={styles.googleTag} title="Google Review">
                  G
                </span>
              </div>

              <div className={styles.ratingRow}>
                <div
                  className={styles.stars}
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={15}
                      fill="#F59E0B"
                      color="#F59E0B"
                    />
                  ))}
                </div>
                <span className={styles.timeAgo}>{review.timeAgo}</span>
              </div>

              <p className={styles.reviewText}>&ldquo;{review.text}&rdquo;</p>
            </motion.article>
          ))}
        </div>

        <div className={styles.ctaBar}>
          <div className={styles.ctaInfo}>
            <CheckCircle2 size={18} className={styles.ctaIcon} />
            <span>
              Read more verified patient reviews or leave your feedback on
              Google Maps.
            </span>
          </div>

          <a
            href={reviewCtaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>View Google Reviews</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </MotionSection>
  );
}
