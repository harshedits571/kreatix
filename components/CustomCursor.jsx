"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isClicking, setIsClicking] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [hasMoved, setHasMoved] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Refs to prevent redundant React re-renders on high-refresh-rate (120Hz) trackpads
  const hasMovedRef = useRef(false);
  const isHiddenRef = useRef(true);
  const isHoveringRef = useRef(false);
  const cursorTextRef = useRef("");

  // Fast inner dot
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  // Trailing outer ring
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);

  const dotSpringConfig = { damping: 28, stiffness: 850, mass: 0.08 };
  const ringSpringConfig = { damping: 24, stiffness: 280, mass: 0.4 };

  const dotXSpring = useSpring(dotX, dotSpringConfig);
  const dotYSpring = useSpring(dotY, dotSpringConfig);
  const ringXSpring = useSpring(ringX, ringSpringConfig);
  const ringYSpring = useSpring(ringY, ringSpringConfig);

  useEffect(() => {
    setMounted(true);

    // Disable custom cursor on touch/coarse-pointer devices
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const moveCursor = (e) => {
      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        setHasMoved(true);
      }
      if (isHiddenRef.current) {
        isHiddenRef.current = false;
        setIsHidden(false);
      }
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
      ringX.set(e.clientX - 16);
      ringY.set(e.clientY - 16);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => {
      if (!isHiddenRef.current) {
        isHiddenRef.current = true;
        setIsHidden(true);
      }
    };
    const handleMouseEnter = () => {
      if (isHiddenRef.current) {
        isHiddenRef.current = false;
        setIsHidden(false);
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      let nextHover = false;
      let nextText = "";

      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".filter-btn")
      ) {
        nextHover = true;
      } else if (target.closest(".work-card") || target.closest(".marquee-thumbnail-card")) {
        nextHover = true;
        nextText = "VIEW";
      } else if (target.closest(".ba-slider-container")) {
        nextHover = true;
        nextText = "DRAG";
      }

      if (nextHover !== isHoveringRef.current) {
        isHoveringRef.current = nextHover;
        setIsHovering(nextHover);
      }
      if (nextText !== cursorTextRef.current) {
        cursorTextRef.current = nextText;
        setCursorText(nextText);
      }
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    window.addEventListener("mouseenter", handleMouseEnter, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [dotX, dotY, ringX, ringY]);

  if (!mounted || !hasMoved) return null;

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: dotXSpring, y: dotYSpring, opacity: isHidden ? 0 : 1, willChange: "transform" }}
        animate={{
          scale: isClicking ? 0.7 : isHovering ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
      />
      <motion.div
        className="cursor-ring"
        style={{
          x: ringXSpring,
          y: ringYSpring,
          opacity: isHidden ? 0 : 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          willChange: "transform",
        }}
        animate={{
          scale: isClicking ? 0.9 : cursorText ? 2.2 : isHovering ? 1.6 : 1,
          backgroundColor: cursorText ? "#0F172A" : isHovering ? "rgba(80, 177, 255, 0.12)" : "transparent",
          borderColor: cursorText ? "#50B1FF" : isHovering ? "#50B1FF" : "rgba(15, 23, 42, 0.65)",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
      >
        {cursorText && (
          <span
            style={{
              fontSize: "6px",
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "0.08em",
              pointerEvents: "none",
            }}
          >
            {cursorText}
          </span>
        )}
      </motion.div>
    </>
  );
}
