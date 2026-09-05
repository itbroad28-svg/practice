"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Watch, Headphones, Camera, Smartphone } from "lucide-react";

const FLOATERS = [
  { Icon: Watch, className: "left-[6%] top-[12%] size-16 sm:size-20", gradient: "from-violet-500 to-fuchsia-500", depth: 40, delay: 0 },
  { Icon: Headphones, className: "right-[8%] top-[6%] size-14 sm:size-16", gradient: "from-blue-500 to-cyan-400", depth: 70, delay: 0.4 },
  { Icon: Camera, className: "right-[2%] bottom-[18%] size-16 sm:size-20", gradient: "from-amber-500 to-orange-500", depth: 25, delay: 0.8 },
  { Icon: Smartphone, className: "left-[2%] bottom-[8%] size-14 sm:size-16", gradient: "from-emerald-500 to-teal-400", depth: 55, delay: 1.2 },
];

export function Hero3D() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 20 });

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative h-72 w-full sm:h-96"
      style={{ perspective: 1000 }}
    >
      <motion.div className="relative size-full" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <motion.div
          className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand-400/40 to-brand-700/40 blur-2xl sm:size-56"
          style={{ transform: "translateZ(-40px)" }}
        />
        {FLOATERS.map(({ Icon, className, gradient, depth, delay }, i) => (
          <motion.div
            key={i}
            className={`animate-float absolute flex items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-2xl ${className}`}
            style={{ transform: `translateZ(${depth}px)`, animationDelay: `${delay}s` }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 * i, type: "spring", stiffness: 200, damping: 16 }}
          >
            <Icon className="size-1/2" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
