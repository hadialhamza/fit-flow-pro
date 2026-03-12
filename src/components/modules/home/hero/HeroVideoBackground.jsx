"use client";

import { useState, useRef, useEffect } from "react";

const videos = [
  "https://res.cloudinary.com/djmfhatti/video/upload/v1772746691/hero-video-1_tleeki.mp4",
  "https://res.cloudinary.com/djmfhatti/video/upload/v1772746690/hero-video-2_z8un75.mp4",
];

export default function HeroVideoBackground({ mediaUrl, mediaType }) {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const videoRef = useRef(null);

  const handleVideoEnded = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % videos.length);
  };

  useEffect(() => {
    if (videoRef.current) {
      // Ensure it plays automatically when switching sources
      videoRef.current.play().catch((error) => {
        console.error("Auto-play was prevented:", error);
      });
    }
  }, [currentVideoIndex]);

  return (
    <div className="absolute inset-0 w-full h-full -z-20 overflow-hidden">
      {mediaUrl ? (
        mediaType === "video" ? (
          <video
            src={mediaUrl}
            className="w-full h-full object-cover"
            muted
            playsInline
            autoPlay
            loop
          />
        ) : (
          <img 
            src={mediaUrl} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
        )
      ) : (
        <video
          ref={videoRef}
          src={videos[currentVideoIndex]}
          poster={videos[currentVideoIndex].replace('.mp4', '.jpg')}
          className="w-full h-full object-cover"
          muted
          playsInline
          autoPlay
          onEnded={handleVideoEnded}
        />
      )}
      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-black/50 z-0" />
    </div>
  );
}
