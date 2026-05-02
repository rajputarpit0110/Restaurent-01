"use client";

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';

export default function ConfirmationPage() {
  return (
    <main className={styles.main}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={styles.container}
      >
        <div className={styles.glassCard}>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 10, delay: 0.4 }}
            className={styles.iconWrapper}
          >
            <CheckCircle size={80} className={styles.successIcon} />
          </motion.div>
          
          <h1 className={styles.title}>Reservation Confirmed</h1>
          <p className={styles.subtitle}>
            Your table is secured. A confirmation email with your exclusive itinerary has been sent.
          </p>
          
          <div className={styles.invoice}>
            <h3>Confirmation #LUM-8924X</h3>
            <div className={styles.summaryItem}>
              <span>Date & Time</span>
              <span>Oct 24, 2026 at 19:30</span>
            </div>
            <div className={styles.summaryItem}>
              <span>Experience</span>
              <span>LUMINA Tasting Menu</span>
            </div>
            <div className={styles.summaryItem}>
              <span>Deposit Paid</span>
              <span className={styles.goldText}>$150.00</span>
            </div>
          </div>

          <Link href="/" className={`${styles.btn} hover-target`}>
            Return to Homepage
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
