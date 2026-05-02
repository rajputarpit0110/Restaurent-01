"use client";

import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, Variants } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuVariants: Variants = {
    closed: { opacity: 0, y: "-100%", transition: { duration: 0.5, ease: "easeInOut" } },
    open: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeInOut" } }
  };

  return (
    <>
      <motion.nav 
        className={`${styles.navbar} glass`}
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" }
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            LUMINA
          </Link>

          <div className={styles.desktopLinks}>
            <Link href="/#about" className="hover-target">Our Story</Link>
            <Link href="/menu" className="hover-target">Menu</Link>
            <Link href="/#gallery" className="hover-target">Gallery</Link>
          </div>

          <div className={styles.actions}>
            <Link href="/reservation" className={`${styles.reserveBtn} hover-target`}>Reserve</Link>
            <button className={styles.mobileToggle} onClick={toggleMenu}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu */}
      <motion.div 
        className={styles.mobileMenu}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={menuVariants}
      >
        <div className={styles.mobileMenuHeader}>
          <span className={styles.logo}>LUMINA</span>
          <button onClick={toggleMenu} className="hover-target">
            <X size={32} />
          </button>
        </div>
        <div className={styles.mobileLinks}>
          <Link href="/#about" onClick={toggleMenu}>Our Story</Link>
          <Link href="/menu" onClick={toggleMenu}>Menu</Link>
          <Link href="/#gallery" onClick={toggleMenu}>Gallery</Link>
          <Link href="/reservation" onClick={toggleMenu} className={styles.mobileReserveBtn}>Reserve Table</Link>
        </div>
      </motion.div>
    </>
  );
}
