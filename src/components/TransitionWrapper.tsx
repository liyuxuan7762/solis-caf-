import { ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

interface TransitionWrapperProps {
  children: ReactNode;
  viewKey: string;
}

export function TransitionWrapper({
  children,
  viewKey,
}: TransitionWrapperProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={viewKey}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
        className="h-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
