"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import DatePicker from '../UI/DatePicker';
import styles from './ReservationFooter.module.css';

export default function ReservationFooter() {
  const router = useRouter();
  const [date, setDate] = useState('');
  return (
    <section id="reservation" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.reservationBox}>
          <div className={styles.reservationContent}>
            <span className={styles.label}>Join Us</span>
            <h2 className={styles.heading}>Reserve Your Table</h2>
            <p className={styles.description}>
              Experience the pinnacle of fine dining. Reservations are released on the first day of every month for the following month.
            </p>
          </div>
          
          <div className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Date</label>
              <DatePicker value={date} onChange={setDate} />
            </div>
            <div className={styles.inputGroup}>
              <label>Guests</label>
              <select className={styles.input}>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5+ Guests</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label>Time</label>
              <select className={styles.input}>
                <option>18:00</option>
                <option>19:00</option>
                <option>20:00</option>
                <option>21:00</option>
              </select>
            </div>
            <button type="button" onClick={() => router.push('/reservation')} className={`${styles.submitBtn} hover-target`}>
              Find a Table
            </button>
          </div>
        </div>

        <footer className={styles.footer}>
          <div className={styles.footerTop}>
            <div className={styles.brandCol}>
              <h3 className={styles.brandName}>LUMINA</h3>
              <p className={styles.address}>
                124 Luxury Avenue<br/>
                New York, NY 10012
              </p>
            </div>
            <div className={styles.linksCol}>
              <h4>Explore</h4>
              <Link href="/#about" className="hover-target">Our Story</Link>
              <Link href="/menu" className="hover-target">Menu</Link>
              <Link href="/private-events" className="hover-target">Private Events</Link>
            </div>
            <div className={styles.linksCol}>
              <h4>Contact</h4>
              <a href="mailto:reservations@lumina.com" className="hover-target">reservations@lumina.com</a>
              <a href="tel:+12125550199" className="hover-target">+1 (212) 555-0199</a>
            </div>
          </div>
          
          <div className={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} LUMINA. All Rights Reserved.</p>
            <div className={styles.socials}>
              <a href="#" className="hover-target">Instagram</a>
              <a href="#" className="hover-target">Facebook</a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
