import React from "react";

export default function HeroSection({
  videoSrc = "/video.mp4",
  posterSrc = "/images/port-hero-poster.jpg",
  titleStart = "Freight Is Our",
  titleHighlight = "Business",
  subtitle = "Your Trusted International Freight Forwarder & Logistics Partner Delivering Reliable, Fast, and Efficient Supply Chain Solutions Worldwide.",
}) {
  return (
    <section className="relative w-full h-[700px] overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay gradient — darker toward the bottom for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8, 36, 60, 0) 0%, rgba(8, 36, 60, 1) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center px-6 text-center">
        <div className="flex-1 flex items-center justify-center">
          <h1 className="text-7xl font-extrabold text-white tracking-tight btn-text">
            {titleStart}{" "}
            <span
              className="inline-block bg-[#DF0303] px-3 py-1 rounded-md"
              style={{ textShadow: "0 2px 8px rgba(0, 0, 0, 0.45)" }}
            >
              {titleHighlight}
            </span>
          </h1>
        </div>

        <p className="max-w-4xl text-white leading-relaxed btn-text font-medium text-2xl pb-2">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
