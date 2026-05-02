"use client";

import { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Image from 'next/image';
import styles from './page.module.css';

const CATEGORIES = ["Starters", "Main Course", "Signature Dishes", "Desserts", "Wines"];

const MENU_ITEMS = [
  { id: 1, category: "Starters", name: "Caviar & Blinis", price: "$120", desc: "Oscietra caviar, cultured butter, chives", image: "/assets/menu_starters.png", chefChoice: true },
  { id: 2, category: "Starters", name: "Truffle Tart", price: "$85", desc: "Black winter truffle, caramelized onion, gruyère", image: "/assets/menu_starters.png", chefChoice: false },
  { id: 3, category: "Main Course", name: "Wagyu A5", price: "$250", desc: "Miyazaki beef, pomme purée, bordelaise", image: "/assets/menu_mains.png", chefChoice: true },
  { id: 4, category: "Main Course", name: "Turbot", price: "$140", desc: "Wild turbot, champagne sauce, sea herbs", image: "/assets/menu_mains.png", chefChoice: false },
  { id: 5, category: "Signature Dishes", name: "Golden Sphere", price: "$180", desc: "Edible gold leaf, foie gras, black truffle", image: "/assets/menu_signatures.png", chefChoice: true },
  { id: 6, category: "Desserts", name: "Vanilla Cloud", price: "$45", desc: "Madagascar vanilla, spun sugar, berry coulis", image: "/assets/menu_desserts.png", chefChoice: true },
  { id: 7, category: "Wines", name: "Château Margaux 2015", price: "$1,200", desc: "Premier Grand Cru Classé, Bordeaux", image: "/assets/menu_wines.png", chefChoice: true },
];

function MenuCard({ item }: { item: any }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div 
      className={styles.cardContainer}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div 
        className={styles.card}
        style={{ rotateX, rotateY, z: 100 }}
      >
        <div className={styles.imageWrapper}>
          <Image src={item.image} alt={item.name} fill className={styles.image} />
          {item.chefChoice && <span className={styles.chefBadge}>Chef's Choice</span>}
        </div>
        <div className={styles.cardContent}>
          <div className={styles.cardHeader}>
            <h3>{item.name}</h3>
            <span className={styles.price}>{item.price}</span>
          </div>
          <p className={styles.desc}>{item.desc}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("Signature Dishes");

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Culinary Art
        </motion.h1>
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          An extraordinary tasting experience meticulously crafted.
        </motion.p>
      </header>

      <section className={styles.menuSection}>
        <div className={styles.stickyNav}>
          {CATEGORIES.map((cat) => (
            <button 
              key={cat}
              className={`${styles.catButton} ${activeCategory === cat ? styles.active : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div 
                  className={styles.activeIndicator} 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ duration: 0.3 }} 
                />
              )}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredItems.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
