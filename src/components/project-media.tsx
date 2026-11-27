'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import type { Showcase } from '@/data/showcases';

let activePlayback: (() => void) | null = null;

export function ProjectMedia({ media, title, compact = false }: { media: Showcase; title: string; compact?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const playback = useRef<() => void>(undefined);
  const captionId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [preview, setPreview] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [rasterKey, setRasterKey] = useState(0);
  const source = media.video ?? media.animation;

  function pause() {
    video.current?.pause();
    setPlaying(false);
  }

  function play(start?: number) {
    const player = video.current;
    if (!source) return;
    if (activePlayback !== playback.current) activePlayback?.();
    playback.current = pause;
    activePlayback = pause;
    if (!player || !media.video) {
      if (start === 0) setRasterKey((key) => key + 1);
      setPlaying(true);
      return;
    }
    if (!player.getAttribute('src')) player.src = media.video;
    if (start !== undefined) player.currentTime = start;
    void player.play().catch(() => {});
  }

  function stopHover() {
    clearTimeout(timer.current);
    if (compact) pause();
  }

  useEffect(() => {
    const region = screen.current;
    if (!region) return;
    const stop = () => { video.current?.pause(); setPlaying(false); };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    }, { threshold: .15 });
    const pauseOnHide = () => { if (document.hidden) stop(); };
    observer.observe(region);
    document.addEventListener('visibilitychange', pauseOnHide);
    return () => {
      clearTimeout(timer.current);
      observer.disconnect();
      document.removeEventListener('visibilitychange', pauseOnHide);
      if (activePlayback === playback.current) activePlayback = null;
    };
  }, []);

  return <div className="showcase-media">
    <div className="showcase-screen" ref={screen}
      onPointerEnter={(event) => {
        if (!compact || event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
        timer.current = setTimeout(() => play(0), 320);
      }}
      onPointerLeave={stopHover}>
      <Image src={media.poster} alt={`${title} demonstration poster`} fill sizes={compact ? '(max-width: 640px) 92vw, 52vw' : '(max-width: 1250px) 92vw, 1200px'} loading="lazy" />
      {media.video && <video ref={video} className={loaded && !failed && (!compact || playing) ? 'is-visible' : ''} aria-label={`${title} demonstration`} aria-describedby={captionId}
        muted playsInline loop={compact} controls={!compact && loaded && !failed} preload="none"
        onPlaying={() => { setLoaded(true); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => { setFailed(true); setPlaying(false); }}
        onTimeUpdate={(event) => {
          const second = event.currentTarget.currentTime;
          const index = media.chapters.findLastIndex((step) => second >= step.time);
          setChapter(Math.max(0, index));
        }} />}
      {!media.video && media.animation && playing && !failed && <Image key={rasterKey} src={media.animation} alt={`${title} animated demonstration`} fill unoptimized sizes="92vw"
        onError={() => { setFailed(true); setPlaying(false); }} />}
      {compact && playing && <div className="showcase-overlay" aria-hidden="true">{media.chapters[chapter].title}</div>}
    </div>
    <div className="showcase-caption">
      <span className="eyebrow" id={captionId}>{media.caption}</span>
      {compact ? <button type="button" className="text-link showcase-button" aria-label={`Preview ${title}`} onClick={() => {
        stopHover();
        dialog.current?.showModal();
        setPreview(true);
      }}>Preview <span aria-hidden="true">↗</span></button> : source && <div className="showcase-controls">
        <button type="button" className="button light" onClick={() => playing ? pause() : play()}>{playing ? 'Pause demonstration' : 'Play demonstration'}</button>
        <button type="button" className="text-link" onClick={() => play(0)}>Replay</button>
        <a className="text-link" href={source} target="_blank" rel="noreferrer">Open media</a>
      </div>}
    </div>
    {failed && <p className="small" role="status">Video unavailable. The poster and walkthrough are available below.</p>}
    {!compact && <ol className="showcase-chapters" aria-label="Feature walkthrough">
      {media.chapters.map((step, index) => <li key={step.title} data-selected={index === chapter}>
        <button type="button" className="text-link" onClick={() => play(step.time)} disabled={!media.video}>{step.title}</button>
        <p>{step.text}</p>
      </li>)}
    </ol>}
    {compact && <dialog ref={dialog} className="showcase-dialog" aria-label={`${title} preview`} onClose={() => setPreview(false)}>
      <header><h3>{title}</h3><form method="dialog"><button className="button light">Close preview</button></form></header>
      {preview && <ProjectMedia media={media} title={title} />}
    </dialog>}
  </div>;
}
