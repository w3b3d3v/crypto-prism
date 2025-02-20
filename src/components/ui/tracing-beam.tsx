"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useTransform, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const contentElement = contentRef.current;
    if (!contentElement) return;

    const updateHeight = () => {
      const newHeight = contentElement.offsetHeight;
      setSvgHeight(newHeight);
    };

    // Atualiza inicialmente
    updateHeight();

    // Observa mudanças de tamanho
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(contentElement);

    return () => resizeObserver.disconnect();
  }, [children]);

  const y1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, svgHeight]), {
    stiffness: 500,
    damping: 90,
  });
  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [svgHeight * 0.1, svgHeight]),
    {
      stiffness: 500,
      damping: 90,
    }
  );

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const checkScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight * 0.95;
      setShowBackToTop(nearBottom);
    };

    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <motion.div
      ref={ref}
      className={cn("relative w-full max-w-4xl mx-auto h-full", className)}
    >
      <div className="absolute -left-4 md:-left-20 top-3">
        <motion.div
          transition={{
            duration: 0.2,
            delay: 0.5,
          }}
          animate={{
            boxShadow:
              scrollYProgress.get() > 0
                ? "none"
                : "rgba(0, 0, 0, 0.24) 0px 3px 8px",
          }}
          className="ml-[10px] h-4 w-4 rounded-full border border-green-200 shadow-sm flex items-center justify-center"
        >
          <motion.div
            className="h-2 w-2 rounded-full border border-green-300 bg-white"
            animate={{
              backgroundColor: scrollYProgress.get() > 0 ? "white" : "#059669",
              borderColor: scrollYProgress.get() > 0 ? "white" : "#065f46",
            }}
          />
        </motion.div>
        <svg
          viewBox={`0 0 20 ${svgHeight}`}
          width="20"
          height={svgHeight}
          className=" ml-4 block"
          aria-hidden="true"
        >
          <motion.path
            d={`M 1 0V ${svgHeight}`}
            fill="none"
            stroke="#bbf7d0"
            strokeOpacity="0.4"
            transition={{
              duration: 10,
            }}
          ></motion.path>
          <motion.path
            d={`M 1 0V ${svgHeight}`}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="1.25"
            className="motion-reduce:hidden"
            transition={{
              duration: 10,
            }}
          ></motion.path>
          <defs>
            <motion.linearGradient
              id="gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={y1}
              y2={y2}
            >
              <stop stopColor="#86efac" stopOpacity="0"></stop>
              <stop stopColor="#4ade80"></stop>
              <stop offset="0.325" stopColor="#16a34a"></stop>
              <stop offset="1" stopColor="#14532d" stopOpacity="0"></stop>
            </motion.linearGradient>
          </defs>
        </svg>
      </div>
      <div ref={contentRef}>{children}</div>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={handleBackToTop}
            className="fixed bottom-8 right-16 z-50 bg-card-foreground text-muted px-4 py-2 rounded-full shadow-lg hover:bg-card-foreground/80 transition-colors"
          >
            <ArrowUp className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
