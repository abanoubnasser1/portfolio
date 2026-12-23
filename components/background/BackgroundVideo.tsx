"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

// The site-wide backdrop: light falling from above onto a dark floor.
// Scrolling drifts slowly toward the light: the zoom is spread over the whole
// page (not one screen), eased by a spring, and grows from the top edge where
// the rays start.
export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 40, damping: 24, restDelta: 0.0005 });
  const scale = useTransform(progress, [0, 1], [1, 1.18]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    // Autoplay can be blocked (e.g. low power mode): the poster stays, and we
    // retry once the video is ready.
    const play = () => void video.play().catch(() => {});
    play();
    video.addEventListener("canplaythrough", play, { once: true });
    return () => video.removeEventListener("canplaythrough", play);
  }, [reduceMotion]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden [contain:paint]">
      <motion.video
        ref={videoRef}
        style={{ scale: reduceMotion ? 1 : scale }}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/mbg-poster.jpg"
        controls={false}
        disablePictureInPicture
        className="h-full w-full origin-top object-cover opacity-80 will-change-transform"
        {...{ "webkit-playsinline": "true" }}
      >
        {/* Portrait screens only see the middle, so they get a cropped, smaller file. */}
        <source src="/video/mbg-mobile.mp4" type="video/mp4" media="(max-aspect-ratio: 3/4)" />
        <source src="/video/mbg.mp4" type="video/mp4" />
      </motion.video>

      <div className="absolute inset-0 bg-black/60" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-overlay">
        <svg className="h-full w-full">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </div>
    </div>
  );
}
