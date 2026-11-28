"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TutorPanel from "./TutorPanel";
import { CloseIcon, SparkIcon } from "@/components/icons";
import { useTutorContext } from "@/lib/tutor-context";

/**
 * The always-available Setu Tutor: a floating button on every page that
 * opens a slide-over chat. Stays mounted across navigation so the
 * conversation survives moving between pages.
 */
export default function FloatingTutor() {
  const [open, setOpen] = useState(false);
  const { info } = useTutorContext();

  return (
    <>
      {/* Slide-over panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: 420, opacity: 0.6 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 420, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-[400px] flex-col p-3"
            >
              <div className="relative flex-1 overflow-hidden">
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close tutor"
                  className="absolute right-1.5 top-1.5 z-10 flex h-11 w-11 items-center justify-center rounded-full text-gray-300 transition hover:bg-white/10"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
                <div className="h-full [&>div]:h-full">
                  <TutorPanel subject={info.subject} lessonTitle={info.lessonTitle} question={info.question} />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open Setu Tutor"
        // v2: solid Setu Violet with the one float shadow; no gradient, no glow, no
        // scale. Always 16px above whichever bottom bar is showing (the shell sets
        // --app-bar, safe-area inset included), so it never covers a main action.
        className="on-accent fixed right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-royal-500 shadow-[var(--shadow-float)] transition-colors hover:bg-royal-600 md:right-6"
        style={{ bottom: "calc(var(--app-bar, 0px) + 16px + env(safe-area-inset-bottom, 0px))" }}
      >
        <SparkIcon className="h-6 w-6" />
        {info.question && (
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-ink-900 bg-mint-400" />
        )}
      </motion.button>
    </>
  );
}
