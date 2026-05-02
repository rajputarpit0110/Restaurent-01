"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './AnimatedBackground.module.css';

export default function AnimatedBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{id: string, left: string, top: string, delay: string, duration: string}>>([]);

  useEffect(() => {
    // Generate particles only on the client
    const generatedParticles = [...Array(15)].map(() => ({
      id: crypto.randomUUID(),
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${10 + Math.random() * 10}s`
    }));
    setParticles(generatedParticles);

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position between -1 and 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={styles.backgroundContainer}>
      {/* Base dark gradient */}
      <div className={styles.baseLayer} />
      
      {/* Slow moving ambient glows */}
      <motion.div 
        className={`${styles.glow} ${styles.glowPrimary}`}
        animate={{
          x: mousePosition.x * 50,
          y: mousePosition.y * 50,
        }}
        transition={{ type: "tween", ease: "linear", duration: 1 }}
      />
      
      <motion.div 
        className={`${styles.glow} ${styles.glowSecondary}`}
        animate={{
          x: mousePosition.x * -30,
          y: mousePosition.y * -30,
        }}
        transition={{ type: "tween", ease: "linear", duration: 1.5 }}
      />

      {/* Floating particles (Client generated) */}
      <div className={styles.particles}>
        {particles.map((p) => (
          <div key={p.id} className={styles.particle} style={{
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.duration
          }} />
        ))}
      </div>
      
      {/* Noise texture overlay for premium feel */}
      <div className={styles.noiseOverlay} />
    </div>
  );
}
