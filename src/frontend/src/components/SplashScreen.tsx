import { AnimatePresence, motion } from "motion/react";

interface SplashScreenProps {
  visible: boolean;
}

export function SplashScreen({ visible }: SplashScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          aria-live="polite"
          aria-label="Loading Streameo"
        >
          {/* Logo */}
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {/* Icon mark */}
            <div className="w-24 h-24 rounded-2xl bg-accent flex items-center justify-center shadow-lg-dark">
              <svg
                width="52"
                height="52"
                viewBox="0 0 52 52"
                fill="none"
                aria-hidden="true"
              >
                <polygon points="16,10 42,26 16,42" fill="oklch(0.12 0 0)" />
              </svg>
            </div>

            {/* Wordmark */}
            <div className="text-center">
              <h1 className="font-display font-bold text-4xl tracking-tight text-foreground">
                Stream<span className="text-accent">eo</span>
              </h1>
              <p className="text-muted-foreground text-sm mt-1 tracking-wide">
                Your world, streaming live
              </p>
            </div>

            {/* Loading dots */}
            <motion.div
              className="flex gap-1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-accent"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{
                    duration: 1.2,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Footer branding */}
          <motion.p
            className="absolute bottom-6 text-[10px] text-muted-foreground font-mono tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            From Lee Technologies
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
