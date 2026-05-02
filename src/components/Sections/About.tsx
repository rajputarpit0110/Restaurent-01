"use client";

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.css';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (textRef.current && sectionRef.current) {
      const lines = textRef.current.querySelectorAll('.line');
      
      gsap.fromTo(lines, 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.1, 
          duration: 1.5, 
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" ref={sectionRef} className={styles.aboutSection}>
      <div className={styles.container}>
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.glassFrame}>
            <motion.div style={{ y }} className={styles.imageInner}>
              <Image 
                src="/assets/story_image.png"
                alt="Chef plating a signature dish"
                fill
                className={styles.storyImage}
              />
            </motion.div>
          </div>
        </motion.div>

        <div ref={textRef} className={styles.content}>
          <span className={`${styles.label} line`}>Our Story</span>
          <h2 className={`${styles.heading} line`}>
            A pursuit of culinary perfection
          </h2>
          <p className={`${styles.paragraph} line`}>
            Founded on the belief that fine dining is an art form, LUMINA redefines 
            gastronomy through innovation and timeless elegance. Every dish is a 
            masterpiece crafted from the world's most exclusive ingredients.
          </p>
          <p className={`${styles.paragraph} line`}>
            Our Michelin-starred chefs orchestrate flavors that evoke memories and 
            ignite the senses, delivering an unforgettable sensory experience.
          </p>
          
          <div className={`${styles.signature} line`}>
            <span className={styles.chefName}>Alexandre Laurent</span>
            <span className={styles.title}>Executive Chef</span>
          </div>
        </div>
      </div>
    </section>
  );
}
