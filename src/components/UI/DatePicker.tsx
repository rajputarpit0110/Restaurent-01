import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import styles from './DatePicker.module.css';

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  className?: string;
}

export default function DatePicker({ value, onChange, className = '' }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const popupRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDateSelect = (day: number) => {
    const formattedDate = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    onChange(formattedDate);
    setIsOpen(false);
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const renderDays = () => {
    const days = [];
    const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

    // Headers
    weekDays.forEach((day) => {
      days.push(<div key={`header-${day}`} className={styles.dayHeader}>{day}</div>);
    });

    // Empty cells
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className={styles.emptyDay} />);
    }

    // Days
    for (let day = 1; day <= daysInMonth; day++) {
      const dateToCheck = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const isPast = dateToCheck < today;
      // VIP blackout dates: 15th and 25th of every month
      const isVIPBlackout = day === 15 || day === 25;
      
      const formattedDate = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isSelected = value === formattedDate;
      const isDisabled = isPast || isVIPBlackout;

      let className = `${styles.dayButton} ${isSelected ? styles.selected : ''} ${isDisabled ? styles.disabled : ''}`;
      if (isVIPBlackout && !isPast) {
        className += ` ${styles.vipDay}`;
      }

      days.push(
        <button
          key={`day-${day}`}
          type="button"
          disabled={isDisabled}
          className={className}
          onClick={() => handleDateSelect(day)}
        >
          {day}
        </button>
      );
    }
    return days;
  };

  return (
    <div className={`${styles.wrapper} ${className}`} ref={popupRef}>
      <button 
        type="button" 
        className={styles.triggerBtn} 
        onClick={() => setIsOpen(!isOpen)}
      >
        <CalendarIcon size={18} className={styles.icon} />
        <span>{value || 'Select Date'}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.calendarPopup}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles.header}>
              <button type="button" onClick={handlePrevMonth} className={styles.navBtn}>
                <ChevronLeft size={20} />
              </button>
              <span className={styles.monthLabel}>
                {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </span>
              <button type="button" onClick={handleNextMonth} className={styles.navBtn}>
                <ChevronRight size={20} />
              </button>
            </div>
            
            <div className={styles.grid}>
              {renderDays()}
            </div>

            <div className={styles.legend}>
              <span className={styles.legendItem}><div className={styles.dotGold} /> Available</span>
              <span className={styles.legendItem}><div className={styles.dotRed} /> VIP Only</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
