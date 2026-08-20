'use client';
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

const STATS = [
  { value: "25+", lines: ["Years", "Experience"] },
  { value: "100+", lines: ["Business", "Partners"] },
  { lines: ["International", "Ocean & Air", "Freight"] },
  { lines: ["Indonesia", "Domestic", "logistics"] },
];

function StatValue({ value }) {
  const numericTarget = parseInt(String(value).replace(/[^0-9]/g, ""), 10);
  const suffix = String(value).replace(/[0-9]/g, "");

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => setDisplay(latest));
    return unsubscribe;
  }, [rounded]);

  useEffect(() => {
    if (!isInView || Number.isNaN(numericTarget)) return;
    const controls = animate(count, numericTarget, {
      duration: 1.5,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [isInView, numericTarget, count]);

  return (
    <motion.div
      ref={ref}
      className="text-4xl md:text-5xl font-extralight text-white leading-none mb-4 btn-text"
    >
      {display}
      {suffix}
    </motion.div>
  );
}

export default function HighlightSection({
  onViewServices,
  buttonLabel = "View All Services",
}) {
  return (
    <section className="w-full bg-gradient-to-b from-[#08243C] to-[#1760A2] py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Stats card */}
        <div className="grid grid-cols-2 md:grid-cols-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden shadow-2xl shadow-black/40">
          {STATS.map((item, index) => (
            <div
              key={index}
              className={[
                "px-6 py-8 md:py-10",
                index !== 0 ? "border-t md:border-t-0 md:border-l" : "",
                "border-white/10",
                index % 2 === 0 ? "bg-white/5" : "bg-transparent",
              ].join(" ")}
            >
              {item.value && <StatValue value={item.value} />}
              <div
                className={[
                  "text-[32px] text-white leading-relaxed btn-text font-light",
                  !item.value ? "pt-1" : "",
                ].join(" ")}
              >
                {item.lines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA button */}
        <div className="flex justify-center mt-10">
          <button
            type="button"
            onClick={onViewServices}
            className="px-7 py-3 rounded-full bg-white text-slate-900 text-sm font-bold hover:bg-white/90 transition-colors"
          >
            {buttonLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
