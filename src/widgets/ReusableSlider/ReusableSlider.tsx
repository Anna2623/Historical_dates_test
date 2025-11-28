import React, { useEffect, useRef, memo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import gsap from 'gsap';
import styles from './ReusableSlider.module.scss';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export interface SliderItem {
  id: string | number;
  title?: string;
  content?: React.ReactNode;
}

export interface ReusableSliderProps {
  items: SliderItem[];
  className?: string;
  swiperOptions?: Partial<any>;
  animate?: boolean;
  onSlideChange?: (index: number) => void;
}

export const ReusableSlider: React.FC<ReusableSliderProps> = memo(function ReusableSlider({
  items,
  className,
  swiperOptions,
  animate = true,
  onSlideChange,
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!animate || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(`.${styles.slide}`, {
        y: 20,
        opacity: 0,
        stagger: 0.06,
        duration: 0.45,
        ease: 'power2.out',
      });
      tlRef.current = tl;
      tl.play();
    }, containerRef);

    return () => {
      tlRef.current?.kill();
      ctx.revert();
    };
  }, [animate, items]);

  const normalize = (mod: any) => (mod && typeof mod === 'object' && 'default' in mod ? mod.default : mod);

  const navMod = normalize(Navigation);
  const pagMod = normalize(Pagination);
  const autoMod = normalize(Autoplay);

  return (
    <div ref={containerRef} className={`${styles.wrapper} ${className ?? ''}`}>
      <Swiper
        onSwiper={(s) => (swiperRef.current = s)}
        modules={[navMod, pagMod, autoMod]}
        onSlideChange={(s) => onSlideChange?.(s.activeIndex)}
        navigation
        pagination={{ clickable: true }}
        {...(swiperOptions as any)}
        className={styles.swiper}
      >
        {items.map((it) => (
          <SwiperSlide key={it.id} className={styles.slide}>
            <div className={styles.slideInner}>
              {it.title && <h3 className={styles.title}>{it.title}</h3>}
              <div className={styles.content}>{it.content}</div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
});

export default ReusableSlider;
