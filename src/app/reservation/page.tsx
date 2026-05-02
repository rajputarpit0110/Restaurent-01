"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Clock, Info } from 'lucide-react';
import { useRouter } from 'next/navigation';
import DatePicker from '@/components/UI/DatePicker';
import styles from './page.module.css';

const TABLES = [
  { id: 'T1', type: 'round', seats: 2, status: 'available', x: 20, y: 20 },
  { id: 'T2', type: 'round', seats: 2, status: 'reserved', x: 20, y: 50 },
  { id: 'T3', type: 'rect', seats: 4, status: 'available', x: 50, y: 20 },
  { id: 'T4', type: 'rect', seats: 4, status: 'vip', x: 80, y: 20 },
  { id: 'T5', type: 'round', seats: 2, status: 'available', x: 50, y: 60 },
  { id: 'T6', type: 'booth', seats: 6, status: 'vip', x: 80, y: 70 },
];

export default function ReservationPage() {
  const router = useRouter();
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');
  const [step, setStep] = useState(1);

  const handleTableSelect = (table: any) => {
    if (table.status !== 'reserved') {
      setSelectedTable(table.id);
    }
  };

  const proceedToCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTable && date && time) {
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
          Reserve a Table
        </motion.h1>
      </header>

      <div className={styles.container}>
        {/* Left Side: Interactive Floor Plan */}
        <motion.div 
          className={styles.mapSection}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className={styles.mapHeader}>
            <h3>Dining Room Layout</h3>
            <div className={styles.legend}>
              <span className={styles.legendItem}><div className={`${styles.dot} ${styles.available}`} /> Available</span>
              <span className={styles.legendItem}><div className={`${styles.dot} ${styles.vip}`} /> VIP</span>
              <span className={styles.legendItem}><div className={`${styles.dot} ${styles.reserved}`} /> Reserved</span>
            </div>
          </div>
          
          <div className={styles.floorPlan}>
            <div className={styles.roomBoundary}>
              {TABLES.map((table) => (
                <motion.button
                  key={table.id}
                  className={`${styles.table} ${styles[table.type]} ${styles[table.status]} ${selectedTable === table.id ? styles.selected : ''}`}
                  style={{ left: `${table.x}%`, top: `${table.y}%` }}
                  onClick={() => handleTableSelect(table)}
                  whileHover={{ scale: table.status === 'reserved' ? 1 : 1.1 }}
                  whileTap={{ scale: table.status === 'reserved' ? 1 : 0.95 }}
                >
                  {table.id}
                  <div className={styles.tooltip}>{table.seats} Seats</div>
                </motion.button>
              ))}
              <div className={styles.barArea}>The Bar</div>
              <div className={styles.kitchenArea}>Kitchen</div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Booking Form */}
        <motion.div 
          className={styles.formSection}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className={styles.glassCard}>
            <form onSubmit={proceedToCheckout}>
              <h3 className={styles.formTitle}>Booking Details</h3>
              
              <div className={styles.inputGroup}>
                <label><Calendar size={16} /> Date</label>
                <DatePicker value={date} onChange={setDate} />
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label><Clock size={16} /> Time</label>
                  <select className={styles.input} value={time} onChange={(e) => setTime(e.target.value)} required>
                    <option value="" disabled>Select Time</option>
                    <option value="18:00">18:00</option>
                    <option value="19:00">19:00</option>
                    <option value="20:00">20:00</option>
                    <option value="21:00">21:00</option>
                  </select>
                </div>

                <div className={styles.inputGroup}>
                  <label><Users size={16} /> Guests</label>
                  <select className={styles.input} value={guests} onChange={(e) => setGuests(e.target.value)} required>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests</option>
                  </select>
                </div>
              </div>

              {selectedTable && (
                <motion.div 
                  className={styles.selectionSummary}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <Info size={16} /> Selected Table: {selectedTable}
                </motion.div>
              )}

              <button 
                type="submit" 
                className={`${styles.submitBtn} hover-target`}
                disabled={!selectedTable || !date || !time}
              >
                Proceed to Checkout
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
