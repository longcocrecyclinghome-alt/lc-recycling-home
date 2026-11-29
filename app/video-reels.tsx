'use client';

import { useRef, useState } from 'react';

type Reel = {
  caption: string;
  duration: string;
  poster: string;
  src: string;
  title: string;
};

type VideoReelsProps = {
  reels: Reel[];
};

export function VideoReels({ reels }: VideoReelsProps) {
  const [playing, setPlaying] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const play = (src: string) => {
    Object.entries(videoRefs.current).forEach(([key, video]) => {
      if (key !== src && video && !video.paused) video.pause();
    });
    const video = videoRefs.current[src];
    if (!video) return;
    setPlaying(src);
    void video.play();
  };

  return (
    <div className="reels">
      {reels.map((reel) => {
        const isActive = playing === reel.src;
        return (
          <figure className={`reel${isActive ? ' is-playing' : ''}`} key={reel.src}>
            <div className="reel-frame">
              {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
              <video
                ref={(node) => { videoRefs.current[reel.src] = node; }}
                src={reel.src}
                poster={reel.poster}
                preload="none"
                playsInline
                controls={isActive}
                onPlay={() => setPlaying(reel.src)}
                onEnded={() => setPlaying((current) => (current === reel.src ? null : current))}
                aria-label={reel.title}
              />
              {!isActive && (
                <button type="button" className="reel-play" onClick={() => play(reel.src)} aria-label={`Phát video: ${reel.title}`}>
                  <span className="reel-play-icon" aria-hidden="true" />
                  <span className="reel-duration">{reel.duration}</span>
                </button>
              )}
            </div>
            <figcaption>
              <strong>{reel.title}</strong>
              <span>{reel.caption}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
