"use client";

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Hero.module.css';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (textRef.current) {
      const words = textRef.current.querySelectorAll('.word');
      
      gsap.fromTo(words, 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.1, 
          duration: 1.5, 
          ease: "power4.out",
          delay: 2.5 // After loading screen
        }
      );
    }
  }, []);

  const headline = "A Symphony of Taste";

  return (
    <section ref={containerRef} className={styles.heroSection}>
      <motion.div style={{ y, opacity }} className={styles.backgroundWrapper}>
        <Image 
          src="/assets/hero-bg.png" 
          alt="Lumina Fine Dining" 
          fill 
          priority
          className={styles.backgroundImage}
        />
        <div className={styles.overlay} />
      </motion.div>

      {/* Luxury 3D Floating Element */}
      <motion.div 
        className={styles.floatingElement}
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className={styles.goldenOrb} />
        <div className={styles.goldenRing} />
      </motion.div>

      <div className={styles.content}>
        <motion.div 
          className={styles.textContent}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2 }}
        >
          <span className={styles.subtitle}>Michelin Star Experience</span>
          
          <h1 ref={textRef} className={styles.title}>
            {headline.split(' ').map((word, i) => (
              <span key={i} className={styles.wordWrapper}>
                <span className={`word ${styles.word}`}>{word}</span>
                {i !== headline.split(' ').length - 1 && '\u00A0'}
              </span>
            ))}
          </h1>
          
          <p className={styles.description}>
            Immerse yourself in a culinary journey where art, luxury, and 
            extraordinary flavors converge in perfect harmony.
          </p>

          <div className={styles.actions}>
            <Link href="/reservation" className={`${styles.primaryBtn} hover-target`}>Reserve a Table</Link>
            <Link href="/menu" className={`${styles.secondaryBtn} hover-target`}>Explore Menu</Link>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
      >
        <span>Scroll to Explore</span>
        <div className={styles.scrollLine}>
          <motion.div 
            className={styles.scrollDot}
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
