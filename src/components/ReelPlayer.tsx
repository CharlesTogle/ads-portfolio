"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReelVariant } from "@/data/showcase";

interface ReelPlayerProps {
  brandName: string;
  variants: ReelVariant[];
  defaultVariantId?: string;
  controlledVariantId?: string;
  externalVariantEvent?: string;
  onVariantChange?: (variant: ReelVariant) => void;
  priority?: boolean;
  className?: string;
}

export function ReelPlayer({
  brandName,
  variants,
  defaultVariantId,
  controlledVariantId,
  externalVariantEvent,
  onVariantChange,
  priority = false,
  className = "",
}: ReelPlayerProps) {
  const playerId = useId();
  const initialId = defaultVariantId ?? variants[0]?.id ?? "";
  const [internalVariantId, setInternalVariantId] = useState(initialId);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const isMutedRef = useRef(true);

  const activeVariantId = controlledVariantId ?? internalVariantId;
  const activeVariant =
    variants.find((variant) => variant.id === activeVariantId) ?? variants[0];

  const initialVariantRef = useRef<ReelVariant | undefined>(activeVariant);
  const loadedSrcRef = useRef<string>(activeVariant?.src ?? "");

  useEffect(() => {
    isMutedRef.current = isMuted;
    const video = videoRef.current;
    if (video) {
      video.muted = isMuted;
    }
  }, [isMuted]);

  // Sync video element when variant changes via controlled prop or external event
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeVariant) return;
    if (loadedSrcRef.current === activeVariant.src) return;

    loadedSrcRef.current = activeVariant.src;
    video.src = activeVariant.src;
    video.poster = activeVariant.poster;
    video.currentTime = 0;
    video.muted = isMutedRef.current;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || userPausedRef.current) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [activeVariant]);

  // Single active audio across all ReelPlayer instances
  useEffect(() => {
    function handleOtherUnmute(event: Event) {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail !== playerId) {
        setIsMuted(true);
        isMutedRef.current = true;
        if (videoRef.current) {
          videoRef.current.muted = true;
        }
      }
    }

    window.addEventListener("ads:video-unmute", handleOtherUnmute);
    return () => {
      window.removeEventListener("ads:video-unmute", handleOtherUnmute);
    };
  }, [playerId]);

  // Optional external event hook for syncing hero player from another section
  useEffect(() => {
    if (!externalVariantEvent) return;

    function handleExternalVariant(event: Event) {
      const customEvent = event as CustomEvent<string>;
      const matched = variants.find((item) => item.id === customEvent.detail);
      if (!matched) return;

      userPausedRef.current = false;
      if (controlledVariantId === undefined) {
        setInternalVariantId(matched.id);
      }
      onVariantChange?.(matched);

      const video = videoRef.current;
      if (video) {
        if (loadedSrcRef.current !== matched.src) {
          loadedSrcRef.current = matched.src;
          video.src = matched.src;
          video.poster = matched.poster;
        }
        video.currentTime = 0;
        video.muted = isMutedRef.current;
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        if (!prefersReducedMotion) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        }
      }
    }

    window.addEventListener(externalVariantEvent, handleExternalVariant);
    return () => {
      window.removeEventListener(externalVariantEvent, handleExternalVariant);
    };
  }, [controlledVariantId, externalVariantEvent, onVariantChange, variants]);

  // Pause off-screen reels and resume when scrolled back into view
  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      setIsPlaying(false);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !videoRef.current) return;

        if (!entry.isIntersecting) {
          videoRef.current.pause();
          setIsPlaying(false);
        } else if (!userPausedRef.current && !prefersReducedMotion) {
          const playPromise = videoRef.current.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  function handleSelectVariant(variant: ReelVariant) {
    if (controlledVariantId === undefined) {
      setInternalVariantId(variant.id);
    }
    onVariantChange?.(variant);

    const video = videoRef.current;
    if (!video) return;

    userPausedRef.current = false;
    if (loadedSrcRef.current !== variant.src) {
      loadedSrcRef.current = variant.src;
      video.src = variant.src;
      video.poster = variant.poster;
    }
    video.currentTime = 0;
    video.muted = isMuted;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(true);
    }
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    } else {
      userPausedRef.current = true;
      video.pause();
      setIsPlaying(false);
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    isMutedRef.current = nextMuted;

    if (!nextMuted) {
      window.dispatchEvent(
        new CustomEvent("ads:video-unmute", { detail: playerId })
      );
    }

    if (video) {
      video.muted = nextMuted;
      if (!nextMuted && video.paused) {
        userPausedRef.current = false;
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  }

  if (!activeVariant) return null;

  const isMultiVariant = variants.length > 2;

  return (
    <div
      ref={containerRef}
      className={`mx-auto flex w-full flex-col items-center ${className}`}
    >
      {/* 9:16 Hardware Bezel - Unobstructed Frame */}
      <div className="w-full max-w-[330px] rounded-[38px] bg-[#0A0A0A] p-[8px] shadow-[0_24px_60px_rgba(0,0,0,0.14)] ring-1 ring-black/[0.08]">
        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[30px] bg-black">
          <video
            ref={videoRef}
            src={initialVariantRef.current?.src ?? activeVariant.src}
            poster={initialVariantRef.current?.poster ?? activeVariant.poster}
            playsInline
            muted={isMuted}
            loop
            autoPlay
            preload={priority ? "auto" : "metadata"}
            onClick={togglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            aria-label={`${brandName} ${activeVariant.label} vertical commercial`}
            className="h-full w-full cursor-pointer object-cover"
          />

          {/* Top-right floating dark Liquid Glass playback controls */}
          <div className="pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={
                isPlaying
                  ? `Pause ${brandName} video`
                  : `Play ${brandName} video`
              }
              className="glass-dark hig-motion pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-black/80 active:scale-[0.98] focus-visible:outline-white"
            >
              {isPlaying ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.8-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={
                isMuted
                  ? `Unmute ${brandName} audio`
                  : `Mute ${brandName} audio`
              }
              className="glass-dark hig-motion pointer-events-auto inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium text-white hover:bg-black/80 active:scale-[0.98] focus-visible:outline-white"
            >
              {isMuted ? (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <path d="M22 9l-6 6" />
                    <path d="M16 9l6 6" />
                  </svg>
                  <span>Unmute</span>
                </>
              ) : (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                  <span>Mute</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Apple iOS Segmented Control below the video bezel */}
      {variants.length > 1 && (
        <div
          role="group"
          aria-label={`${brandName} cut variations`}
          className={`mt-3.5 w-full bg-[#EBEBF0] p-1 ${
            isMultiVariant
              ? "grid max-w-[384px] grid-cols-2 gap-1 rounded-[18px] sm:flex sm:items-center sm:rounded-full"
              : "grid max-w-[330px] grid-cols-2 gap-1 rounded-full"
          }`}
        >
          {variants.map((variant) => {
            const selected = variant.id === activeVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectVariant(variant)}
                className={`hig-motion flex min-h-[44px] items-center justify-center px-3 text-[13px] font-medium whitespace-nowrap active:scale-[0.98] ${
                  isMultiVariant
                    ? "rounded-[14px] sm:flex-1 sm:rounded-full"
                    : "rounded-full"
                } ${
                  selected
                    ? "bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.1)]"
                    : "text-[#424245] hover:text-[#1D1D1F]"
                }`}
              >
                <span>{variant.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
