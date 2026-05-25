"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const TRAIL_COUNT = 7;

interface CursorPos {
  x: number;
  y: number;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [trail, setTrail] = useState<(CursorPos & { id: number })[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const posRef = useRef<CursorPos>({ x: -200, y: -200 });
  const trailPositions = useRef<CursorPos[]>(
    Array(TRAIL_COUNT).fill({ x: -200, y: -200 })
  );
  const animFrameRef = useRef<number>(0);
  const frameCounter = useRef(0);

  useEffect(() => {
    const lerpFactors = Array.from(
      { length: TRAIL_COUNT },
      (_, i) => 0.1 + (i / TRAIL_COUNT) * 0.45
    ).reverse();

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      // Detect hoverable elements for cursor expansion
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const hoverable = el?.closest("a, button, [role='button']") !== null;
      setIsHovering(hoverable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const animate = () => {
      frameCounter.current++;

      // Lerp each trail particle toward the one ahead of it
      trailPositions.current = trailPositions.current.map((pos, i) => {
        const target =
          i === 0 ? posRef.current : trailPositions.current[i - 1];
        const factor = lerpFactors[i];
        return {
          x: pos.x + (target.x - pos.x) * factor,
          y: pos.y + (target.y - pos.y) * factor,
        };
      });

      // Move main cursor element via transform (no layout reflow)
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`;
      }

      // Update trail state every 2 frames to reduce React re-renders
      if (frameCounter.current % 2 === 0) {
        setTrail(
          trailPositions.current.map((pos, i) => ({ ...pos, id: i }))
        );
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [isVisible]);

  if (typeof window === "undefined") return null;

  return (
    <div id="custom-cursor" aria-hidden="true">
      {/* Trail particles */}
      {trail.map((point, i) => {
        const size = isHovering ? 14 - i * 1.2 : 8 - i * 0.7;
        const opacity = (1 - i / TRAIL_COUNT) * (isHovering ? 0.45 : 0.35);
        return (
          <div
            key={point.id}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: `${Math.max(size, 2)}px`,
              height: `${Math.max(size, 2)}px`,
              borderRadius: "50%",
              background: `hsl(345 55% 62% / ${opacity})`,
              transform: `translate(${point.x - size / 2}px, ${point.y - size / 2}px)`,
              pointerEvents: "none",
              willChange: "transform",
              zIndex: 9997,
            }}
          />
        );
      })}

      {/* Main cursor dot */}
      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
          willChange: "transform",
        }}
      >
        <motion.div
          animate={{
            width: isHovering ? 40 : 14,
            height: isHovering ? 40 : 14,
            x: isHovering ? -20 : -7,
            y: isHovering ? -20 : -7,
            opacity: isVisible ? 1 : 0,
            backgroundColor: isHovering
              ? "hsl(345 55% 62% / 0)"
              : "hsl(345 55% 62%)",
            border: isHovering
              ? "1.5px solid hsl(345 55% 62%)"
              : "none",
          }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          style={{
            borderRadius: "50%",
            boxShadow: isHovering
              ? "0 0 0 4px hsl(345 55% 62% / 0.12)"
              : "none",
          }}
        />
      </div>
    </div>
  );
}
