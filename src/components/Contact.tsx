"use client";

import React from "react";
import Link from "next/link";
import { BiEnvelope, BiMap } from "react-icons/bi";
import { FaInstagram, FaGithub } from "react-icons/fa";

export default function Contact(): React.ReactElement {
  const EMAIL = "mailto:nurtaliyah164@gmail.com";
  const INSTAGRAM = "https://www.instagram.com/nthl.yh";
  const GITHUB = "https://github.com/talia671";

  return (
    <section
      id="contact"
      className="py-20 border-t border-zinc-200 dark:border-zinc-800"
      aria-labelledby="contact-title"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* label */}
        <h3
          id="contact-title"
          className="text-sm uppercase tracking-wider font-medium text-zinc-500 dark:text-zinc-300 text-center"
        >
          Contact
        </h3>

        {/* card */}
        <div className="mt-8 relative mx-auto max-w-3xl">
          <div
            className={
              "card relative rounded-2xl p-10 overflow-hidden " +
              "backdrop-blur-sm transition-all duration-300 hover:shadow-[0_12px_50px_rgba(15,23,42,0.12)]"
            }
            role="region"
            aria-label="Contact card"
          >
            {/* subtle inner gradient to help readability on maroon background */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 to-white/0 dark:from-black/30 dark:to-black/10 mix-blend-normal" />

            <div className="relative z-10 text-center">
              <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-900 dark:text-zinc-100 leading-snug mb-4">
                Kunjungi saya di platform berikut atau kirim email langsung.
              </h2>

              <p className="text-zinc-700 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                Saya senang mendengar dari Anda! Hubungi saya melalui media
                sosial atau email, dan mari berdiskusi tentang ide atau
                kolaborasi menarik.
              </p>

              {/* contact info */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <BiEnvelope
                    className="w-5 h-5 text-zinc-600 dark:text-zinc-400"
                    aria-hidden
                  />
                  <a
                    href={EMAIL}
                    className={
                      "inline-flex items-center gap-2 font-medium transition-colors " +
                      "hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
                      "focus-visible:ring-indigo-300 dark:focus-visible:ring-indigo-600 " +
                      "accent-maroon"
                    }
                    aria-label="Kirim email ke nurtaliyah164"
                  >
                    nurtaliyah164@gmail.com
                  </a>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <BiMap className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                  <p className="text-zinc-800 dark:text-zinc-200">
                    Bontang, Kalimantan Timur
                  </p>
                </div>
              </div>

              {/* social icons */}
              <div className="mt-8 flex justify-center gap-6">
                <Link
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Nur Taliyah (buka di tab baru)"
                >
                  <span
                    className={
                      "group inline-flex items-center justify-center p-3 rounded-full bg-zinc-100 dark:bg-zinc-800 shadow-sm transition-all " +
                      "hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-300"
                    }
                    title="Instagram"
                  >
                    <FaInstagram className="w-5 h-5 text-zinc-600 dark:text-zinc-300 group-hover:text-accent dark:group-hover:text-accent" />
                  </span>
                </Link>

                <Link
                  href={GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Nur Taliyah (buka di tab baru)"
                >
                  <span
                    className={
                      "group inline-flex items-center justify-center p-3 rounded-full bg-zinc-100 dark:bg-zinc-800 shadow-sm transition-all " +
                      "hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-300"
                    }
                    title="GitHub"
                  >
                    <FaGithub className="w-5 h-5 text-zinc-600 dark:text-zinc-300" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
