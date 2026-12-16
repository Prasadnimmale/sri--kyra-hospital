import styles from "./SriKyraLogo.module.css";

export default function SriKyraLogo({ variant = "horizontal" }) {
  const isStacked = variant === "stacked";

  return (
    <span
      className={`${styles.logoRoot} ${
        isStacked ? styles.stacked : styles.horizontal
      }`}
    >
      <img
        src="/images/sri-kyra-emblem-hd.png"
        alt="Sri Kyra Emergency & Trauma Center Emblem"
        className={styles.emblem}
      />

      <span className={styles.wordmark}>
        <span className={styles.titleBlock}>
          <span className={styles.sri}>SRI</span>
          <span className={styles.kyra}>KYRA</span>
        </span>
        <span className={styles.subTitle}>EMERGENCY &amp; TRAUMA CENTER</span>
        <span className={styles.divider} aria-hidden="true" />
        <span className={styles.tagline}>
          <span>Revive</span>
          <span className={styles.pipe} aria-hidden="true">|</span>
          <span>Regenerate</span>
          <span className={styles.pipe} aria-hidden="true">|</span>
          <span>Relive</span>
        </span>
      </span>
    </span>
  );
}
