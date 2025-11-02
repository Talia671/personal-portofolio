"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt?: string;
  link?: string;
};

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "CRUD Sederhana dengan Laravel - Tugas Kuliah",
    description:
      "Ini adalah sebuah project CRUD sederhana yang dibuat menggunakan framework Laravel sebagai bagian dari tugas kuliah saya. Project ini mencakup fitur dasar untuk membuat, membaca, memperbarui, dan menghapus data. Tujuan dari project ini adalah untuk memahami konsep dasar pengembangan aplikasi web menggunakan Laravel serta praktik terbaik dalam pengelolaan data.",
    tags: ["Laravel"],
    image: "/crud-laravel-talia.jpg",
    alt: "Tampilan antarmuka CRUD Laravel sederhana",
    link: "https://github.com/Talia671/crud-laravel-11.git",
  },
  {
    id: 2,
    title: "Shoe Brand Landing Page - Project Pribadi",
    description:
      "Sebuah landing page yang dirancang untuk sebuah merek sepatu fiktif. Project ini bertujuan untuk menampilkan produk-produk sepatu dengan desain yang menarik dan responsif. Landing page ini mencakup berbagai elemen seperti galeri produk, deskripsi singkat, dan tombol ajakan bertindak untuk meningkatkan konversi pengunjung menjadi pelanggan.",
    tags: ["PHP", "HTML", "CSS", "JavaScript"],
    image: "/shoe-brand-talia.png",
    alt: "Landing page merek sepatu modern",
    link: "https://github.com/Talia671/Proyek-UAS-PemWeb.git",
  },
];

