"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Apple } from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function CheckoutPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        router.push('/confirmation');
      }, 2000);
    }
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        {/* Progress Bar */}
        <div className={styles.progressContainer}>
          <div className={styles.progressBar}>
            <motion.div 
              className={styles.progressFill} 
              initial={{ width: '0%' }}
              animate={{ width: `${((step - 1) / 3) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className={styles.stepLabels}>
            <span className={step >= 1 ? styles.activeStep : ''}>Details</span>
            <span className={step >= 2 ? styles.activeStep : ''}>Guest</span>
            <span className={step >= 3 ? styles.activeStep : ''}>Payment</span>
            <span className={step >= 4 ? styles.activeStep : ''}>Confirm</span>
          </div>
        </div>

        <div className={styles.formWrapper}>
          <AnimatePresence mode="popLayout">
            {/* STEP 1: Details Review */}
            {step === 1 && (
              <motion.form 
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className={styles.stepForm}
                onSubmit={handleNext}
              >
                <h2>Review Reservation</h2>
                <div className={styles.summaryCard}>
                  <div className={styles.summaryItem}>
                    <span>Experience</span>
                    <span>LUMINA Tasting Menu</span>
                  </div>
                  <div className={styles.summaryItem}>
                    <span>Date & Time</span>
                    <span>Oct 24, 2026 at 19:30</span>
                  </div>
                  <div className={styles.summaryItem}>
                    <span>Guests</span>
                    <span>2 Guests</span>
                  </div>
                  <div className={styles.summaryItem}>
                    <span>Deposit Required</span>
                    <span className={styles.goldText}>$150.00</span>
                  </div>
                </div>
                <button type="submit" className={styles.btn}>Continue to Guest Info</button>
              </motion.form>
            )}

            {/* STEP 2: Customer Info */}
            {step === 2 && (
              <motion.form 
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className={styles.stepForm}
                onSubmit={handleNext}
              >
                <h2>Guest Information</h2>
                <div className={styles.inputGroup}>
                  <label>Full Name</label>
                  <input type="text" required placeholder="John Doe" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Email Address</label>
                  <input type="email" required placeholder="john@example.com" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Phone Number</label>
                  <input type="tel" required placeholder="+1 (555) 000-0000" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Special Requests (Allergies, Occasions)</label>
                  <textarea placeholder="e.g. Anniversary, Gluten-free..." rows={3} />
                </div>
                <div className={styles.btnGroup}>
                  <button type="button" className={styles.backBtn} onClick={() => setStep(1)}>Back</button>
                  <button type="submit" className={styles.btn}>Continue to Payment</button>
                </div>
              </motion.form>
            )}

            {/* STEP 3: Payment */}
            {step === 3 && (
              <motion.form 
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className={styles.stepForm}
                onSubmit={handleNext}
              >
                <h2>Secure Payment</h2>
                
                <div className={styles.paymentMethods}>
                  <div 
                    className={`${styles.methodCard} ${paymentMethod === 'card' ? styles.activeMethod : ''}`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <CreditCard size={24} />
                    <span>Credit Card</span>
                  </div>
                  <div 
                    className={`${styles.methodCard} ${paymentMethod === 'apple' ? styles.activeMethod : ''}`}
                    onClick={() => setPaymentMethod('apple')}
                  >
                    <Apple size={24} />
                    <span>Apple Pay</span>
                  </div>
                </div>

                <AnimatePresence>
                  {paymentMethod === 'card' && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className={styles.cardDetails}
                    >
                      <div className={styles.inputGroup}>
                        <label>Card Number</label>
                        <input type="text" required placeholder="0000 0000 0000 0000" />
                      </div>
                      <div className={styles.row}>
                        <div className={styles.inputGroup}>
                          <label>Expiry Date</label>
                          <input type="text" required placeholder="MM/YY" />
                        </div>
                        <div className={styles.inputGroup}>
                          <label>CVC</label>
                          <input type="text" required placeholder="123" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className={styles.btnGroup}>
                  <button type="button" className={styles.backBtn} disabled={isProcessing} onClick={() => setStep(2)}>Back</button>
                  <button type="submit" className={styles.btn} disabled={isProcessing}>
                    {isProcessing ? 'Processing...' : 'Pay $150.00 Deposit'}
                  </button>
                </div>
              </motion.form>
            )}

          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
