"use client";

import { useState } from "react";

/** Shows a still image and loads YouTube's player only when pressed. */
export function Video({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="video">
      <div className="video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
          >
            {/* YouTube already serves this still at the right size. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" />
            <svg viewBox="0 0 80 80" aria-hidden="true">
              <circle cx="40" cy="40" r="40" />
              <path d="M32 24l26 16-26 16z" />
            </svg>
          </button>
        )}
      </div>
      <a
        className="text-link"
        href={`https://www.youtube.com/watch?v=${id}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch on YouTube
      </a>
    </section>
  );
}
