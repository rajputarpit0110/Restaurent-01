"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import DatePicker from '@/components/UI/DatePicker';
import styles from './page.module.css';

const PACKAGES = [
  { id: 'corporate', name: 'Corporate Event', basePrice: 5000, description: 'Exclusive use of the main dining room, premium AV setup, and curated 4-course menu.', image: '/assets/gallery_1.png' },
  { id: 'wedding', name: 'Luxury Wedding', basePrice: 15000, description: 'Full venue buyout, bespoke 7-course tasting menu, champagne reception, and dedicated planner.', image: '/assets/hero-bg.png' },
  { id: 'vip', name: 'VIP Private Party', basePrice: 8000, description: 'Access to the private wine cellar and tasting room. Rare vintage pairings included.', image: '/assets/gallery_2.png' },
];

export default function PrivateEventsPage() {
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState(PACKAGES[0]);
  const [guests, setGuests] = useState(50);
  const [date, setDate] = useState('');
  
  // Simple pricing calculator
  const calculateTotal = () => {
    return selectedPackage.basePrice + (guests * 150); // Base + $150 per head
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (date) {
      router.push('/checkout');
    }
  };

  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Exclusive Venue Booking
        </motion.h1>
        <p className={styles.subtitle}>Host your most prestigious events at LUMINA.</p>
      </header>

      <div className={styles.container}>
        <motion.div 
          className={styles.packagesSection}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2>Select a Package</h2>
          <div className={styles.packageGrid}>
            {PACKAGES.map((pkg) => (
              <div 
                key={pkg.id} 
                className={`${styles.packageCard} ${selectedPackage.id === pkg.id ? styles.selected : ''}`}
                onClick={() => setSelectedPackage(pkg)}
              >
                <div className={styles.imageWrapper}>
                  <Image src={pkg.image} alt={pkg.name} fill className={styles.image} />
                </div>
                <div className={styles.cardContent}>
                  <h3>{pkg.name}</h3>
                  <p>{pkg.description}</p>
                  <span className={styles.price}>From ${pkg.basePrice.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className={styles.calculatorSection}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className={styles.glassCard}>
            <h2>Event Details</h2>
            <form onSubmit={handleBooking} className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Event Date</label>
                <DatePicker value={date} onChange={setDate} />
              </div>
              
              <div className={styles.inputGroup}>
                <label>Number of Guests: {guests}</label>
                <input 
                  type="range" 
                  min="20" 
                  max="150" 
                  step="5"
                  value={guests} 
                  onChange={e => setGuests(parseInt(e.target.value))}
                  className={styles.rangeInput}
                />
                <div className={styles.rangeLabels}>
                  <span>20</span>
                  <span>150 (Max Capacity)</span>
                </div>
              </div>

              <div className={styles.summaryBox}>
                <div className={styles.summaryRow}>
                  <span>Package Base ({selectedPackage.name})</span>
                  <span>${selectedPackage.basePrice.toLocaleString()}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Guest Catering ({guests} x $150)</span>
                  <span>${(guests * 150).toLocaleString()}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Estimated Total</span>
                  <span>${calculateTotal().toLocaleString()}</span>
                </div>
              </div>

              <button type="submit" className={`${styles.submitBtn} hover-target`} disabled={!date}>
                Request Booking
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
