import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ArrowDown, Star, Clock } from 'lucide-react';
import { Button } from './Button';
import { STUDIO_INFO } from '../data/studioData';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUrl';

interface HeroProps {
  onOpenConsultation: () => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onExploreWork }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.0]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.85, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 0.65]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-36 sm:pt-44 lg:pt-48 pb-16 px-6 lg:px-12 overflow-hidden bg-[#111111]"
    >
      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={{
            scale: isMobile ? 1 : imageScale,
            y: isMobile ? '0%' : imageY,
          }}
          className="w-full h-full relative"
        >
          <img
            src={getOptimizedImageUrl("https://images.unsplash.com/photo-1545324418-cc1a3fa10c00", 1920, 85)}
            srcSet={getImageSrcSet("https://images.unsplash.com/photo-1545324418-cc1a3fa10c00")}
            sizes="100vw"
            alt="Modern residential towers in 14th Avenue, Gaur City 2, Noida Extension"
            className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.05]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <motion.div
            style={{ opacity: isMobile ? 0.52 : overlayOpacity }}
            className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/60 to-[#111111]/40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/75 via-[#111111]/35 to-[#111111]/45" />
        </motion.div>
        <div className="absolute inset-0 bg-grain pointer-events-none opacity-40" />
      </div>

      {/* Editorial Hero Content */}
      <motion.div
        style={{
          y: isMobile ? '0%' : contentY,
          opacity: isMobile ? 1 : contentOpacity
        }}
        className="relative z-10 max-w-7xl mx-auto w-full my-auto py-12 md:py-20"
      >
        <div className="max-w-5xl space-y-7">
          {/* Quick Verified Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF8ED]/10 border border-[#FAF8ED]/20 backdrop-blur-md text-[11px] font-mono uppercase tracking-[0.2em] text-[#F2EED8]">
              <span className="text-[#E09290] font-bold">{STUDIO_INFO.hindiName}</span>
              <span className="text-[#F2EED8]/40">·</span>
              <span>{STUDIO_INFO.category}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E09290]/20 border border-[#E09290]/40 backdrop-blur-md text-[11px] font-mono text-[#F2EED8]">
              <Star className="w-3.5 h-3.5 fill-[#E09290] text-[#E09290]" />
              <span>{STUDIO_INFO.rating.score} / 5 ({STUDIO_INFO.rating.count} Google Reviews)</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF8ED]/10 border border-[#FAF8ED]/20 backdrop-blur-md text-[11px] font-mono text-[#F2EED8]">
              <Clock className="w-3.5 h-3.5 text-[#E09290]" />
              <span>{STUDIO_INFO.shortHours}</span>
            </span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-2">
            <div className="overflow-hidden pb-1">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] leading-[1.05] tracking-tight font-normal text-[#F2EED8]"
              >
                Homes &amp; offices{' '}
                <span className="italic font-normal font-serif text-[#E09290]">
                  matched
                </span>
              </motion.h1>
            </div>
            <div className="overflow-hidden pb-2">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] leading-[1.05] tracking-tight font-normal text-[#F2EED8]"
              >
                to your exact budget.
              </motion.h1>
            </div>
          </div>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
            className="text-base sm:text-xl md:text-2xl text-[#F2EED8]/90 font-light max-w-2xl leading-relaxed font-sans"
          >
            Residential &amp; 1 BHK flat rentals, budget-based property search, and commercial office space assistance in <strong className="font-medium text-[#FAF8ED]">14th Avenue, Gaur City 2 &amp; Noida Extension</strong>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: 'easeOut' }}
            className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={onExploreWork}
              data-cursor="EXPLORE"
              className="group"
              icon={<ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />}
            >
              EXPLORE PROPERTIES
            </Button>

            <Button
              variant="glass"
              size="lg"
              onClick={onOpenConsultation}
              data-cursor="BOOK"
              className="group"
              icon={<ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
            >
              SCHEDULE PROPERTY VISIT
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
