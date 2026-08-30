'use client';
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { geoEqualEarth, geoPath } from "d3-geo";
import { feature } from "topojson-client";

const STATS = [
  { value: "25+", lines: ["Years", "Experience"] },
  { value: "100+", lines: ["Business", "Partners"] },
  { lines: ["International", "Ocean & Air", "Freight"] },
  { lines: ["Indonesia", "Domestic", "logistics"] },
];

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Jakarta, Indonesia — [longitude, latitude]
const HQ_LOCATION = { name: "Indonesia, Jakarta", coordinates: [106.8456, -6.2088] };

const MAP_WIDTH = 980;
const MAP_HEIGHT = 420;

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

// Interactive world map built directly with d3-geo + topojson-client.
// No React map-wrapper library involved, so there is no peer-dependency
// lock to worry about — d3 packages don't declare a React peer at all.
function WorldMap() {
  const [countries, setCountries] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedName, setSelectedName] = useState(HQ_LOCATION.name);

  useEffect(() => {
    let cancelled = false;

    fetch(GEO_URL)
      .then((res) => res.json())
      .then((topology) => {
        if (cancelled) return;
        const { features } = feature(
          topology,
          topology.objects.countries
        );
        setCountries(features);
      })
      .catch(() => {
        if (!cancelled) setCountries([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const projection = geoEqualEarth()
    .scale(160)
    .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 20]);
  const pathGenerator = geoPath(projection);
  const [hqX, hqY] = projection(HQ_LOCATION.coordinates) || [0, 0];

  return (
    <div className="relative px-4 pt-2 pb-8">
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="w-full h-auto"
      >
        {countries.map((country) => {
          const isSelected = selectedId === country.id;
          return (
            <path
              key={country.id}
              d={pathGenerator(country)}
              onClick={() => {
                setSelectedId(country.id);
                setSelectedName(country.properties?.name || "Unknown");
              }}
              fill={isSelected ? "#e0f2fe" : "#e8f1fb"}
              stroke="#0e2b52"
              strokeWidth={0.4}
              className="cursor-pointer transition-colors duration-150 hover:fill-white"
            />
          );
        })}

        {/* Pin marking the HQ location */}
        <g transform={`translate(${hqX - 12}, ${hqY - 24})`}>
          <path
            d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24c0-6.6-5.4-12-12-12z"
            fill="#dc2626"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="12" r="4" fill="#1e293b" />
        </g>
      </svg>

      <p className="text-center text-white text-xl font-medium mt-2">
        {selectedName}
      </p>
    </div>
  );
}

export default function HighlightSection({
  onViewServices,
  buttonLabel = "View All Services",
}) {
  return (
    <section className="w-full bg-linear-to-b from-[#08243C] to-[#1760A2] py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Stats card */}
        <div className="grid grid-cols-2 md:grid-cols-4 rounded-t-2xl bg-white/5 border border-white/10 border-b-0 backdrop-blur-sm overflow-hidden">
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

        {/* World map — visually attached below the stats card */}
        <div className="rounded-b-2xl bg-white/5 border border-white/10 border-t-0 backdrop-blur-sm shadow-2xl shadow-black/40">
          <WorldMap />
        </div>

        {/* CTA button */}
        {/* <div className="flex justify-center mt-10">
          <button
            type="button"
            onClick={onViewServices}
            className="px-7 py-3 rounded-full bg-white text-slate-900 text-sm font-bold hover:bg-white/90 transition-colors"
          >
            {buttonLabel}
          </button>
        </div> */}
      </div>
    </section>
  );
}