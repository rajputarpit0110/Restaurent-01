"use client";

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Gallery.module.css';

const images = [
  { src: '/assets/gallery_1.png', alt: 'Kitchen Action', title: 'The Kitchen' },
  { src: '/assets/hero-bg.png', alt: 'Dining Room', title: 'The Dining Room' },
  { src: '/assets/gallery_2.png', alt: 'Wine Cellar', title: 'The Cellar' },
];

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (containerRef.current && scrollWrapperRef.current) {
      // Calculate how far to scroll left
      const scrollWidth = scrollWrapperRef.current.scrollWidth;
      const amountToScroll = scrollWidth - window.innerWidth;
      
      const tween = gsap.to(scrollWrapperRef.current, {
        x: -amountToScroll,
        ease: "none"
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: `+=${amountToScroll}`,
        pin: true,
        animation: tween,
        scrub: 1,
      });
    }
    
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section id="gallery" className={styles.section} ref={containerRef}>
      <div className={styles.header}>
        <span className={styles.label}>Visual Journey</span>
        <h2 className={styles.heading}>The LUMINA Experience</h2>
      </div>

      <div className={styles.scrollContainer}>
        <div className={styles.scrollWrapper} ref={scrollWrapperRef}>
          {images.map((img, index) => (
            <div key={index} className={`${styles.imagePanel} hover-target`}>
              <div className={styles.imageInner}>
                <Image 
                  src={img.src} 
                  alt={img.alt} 
                  fill 
                  className={styles.image}
                  style={{ objectFit: 'cover' }}
                />
                <div className={styles.overlay}>
                  <h3 className={styles.imageTitle}>{img.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
