// ============================================================
// Footer — Dark Editorial Design
// ============================================================
import React from 'react';
import { eventDetails } from '../../data/eventData';
import styles from './Footer.module.css';

const Footer: React.FC = () => (
  <footer className={styles.footer} id="contact" aria-label="Footer">

    {/* ── Gradient divider at top ── */}
    <div className={styles.topDivider} aria-hidden="true" />

    <div className={styles.inner}>

      {/* ── Event Concluded Block ── */}
      <div className={styles.ctaBlock}>
        <span className={styles.ctaOverline}>Thank You for Joining Us</span>
        <h2 className={styles.ctaHeading}>Event Officially Completed</h2>
        <p className={styles.ctaSub}>
          The Future Skills Summit &amp; Awards 2026 has officially concluded.<br />
          Registrations are now closed.
        </p>
        <span
          className={`${styles.ctaBtn} ${styles.ctaBtnClosed}`}
          role="status"
          aria-label="Registration is closed for this event"
        >
          <span className={styles.closedDot} aria-hidden="true" />
          REGISTRATION CLOSED
        </span>
      </div>

      {/* ── Info Columns ── */}
      <div className={styles.infoColumns}>
        <div className={styles.infoCol}>
          <span className={styles.colLabel}>Date</span>
          <span className={styles.colValue}>{eventDetails.day}</span>
          <span className={styles.colSub}>{eventDetails.date}</span>
        </div>

        <div className={styles.colDivider} />

        <div className={styles.infoCol}>
          <span className={styles.colLabel}>Venue</span>
          <span className={styles.colValue}>{eventDetails.venue}</span>
          <span className={styles.colSub}>{eventDetails.city}</span>
        </div>

        <div className={styles.colDivider} />

        <div className={styles.infoCol}>
          <span className={styles.colLabel}>Inquiries</span>
          <a href={`tel:${eventDetails.phone1}`} className={styles.colPhone}>{eventDetails.phone1}</a>
          <a href={`tel:${eventDetails.phone2}`} className={styles.colPhone}>{eventDetails.phone2}</a>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomGradient} aria-hidden="true" />
        <p className={styles.copyright}>
          © 2026 Quality Thought · Future Skills Summit &amp; Awards · All Rights Reserved
        </p>
      </div>

    </div>
  </footer>
);

export default Footer;
