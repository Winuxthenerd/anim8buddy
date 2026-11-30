import React, { useState, useRef, useEffect } from "react";
import "./VideoAds.css";
import ad1 from "../assets/ads/ad1.mp4";
import ad2 from "../assets/ads/ad2.mp4";

const ads = [
  { id: 1, src: ad1, company: "Company One", link: "https://companyone.com" },
  { id: 2, src: ad2, company: "Company Two", link: "https://companytwo.com" },
];

function VideoAds() {
  const [current, setCurrent] = useState(0);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [current]);

  const handleEnded = () => {
    setCurrent((prev) => (prev + 1) % ads.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + ads.length) % ads.length);
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % ads.length);
  };

  const currentAd = ads[current];

  return (
    <section className="video-ads">
      <div className="video-ads-inner">
        <div className="video-ads-label">Sponsored</div>

        {currentAd.src ? (
          <div className="video-wrapper">
            <button className="video-arrow video-arrow-left" onClick={prev}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <a
              href={currentAd.link}
              target="_blank"
              rel="noreferrer"
              className="video-link"
            >
              <video
                ref={videoRef}
                className="video-player"
                muted={muted}
                autoPlay
                playsInline
                onEnded={handleEnded}
              >
                <source src={currentAd.src} type="video/mp4" />
              </video>
            </a>

            <button className="video-arrow video-arrow-right" onClick={next}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <button
              className="video-mute-btn"
              onClick={() => setMuted(!muted)}
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>

            <div className="video-dots">
              {ads.map((_, index) => (
                <span
                  key={index}
                  className={`video-dot ${index === current ? "active" : ""}`}
                  onClick={() => setCurrent(index)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="video-placeholder">
            <span className="video-placeholder-icon">▶</span>
            <p className="video-placeholder-text">{currentAd.company}</p>
            <p className="video-placeholder-sub">
              Video ad space — upload your MP4 to go live
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default VideoAds;
