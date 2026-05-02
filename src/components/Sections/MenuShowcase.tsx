"use client";

import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import styles from './MenuShowcase.module.css';

const categories = ['Tasting Menu', 'A La Carte', 'Wine Pairing'];

const menuData = {
  'Tasting Menu': [
    { name: 'Amuse-Bouche', description: 'Oyster pearl, compressed cucumber, yuzu foam', price: '' },
    { name: 'Foie Gras Parfait', description: 'Caramelized fig, brioche crisp, port wine reduction', price: '' },
    { name: 'Wagyu A5 Striploin', description: 'Smoked bone marrow, black truffle jus, charred leek', price: '' },
    { name: 'Citrus Sphere', description: 'Meyer lemon mousse, basil gel, white chocolate shell', price: '' }
  ],
  'A La Carte': [
    { name: 'Caviar Service', description: 'Imperial Beluga, traditional accoutrements', price: '$250' },
    { name: 'Lobster Ravioli', description: 'Maine lobster, saffron bisque, tarragon oil', price: '$85' },
    { name: 'Duck Apicius', description: 'Spiced honey glaze, turnip puree, sour cherry', price: '$110' },
  ],
  'Wine Pairing': [
    { name: 'Prestige Pairing', description: 'Rare vintages curated by our Head Sommelier', price: '$350' },
    { name: 'Discovery Pairing', description: 'Exploring emerging terroirs and organic practices', price: '$180' }
  ]
};

export default function MenuShowcase() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section id="menu-showcase" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>The Menu</h2>
          <LayoutGroup id="menu-categories">
            <div className={styles.categories}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`${styles.categoryBtn} hover-target ${activeCategory === cat ? styles.active : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div 
                      layoutId="underline" 
                      className={styles.underline}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <div className={styles.menuContent}>
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className={styles.itemList}
            >
              {menuData[activeCategory as keyof typeof menuData].map((item, index) => (
                <div key={index} className={`${styles.menuItem} hover-target`}>
                  <div className={styles.itemInfo}>
                    <h4 className={styles.itemName}>{item.name}</h4>
                    <p className={styles.itemDesc}>{item.description}</p>
                  </div>
                  <div className={styles.itemPrice}>
                    {item.price}
                  </div>
                  
                  {/* Decorative underline appearing on hover */}
                  <div className={styles.itemHoverLine} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