export default function ProjectsCarousel(): React.ReactElement {
  const [index, setIndex] = useState(0);
  const len = PROJECTS.length;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const currentTranslate = useRef(0);
  const rafId = useRef<number | null>(null);
  const indexRef = useRef(index);

  // client-only flag: detect dark/light on client (avoid using document on server)
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    // run only on client — safe to access document here
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      setIsDark(root.classList.contains("dark"));

      // Optional: observe class changes if you toggle theme dynamically
      // so dots update automatically when user toggles theme
      try {
        const obs = new MutationObserver(() => {
          setIsDark(root.classList.contains("dark"));
        });
        obs.observe(root, { attributes: true, attributeFilter: ["class"] });
        return () => obs.disconnect();
      } catch {
        // if MutationObserver not available, ignore
      }
    }
    // else: server render: keep isDark null (we'll fallback to css colors)
  }, []);

  const getBaseTranslate = (i = indexRef.current) => -i * 100;

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + len) % len);
  }, [len]);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % len);
  }, [len]);

  const updateTransform = (valuePercent: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.style.transform = `translateX(${valuePercent}%)`;
  };

  useEffect(() => {
    const el = containerRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    el.style.touchAction = "pan-y";
    el.style.boxSizing = "border-box";

    const setDraggingStyle = (dragging: boolean) => {
      if (!el) return;
      el.style.userSelect = dragging ? "none" : "";
      el.style.cursor = dragging ? "grabbing" : "";
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button && e.button !== 0) return;
      (e.target as Element).setPointerCapture?.(e.pointerId);
      isDragging.current = true;
      startX.current = e.clientX;
      currentTranslate.current = 0;
      track.classList.remove("transition-transform");
      setDraggingStyle(true);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const delta = e.clientX - startX.current;
      const width = el.clientWidth || 1;
      const deltaPercent = (delta / width) * 100;
      currentTranslate.current = deltaPercent;

      if (rafId.current != null) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        const base = getBaseTranslate();
        updateTransform(base + currentTranslate.current);
      });
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging.current) return;
      isDragging.current = false;
      track.classList.add("transition-transform");
      setDraggingStyle(false);

      const threshold = 15;
      if (currentTranslate.current > threshold) {
        setIndex((i) => (i - 1 + len) % len);
      } else if (currentTranslate.current < -threshold) {
        setIndex((i) => (i + 1) % len);
      } else {
        updateTransform(getBaseTranslate());
      }
      currentTranslate.current = 0;

      try {
        (e.target as Element).releasePointerCapture?.(e.pointerId);
      } catch {
        /* ignore */
      }
    };

    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      el.style.touchAction = "";
      el.style.userSelect = "";
      el.style.cursor = "";
    };
  }, [len]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.classList.add("transition-transform");
    updateTransform(getBaseTranslate());
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]); // include prev/next to satisfy linter

  return (
    <section
      id="projects"
      className="space-y-6"
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects carousel"
    >
      <h3 className="text-sm uppercase tracking-wide font-medium text-zinc-500 dark:text-zinc-300">
        Projects
      </h3>

      <div className="relative">
        <div
          ref={containerRef}
          className="overflow-hidden px-6 md:px-10"
          style={{ boxSizing: "border-box" }}
        >
          <div
            ref={trackRef}
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(${getBaseTranslate()}%)`,
              willChange: "transform",
            }}
          >
            {PROJECTS.map((p, i) => (
              <article
                key={p.id}
                className="min-w-full w-full shrink-0 flex justify-center p-6 md:p-10 box-border"
                aria-hidden={i !== index}
                tabIndex={i === index ? 0 : -1}
              >
                <div className="w-full max-w-4xl">
                  <div
                    className={
                      "relative rounded-2xl overflow-hidden border dark:border-zinc-800 " +
                      "card hover-lift transition-shadow duration-300"
                    }
                  >
                    <div
                      className="relative w-full bg-[rgba(0,0,0,0.02)]"
                      style={{ paddingTop: "56.25%" }}
                    >
                      {p.link ? (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${p.title} - buka di tab baru`}
                          className="absolute inset-0 block"
                        >
                          <Image
                            src={p.image}
                            alt={p.alt ?? p.title}
                            fill
                            sizes="(max-width: 768px) 600px, 1200px"
                            className="object-cover img-cover"
                          />
                        </a>
                      ) : (
                        <Image
                          src={p.image}
                          alt={p.alt ?? p.title}
                          fill
                          sizes="(max-width: 768px) 600px, 1200px"
                          className="object-cover img-cover"
                        />
                      )}
                    </div>
                  </div>

                  <div className="mt-6 text-center px-4 md:px-12">
                    {p.link ? (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block"
                        aria-label={`${p.title} - buka di tab baru`}
                      >
                        <h4 className="text-lg md:text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2 hover:underline">
                          {p.title}
                        </h4>
                      </a>
                    ) : (
                      <h4 className="text-lg md:text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                        {p.title}
                      </h4>
                    )}

                    <p className="max-w-3xl mx-auto text-sm md:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {p.description}
                    </p>

                    <div className="mt-4 flex justify-center flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="inline-block px-2 py-1 text-xs rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous project"
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 rounded-full p-2 md:p-3 bg-white/95 dark:bg-zinc-900/85 shadow-md hover:scale-105 transition-transform focus:outline-none focus-visible:ring-2"
          style={{
            boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 md:h-5 md:w-5 text-zinc-700 dark:text-zinc-100"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M12.293 16.293a1 1 0 010-1.414L8.414 11l3.879-3.879a1 1 0 10-1.414-1.414l-5 5a1 1 0 000 1.414l5 5a1 1 0 001.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 rounded-full p-2 md:p-3 bg-white/95 dark:bg-zinc-900/85 shadow-md hover:scale-105 transition-transform focus:outline-none focus-visible:ring-2"
          style={{
            boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 md:h-5 md:w-5 text-zinc-700 dark:text-zinc-100 rotate-180"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M12.293 16.293a1 1 0 010-1.414L8.414 11l3.879-3.879a1 1 0 10-1.414-1.414l-5 5a1 1 0 000 1.414l5 5a1 1 0 001.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-6">
          {PROJECTS.map((_, i) => {
            const active = i === index;

            // Choose background via state (client-only) OR fallback to CSS-friendly classes.
            const bg = (() => {
              if (isDark === null) {
                // server render / initial hydrate: rely on CSS classes (Tailwind)
                return undefined;
              }
              return active
                ? isDark
                  ? "#e5e7eb"
                  : "#8b0000"
                : isDark
                ? "#4b5563"
                : "#d1d5db";
            })();

            const classNames =
              "w-3 h-3 md:w-3.5 md:h-3.5 rounded-full transition-colors focus:outline-none " +
              (active
                ? "bg-zinc-800 dark:bg-zinc-100"
                : "bg-zinc-300 dark:bg-zinc-700");

            return (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to project ${i + 1}`}
                aria-current={active ? "true" : undefined}
                className={classNames}
                style={bg ? { backgroundColor: bg } : undefined}
              />
            );
          })}
        </div>

        <div className="sr-only" aria-live="polite">
          {PROJECTS[index].title}
        </div>
      </div>
    </section>
  );
}
