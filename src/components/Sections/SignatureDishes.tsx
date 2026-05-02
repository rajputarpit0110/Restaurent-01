"use client";

import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion';
import Image from 'next/image';
import styles from './SignatureDishes.module.css';

const dishes = [
  {
    id: 1,
    title: "Seared Scallop Symphony",
    description: "Hokkaido scallops, saffron emulsion, sea bean salad, coral tuile",
    image: "/assets/dish_1.png",
  },
  {
    id: 2,
    title: "Dark Chocolate Nebula",
    description: "Valrhona grand cru, gold leaf, blackberry coulis, smoked sea salt",
    image: "/assets/dish_2.png",
  }
];

function DishCard({ dish, index }: { dish: typeof dishes[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Rotate based on mouse position over the card
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      className={styles.cardContainer}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
      }}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
    >
      <motion.div 
        className={`${styles.card} glass hover-target`}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
      >
        <div className={styles.imageWrapper}>
          <Image 
            src={dish.image} 
            alt={dish.title} 
            fill 
            className={styles.image}
            style={{ objectFit: 'cover' }}
          />
        </div>
        
        <div className={styles.content}>
          <h3 className={styles.title}>{dish.title}</h3>
          <p className={styles.description}>{dish.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function SignatureDishes() {
  return (
    <section id="menu" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>The Collection</span>
          <h2 className={styles.heading}>Signature Dishes</h2>
        </div>

        <div className={styles.grid}>
          {dishes.map((dish, idx) => (
            <DishCard key={dish.id} dish={dish} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
