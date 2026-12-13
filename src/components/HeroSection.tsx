import { Download, Play } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { type MouseEvent, useState } from 'react';

interface HeroSectionProps {
  onViewProjects: () => void;
}

const PORTRAIT_SRC = `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-03_at_20.35.13_95db3521.jpeg`;
const RESUME_URL = `${import.meta.env.BASE_URL}assets/aistudio/MaliniBresume_f0f421e9.pdf`;

const FLOATING_NODES = [
  { x: '8%', y: '18%', size: 10, duration: 7, delay: 0 },
  { x: '22%', y: '78%', size: 14, duration: 9, delay: 1.2 },
  { x: '48%', y: '14%', size: 8, duration: 6.5, delay: 0.6 },
  { x: '62%', y: '84%', size: 12, duration: 8.5, delay: 1.8 },
  { x: '88%', y: '20%', size: 11, duration: 7.5, delay: 0.9 },
];

export function HeroSection({ onViewProjects }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 22 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);

  const handlePortraitMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-[#FAFAFA] dark:border-white/10 dark:bg-[#141414]"
    >
      {/* Cinematic spotlight backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_30%,rgba(229,9,20,0.08),transparent_48%),radial-gradient(circle_at_12%_82%,rgba(229,9,20,0.05),transparent_45%)] dark:bg-[radial-gradient(circle_at_76%_30%,rgba(229,9,20,0.22),transparent_48%),radial-gradient(circle_at_12%_82%,rgba(229,9,20,0.10),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28] dark:opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(161,161,170,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(161,161,170,0.14) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Animated drifting crimson nodes */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {FLOATING_NODES.map((node, i) => (
            <motion.span
              key={i}
              style={{ left: node.x, top: node.y, width: node.size, height: node.size }}
              animate={{
                y: [0, -18, 0],
                x: [0, i % 2 === 0 ? 10 : -10, 0],
                opacity: [0.22, 0.6, 0.22],
              }}
              transition={{
                duration: node.duration,
                delay: node.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full border border-[#E50914]/45 bg-[#E50914]/15"
            />
          ))}
        </div>
      )}

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Featured cinematic spotlight intro */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-semibold tracking-wide text-[#E50914]"
            >
              BCA Graduate <span aria-hidden="true" className="mx-1.5 text-zinc-400 dark:text-zinc-600">|</span> Full Stack Developer{' '}
              <span aria-hidden="true" className="mx-1.5 text-zinc-400 dark:text-zinc-600">|</span> AI &amp; ML Enthusiast
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4"
            >
              <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03] text-balance dark:text-white">
                Malini B.
              </h1>
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 h-1 w-20 origin-left rounded-full bg-[#E50914]"
              />
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-700 sm:text-xl dark:text-zinc-200"
            >
              Building meaningful digital experiences through technology and innovation.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                onClick={onViewProjects}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-md bg-[#E50914] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#E50914]/25 transition-colors duration-150 hover:bg-[#F40612] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 dark:focus-visible:ring-offset-[#141414]"
              >
                <Play className="h-4 w-4 fill-current transition-transform duration-150 group-hover:scale-110" />
                <span>View My Projects</span>
              </motion.button>

              <motion.a
                href={RESUME_URL}
                download="Malini_B_Resume.pdf"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-md border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 dark:border-white/20 dark:bg-white/10 dark:text-white dark:backdrop-blur-sm dark:hover:border-white/35 dark:hover:bg-white/15 dark:focus-visible:ring-offset-[#141414]"
              >
                <Download className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right column: Interactive 3D tilt spotlight portrait */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformPerspective: 1000 }
              }
              className="relative flex items-center justify-center"
            >
              {/* Crimson cinema rim glow */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.45, 0.85, 0.45], scale: [0.97, 1.04, 0.97] }
                }
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-6 rounded-[2.5rem] bg-[#E50914]/15 blur-2xl dark:bg-[#E50914]/25"
              />

              {/* Subtle animated dashed crimson frame */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.4, 0.85, 0.4], scale: [0.995, 1.012, 0.995] }
                }
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-3 rounded-[2rem] border border-dashed border-[#E50914]/45"
              />

              {/* Floating portrait frame */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative aspect-[4/5] w-72 overflow-hidden rounded-3xl border-4 border-white bg-zinc-100 shadow-2xl sm:w-80 lg:w-[22rem] dark:border-[#242424] dark:bg-[#181818]"
              >
                {!imageError ? (
                  <img
                    src={PORTRAIT_SRC}
                    alt="Portrait of Malini B. at Industry Immersion by Vishlesan i-Hub IIT Patna and Masai"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-rose-50 p-6 text-center dark:from-[#181818] dark:to-[#242424]">
                    <span className="font-display text-4xl font-bold text-[#E50914]">MB</span>
                    <span className="mt-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      Malini B.
                    </span>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
