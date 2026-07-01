import React, { useState, useRef, useEffect } from "react";
import { motion, useAnimation, PanInfo } from "motion/react";
import { Trash2 } from "lucide-react";

interface SwipeToDeleteProps {
  onDelete: () => void;
  children: React.ReactNode;
  key?: React.Key;
}

export function SwipeToDelete({ onDelete, children }: SwipeToDeleteProps) {
  const controls = useAnimation();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDragEnd = async (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    if (offset < -100 || velocity < -500) {
      setIsDeleting(true);
      await controls.start({
        x: -window.innerWidth,
        transition: { duration: 0.2 },
      });
      onDelete();
    } else {
      controls.start({
        x: 0,
        transition: { type: "spring", bounce: 0, duration: 0.4 },
      });
    }
  };

  if (isDeleting) return null;

  return (
    <div className="relative w-full overflow-hidden mb-4 bg-solis-accent rounded-2xl">
      <div className="absolute top-0 right-0 h-full flex items-center justify-end pr-6 w-[100px]">
        <span className="text-white text-[10px] font-bold uppercase tracking-widest">Delete</span>
      </div>
      <motion.div
        drag="x"
        dragConstraints={{ left: -100, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        animate={controls}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
}
