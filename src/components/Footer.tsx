import { Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

export function Footer() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="bg-[#FAFAFA] py-10 dark:bg-[#141414]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-bold text-zinc-900 dark:text-white">
            Malini <span className="text-[#E50914]">B.</span>
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            BCA Graduate · Full Stack Developer · AI &amp; ML Enthusiast
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.a
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
            href="https://www.linkedin.com/in/malini-b-12b0212bb"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile of Malini B."
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#E50914]/50 hover:text-[#E50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] dark:border-white/10 dark:bg-[#1F1F1F] dark:text-zinc-300 dark:hover:border-[#E50914]/60 dark:hover:text-[#E50914]"
          >
            <Linkedin className="h-4 w-4" />
          </motion.a>

          <motion.a
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
            href="https://github.com/Malinib2165"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile of Malini B."
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#E50914]/50 hover:text-[#E50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] dark:border-white/10 dark:bg-[#1F1F1F] dark:text-zinc-300 dark:hover:border-[#E50914]/60 dark:hover:text-[#E50914]"
          >
            <Github className="h-4 w-4" />
          </motion.a>

          <motion.a
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
            href="mailto:malinib2165@gmail.com"
            aria-label="Send email to Malini B."
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#E50914]/50 hover:text-[#E50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] dark:border-white/10 dark:bg-[#1F1F1F] dark:text-zinc-300 dark:hover:border-[#E50914]/60 dark:hover:text-[#E50914]"
          >
            <Mail className="h-4 w-4" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
