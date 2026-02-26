"use client";

import { useEffect, useRef } from "react";

export default function VideoSection() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio >= 0.6) {
            iframe.contentWindow?.postMessage(
              '{"event":"command","func":"playVideo","args":""}',
              "*"
            );
          } else if (entry.intersectionRatio <= 0.4) {
            iframe.contentWindow?.postMessage(
              '{"event":"command","func":"pauseVideo","args":""}',
              "*"
            );
          }
        });
      },
      { threshold: [0.4, 0.6] }
    );

    observer.observe(iframe);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="video-walkthrough section-padding">
      <div style={{ maxWidth: "1200px", margin: "0 auto", paddingLeft: "40px", paddingRight: "40px" }}>
        <div className="section-header text-center" style={{ marginBottom: "50px", textAlign: "center" }}>
          <span className="section-subtitle">Experience</span>
          <h2 className="section-title">Video Walkthrough</h2>
        </div>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div className="responsive-video">
            <iframe
              ref={iframeRef}
              src="https://www.youtube.com/embed/OSuhzfCm-ac?enablejsapi=1&mute=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}
