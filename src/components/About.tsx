"use client";

import React from "react";

export default function About(): React.ReactElement {
  return (
    <section id="about" className="space-y-6">
      <h3
        className="text-sm uppercase tracking-wider font-medium text-zinc-500 dark:text-zinc-300"
        aria-hidden
      >
        About
      </h3>

      {/* Card modern */}
      <div className="relative max-w-4xl mx-auto">
        {/* Accent bar (kiri) - uses an explicit maroon gradient in light mode,
            softer gradient in dark mode */}
        <span
          className="absolute -left-3 top-8 h-14 w-1.5 rounded-lg shadow-sm"
          style={{
            background: "linear-gradient(to bottom, #8b0000, #b22222, #f3c6c6)", // visible maroon accent for light
          }}
        />

        <article
          className="card bg-white/90 dark:bg-zinc-900/60 rounded-2xl shadow-lg p-8 transition-transform duration-300 hover:scale-[1.01]"
          aria-labelledby="about-heading"
        >
          <p
            id="about-heading"
            className="text-zinc-800 dark:text-zinc-200 leading-relaxed text-justify text-base sm:text-lg"
          >
            Halo! Saya <strong>Nur Taliyah</strong>, seorang mahasiswa Teknik
            Informatika yang tertarik pada pengembangan web dan inovasi digital.
            Saya berfokus pada pembuatan aplikasi berbasis web menggunakan PHP,
            Laravel, dan Bootstrap. Saya senang belajar hal baru di dunia
            teknologi dan terus berusaha mengembangkan keterampilan agar dapat
            menciptakan solusi yang bermanfaat.
          </p>

          {/* small signature / meta */}
          <div className="mt-6 flex items-center gap-3">
            <div
              className="h-9 w-9 rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-sm"
              style={{
                background: "linear-gradient(135deg,#8b0000,#f06e6e)", // maroon → warm pink
              }}
              aria-hidden
            >
              NT
            </div>

            <div className="text-sm">
              <div className="font-medium text-zinc-800 dark:text-zinc-100">
                Nur Taliyah
              </div>
              <div className="text-xs text-zinc-600 dark:text-zinc-400">
                Mahasiswa • Teknik Informatika
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
