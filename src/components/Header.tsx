"use client";

import React from "react";
import Image from "next/image";

export default function Header(): React.ReactElement {
  return (
    <header className="flex flex-col items-center text-center py-12 px-4">
      <div className="hero-card-wrapper w-full max-w-md">
        {/* Card */}
        <div
          className="card relative w-full rounded-2xl hover-lift"
          style={{
            // neutral glass for light, overriden for dark via styled-jsx below
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.86))",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(15,23,42,0.04)",
          }}
        >
          {/* subtle vignette behind card to lift it from dark background */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 16,
              pointerEvents: "none",
              boxShadow:
                "inset 0 20px 40px rgba(0,0,0,0.06), 0 18px 40px rgba(12,18,25,0.06)",
            }}
          />

          {/* Avatar floating */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-10">
            <div
              className="rounded-full overflow-hidden shadow-xl"
              style={{
                width: 140,
                height: 140,
                borderRadius: "9999px",
                // bright ring in light mode; dark ring + glow in dark mode (overridden)
                border: "6px solid rgba(255,255,255,0.95)",
                boxShadow:
                  "0 10px 30px rgba(12,18,25,0.12), inset 0 1px 0 rgba(255,255,255,0.22)",
              }}
            >
              <Image
                className="img-cover"
                src="/myfoto.jpg"
                alt="Foto Nur Taliyah"
                width={140}
                height={140}
                priority
              />
            </div>
          </div>

          {/* Content */}
          <div className="pt-20 pb-8 px-6 relative z-20">
            <h1
              className="text-3xl font-semibold mb-2 tracking-tight"
              style={{
                color: "var(--header-title, #111827)",
              }}
            >
              Nur Taliyah
            </h1>

            <h2
              className="text-base font-normal mb-4"
              style={{
                color: "var(--header-sub, #6b7280)",
              }}
            >
              Mahasiswa Sekolah Tinggi Teknologi Bontang
            </h2>

            <div className="flex justify-center items-center flex-col gap-3">
              <span
                className="inline-block px-4 py-1.5 rounded-full text-sm font-medium shadow-sm border"
                style={{
                  background: "rgba(15,23,42,0.04)",
                  color: "var(--pill-text, #374151)",
                  borderColor: "rgba(15,23,42,0.03)",
                }}
              >
                Teknik Informatika
              </span>

              {/* Accent underline */}
              <div
                aria-hidden
                className="mt-3 w-28 h-1 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(190,30,30,0.98), rgba(150,25,25,0.85))",
                  boxShadow: "0 4px 10px rgba(150,25,25,0.12)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* dark-mode overrides (now safe because this is a client component) */}
      <style jsx>{`
        /* card darker + translucent in dark mode, stronger vignette */
        :global(html.dark) .card {
          background: linear-gradient(
            180deg,
            rgba(12, 12, 14, 0.76),
            rgba(18, 18, 20, 0.76)
          ) !important;
          border: 1px solid rgba(255, 255, 255, 0.04) !important;
          box-shadow: 0 18px 48px rgba(0, 0, 0, 0.45);
        }

        /* avatar ring + glow in dark mode so face pops */
        :global(html.dark) .hero-card-wrapper .rounded-full {
          border: 6px solid rgba(255, 255, 255, 0.16) !important;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6),
            0 0 30px rgba(180, 50, 50, 0.06) !important; /* subtle maroon glow */
        }

        /* stronger title color for readability on dark */
        :global(html.dark) :global(.card) h1 {
          color: #fff !important;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.6);
        }

        :global(html.dark) :global(.card) h2 {
          color: rgba(255, 255, 255, 0.72) !important;
        }

        /* pill tweak for dark */
        :global(html.dark) :global(.card) .inline-block {
          background: rgba(255, 255, 255, 0.03) !important;
          color: rgba(255, 255, 255, 0.9) !important;
          border-color: rgba(255, 255, 255, 0.03) !important;
        }

        /* make the accent underline slightly brighter in dark mode */
        :global(html.dark) :global(.card) .mt-3 {
          background: linear-gradient(
            90deg,
            rgba(255, 90, 90, 0.96),
            rgba(200, 60, 60, 0.9)
          ) !important;
          box-shadow: 0 6px 18px rgba(200, 60, 60, 0.18) !important;
        }

        /* Respect reduced motion */
        @media (prefers-reduced-motion: reduce) {
          :global(.hover-lift) {
            transition: none !important;
            transform: none !important;
            box-shadow: none !important;
          }
        }
      `}</style>
    </header>
  );
}
