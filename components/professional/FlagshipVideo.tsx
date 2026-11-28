"use client";
import { useCallback, useEffect, useRef } from "react";
import styles from "./FlagshipShowcase.module.css";

/**
 * A recorded product demo. Nothing downloads until it scrolls into view
 * (preload="none"); then it plays muted on a loop and pauses when it leaves.
 * Under reduced motion it never starts on its own: the poster shows and the
 * controls play it on request. `muted` is set in the ref callback because
 * React does not reliably write the attribute, and autoplay needs it.
 */
export default function FlagshipVideo({
  src,
  poster,
  label,
  reduceMotion,
}: {
  src: string;
  poster: string;
  label: string;
  reduceMotion: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const setVideo = useCallback((el: HTMLVideoElement | null) => {
    videoRef.current = el;
    if (el) {
      el.muted = true;
      el.defaultMuted = true;
    }
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || reduceMotion || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // A browser that refuses autoplay leaves the poster and the controls, which is fine.
          el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, [reduceMotion]);

  return (
    <video
      ref={setVideo}
      className={styles.video}
      src={src}
      poster={poster}
      aria-label={label}
      width={1920}
      height={1080}
      muted
      loop
      playsInline
      controls
      preload="none"
    />
  );
}
