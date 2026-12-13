import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

const WORKSPACE_IMG_SRC = `${import.meta.env.BASE_URL}src/assets/images/about_engineering_illustration_1796572598532.jpg`;

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-zinc-200/80 bg-white py-20 sm:py-24 dark:border-white/10 dark:bg-[#181818]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Illustration */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            className="lg:col-span-5"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 transition-all duration-300 hover:border-[#E50914]/40 hover:shadow-lg dark:border-white/10 dark:bg-[#141414]">
              {!imageError ? (
                <img
                  src={WORKSPACE_IMG_SRC}
                  alt="Illustration of a full-stack and machine learning engineering workspace"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-rose-50 p-8 text-center dark:from-[#141414] dark:to-[#222222]">
                  <svg
                    viewBox="0 0 120 80"
                    className="h-24 w-32 text-[#E50914]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect x="16" y="12" width="88" height="52" rx="6" stroke="currentColor" strokeWidth="2" />
                    <path d="M8 68H112" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="42" cy="36" r="6" stroke="currentColor" strokeWidth="2" />
                    <circle cx="78" cy="28" r="5" stroke="currentColor" strokeWidth="2" />
                    <circle cx="78" cy="46" r="5" stroke="currentColor" strokeWidth="2" />
                    <path d="M48 35L73 29M48 37L73 45" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <p className="mt-3 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Full Stack &amp; AI/ML Engineering
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Exact About Me Copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-wider text-[#E50914]">
              About Me
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl text-balance dark:text-white"
            >
              Bridging full-stack engineering with applied AI &amp; Machine Learning.
            </h2>

            <p className="mt-6 text-base leading-[1.75] text-zinc-700 sm:text-[1.0625rem] dark:text-zinc-300">
              Recent Bachelor of Computer Applications (BCA) graduate with a strong foundation in
              full-stack development (MERN stack), Python, and Machine Learning concepts. Completed
              coursework and projects in responsive web application development, REST API
              integration, worked with several programs in LeetCode and AI/ML features such as
              emotion recognition and image processing. Eager to leverage analytical and
              detail-oriented abilities to build reliable, user-focused features and achieve
              measurable product impact in a dynamic AI product environment.
            </p>

            <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-white/10">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Core Foundations
              </p>
              <p className="mt-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                MERN Stack <span aria-hidden="true" className="mx-2 text-[#E50914]">·</span> Python{' '}
                <span aria-hidden="true" className="mx-2 text-[#E50914]">·</span> Machine Learning{' '}
                <span aria-hidden="true" className="mx-2 text-[#E50914]">·</span> REST API Integration{' '}
                <span aria-hidden="true" className="mx-2 text-[#E50914]">·</span> Emotion Recognition &amp; Image Processing
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
