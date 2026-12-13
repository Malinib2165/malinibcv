import { BrainCircuit, Calendar, GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface EducationEntry {
  id: string;
  labelType: 'Degree' | 'Program';
  title: string;
  institution: string;
  duration: string;
  cgpa?: string;
  icon: 'graduation' | 'ai';
}

const EDUCATION_LIST: EducationEntry[] = [
  {
    id: 'bca',
    labelType: 'Degree',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Srinivas University',
    duration: '2023 – 2026',
    cgpa: '7.54',
    icon: 'graduation',
  },
  {
    id: 'aiml',
    labelType: 'Program',
    title: 'AI and Machine Learning',
    institution: 'Vishlesan i-Hub, IIT Patna at Masai School',
    duration: 'Present',
    icon: 'ai',
  },
];

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-20 sm:py-24 dark:border-white/10 dark:bg-[#141414]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#E50914]">
            Academic Background
          </p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl text-balance dark:text-white"
          >
            Education
          </h2>
        </div>

        <div className="relative mt-12">
          {/* Animated timeline connector on desktop */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute top-13 right-1/4 left-1/4 hidden h-px origin-left bg-gradient-to-r from-[#E50914]/35 via-[#E50914]/80 to-[#E50914]/35 md:block"
          />

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION_LIST.map((edu, index) => {
              const Icon = edu.icon === 'graduation' ? GraduationCap : BrainCircuit;
              return (
                <motion.article
                  key={edu.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 transition-all duration-200 hover:border-[#E50914]/50 hover:shadow-lg dark:border-white/10 dark:bg-[#1F1F1F] dark:hover:border-[#E50914]/60"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <motion.div
                        whileHover={prefersReducedMotion ? undefined : { rotate: -6, scale: 1.08 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-[#E50914] transition-colors duration-200 group-hover:border-[#E50914]/40 dark:border-white/10 dark:bg-[#141414]"
                      >
                        <Icon className="h-6 w-6" />
                      </motion.div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.duration}
                      </span>
                    </div>

                    <p className="mt-6 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {edu.labelType}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                      {edu.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                      {edu.institution}
                    </p>
                  </div>

                  {edu.cgpa && (
                    <div className="mt-6 border-t border-zinc-100 pt-4 dark:border-white/10">
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        CGPA:{' '}
                        <span className="font-mono font-semibold tabular-nums text-zinc-900 dark:text-white">
                          {edu.cgpa}
                        </span>
                      </p>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
