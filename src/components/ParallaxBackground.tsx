import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxBackgroundProps {
  image: string;
  speed?: number; // negative = slower than scroll, positive = faster
  overlayClassName?: string;
}

const ParallaxBackground = ({ image, speed = -0.2, overlayClassName }: ParallaxBackgroundProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 200]);

  return (
    <div ref={ref} className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ y, backgroundImage: `url(${image})` }}
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
      />
      <div className={cn("absolute inset-0 bg-background/70", overlayClassName)} />
    </div>
  );
};

export default ParallaxBackground;
