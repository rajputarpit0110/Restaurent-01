"use client";

import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './ReservationCTA.module.css';

export default function ReservationCTA() {
  const router = useRouter();
  return (
    <motion.button 
      onClick={() => router.push('/private-events')}
      className={`${styles.cta} hover-target glass`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.8, ease: "easeInOut" }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className={styles.iconWrapper}>
        <Calendar size={20} />
      </div>
      <span className={styles.text}>Book Venue</span>
    </motion.button>
  );
}
