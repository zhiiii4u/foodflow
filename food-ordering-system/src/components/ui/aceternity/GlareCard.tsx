// ============================================================
// GlareCard - 3D 眩光卡片 (Aceternity 风格)
// ============================================================
import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlareCardProps {
  children: ReactNode;
  className?: string;
  imageUrl?: string;
}

export function GlareCard({ children, className, imageUrl }: GlareCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rx = useTransform(y, [0, 1], [-12, 12]);
  const ry = useTransform(x, [0, 1], [12, -12]);

  const springRx = useSpring(rx, { stiffness: 300, damping: 30 });
  const springRy = useSpring(ry, { stiffness: 300, damping: 30 });

  const glareX = useTransform(x, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(y, [0, 1], ["0%", "100%"]);

  function handleMouse(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); x.set(0.5); y.set(0.5); }}
      style={{ rotateX: springRx, rotateY: springRy, transformPerspective: 800 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl",
        "transition-shadow duration-300",
        hovered && "shadow-[0_0_50px_rgba(139,92,246,0.08)]",
        className
      )}
    >
      {imageUrl && (
        <div className="absolute inset-0 z-0">
          <img src={imageUrl} alt="" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/60 to-transparent" />
        </div>
      )}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 0.4 : 0,
          background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(139,92,246,0.15) 0%, transparent 60%)`,
        }}
      />
      <div className="relative z-20">{children}</div>
    </motion.div>
  );
}
