import { Download, ExternalLink, Eye, EyeOff, FileText } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

const RESUME_PDF_URL = `${import.meta.env.BASE_URL}assets/aistudio/MaliniBresume_f0f421e9.pdf`;

export function ResumeSection() {
  const prefersReducedMotion = useReducedMotion();
  const [viewerOpen, setViewerOpen] = useState(false);

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-20 sm:py-24 dark:border-white/10 dark:bg-[#141414]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-zinc-200 bg-white p-7 sm:p-10 dark:border-white/10 dark:bg-[#1F1F1F]"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-[#E50914] dark:border-white/10 dark:bg-[#141414]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#E50914]">
                    Curriculum Vitae
                  </p>
                  <h2
                    id="resume-heading"
                    className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white"
                  >
                    Resume
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                Preview my resume directly in the embedded PDF viewer, open it in a new browser tab,
                or download a PDF copy for offline review.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setViewerOpen((prev) => !prev)}
                aria-expanded={viewerOpen}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#E50914] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#F40612] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0"
              >
                {viewerOpen ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{viewerOpen ? 'Hide Resume Viewer' : 'View My Resume'}</span>
              </button>

              <a
                href={RESUME_PDF_URL}
                download="Malini_B_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-all duration-150 hover:border-zinc-400 hover:bg-zinc-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0 dark:border-white/20 dark:bg-[#141414] dark:text-white dark:hover:border-white/35 dark:hover:bg-[#262626]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <AnimatePresence>
            {viewerOpen && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-[#141414]"
              >
                <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100/70 px-4 py-2.5 dark:border-white/10 dark:bg-[#181818]">
                  <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Malini_B_Resume.pdf
                  </span>
                  <a
                    href={RESUME_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E50914] hover:underline"
                  >
                    <span>Open in New Tab</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <iframe
                  src={RESUME_PDF_URL}
                  title="Malini B. Resume PDF Viewer"
                  className="h-[620px] w-full bg-white"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
