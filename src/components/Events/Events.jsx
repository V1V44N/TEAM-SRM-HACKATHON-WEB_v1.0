import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import logoImage from "../../assets/images/hack-logo.png";
import bgImg from "./background.151c-9qtb1iys.webp";
import baseImg from "./base.135iz3bjmp1-z.webp";
import wheelFrameImg from "./wheel-frame.20itd2gavjc34.webp";
import ideaImg from "./idea.jpg";
import semiImg from "./semi.jpg";
import hackImg from "./hack.jpg";

const events = [
  {
    id: "semi",
    title: "Semicolon 11.0",
    labelLines: ["Semicolon", "11.0"],
    date: "Oct 2025",
    desc: "Coding competition focused on logic building and problem solving.",
    participants: "100+",
    prize: "₹50K",
    img: semiImg,
  },
  {
    id: "idea",
    title: "Ideathon 6.0",
    labelLines: ["Ideathon", "6.0"],
    date: "Feb 2026",
    desc: "A platform to brainstorm innovative ideas and build impactful solutions.",
    participants: "200+",
    prize: "₹25K+",
    img: ideaImg,
  },
  {
    id: "hack",
    title: "Hackathon 9.0",
    labelLines: ["Hackathon", "9.0"],
    date: "April 2025",
    desc: "National-level hackathon to build real-world projects in limited time.",
    participants: "300+",
    prize: "₹2L+",
    img: hackImg,
  },
];

// Build an SVG donut wedge arc path between startDeg and endDeg
function describeDonutSlice(cx, cy, rOuter, rInner, startDeg, endDeg) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const x1 = cx + rOuter * Math.cos(toRad(startDeg));
  const y1 = cy + rOuter * Math.sin(toRad(startDeg));
  const x2 = cx + rOuter * Math.cos(toRad(endDeg));
  const y2 = cy + rOuter * Math.sin(toRad(endDeg));
  const x3 = cx + rInner * Math.cos(toRad(endDeg));
  const y3 = cy + rInner * Math.sin(toRad(endDeg));
  const x4 = cx + rInner * Math.cos(toRad(startDeg));
  const y4 = cy + rInner * Math.sin(toRad(startDeg));
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${x1} ${y1}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${x2} ${y2}`,
    `L ${x3} ${y3}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${x4} ${y4}`,
    "Z",
  ].join(" ");
}

function Events() {
  // Default to Ideathon 6.0; stays on last hovered/tapped section
  const [activeId, setActiveId] = useState("idea");
  const [hoveredId, setHoveredId] = useState(null);
  const activeEvent = events.find((e) => e.id === activeId) || events[1];

  const CX = 200;
  const CY = 200;
  const R_OUTER = 192;
  const R_INNER = 66;
  const R_LABEL = 130;
  const START_OFFSET = -150; // puts slice 0 centered at top (-90°), slice 1 bottom-right (30°), slice 2 bottom-left (150°)

  return (
    <section className="relative min-h-screen py-24 px-4 sm:px-8 lg:px-14 overflow-hidden flex flex-col items-center justify-center">
      {/* HEADING */}
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          OUR{" "}
          <span className="text-cyan-400 drop-shadow-[0_0_16px_rgba(34,211,238,0.85)]">
            EVENTS  
          </span>
        </h2>
      </div>

      {/* MAIN LAYOUT: LEFT = 3-SECTION WHEEL | RIGHT = HOLOGRAPHIC BLUEPRINT PANEL + BASE */}
      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* RIGHT: WHEEL DIVIDED INTO 3 SECTIONS WITH LOGO IN CENTER */}
        <div className="lg:col-span-6 lg:order-2 flex items-center justify-center lg:justify-end lg:translate-x-6 xl:translate-x-10">
          <div className="relative w-[387px] sm:w-[484px] md:w-[532px] lg:w-[569px] aspect-[1/0.92] select-none shrink-0">
            {/* Wheel frame artwork (mirrored horizontally so arm sits on the left edge) */}
            <img
              src={wheelFrameImg}
              alt="Events Wheel Frame"
              className="relative z-10 w-full h-auto object-contain pointer-events-none drop-shadow-[0_14px_32px_rgba(0,0,0,0.8)]"
            />

            {/* INTERACTIVE 3-SLICE DONUT OVERLAY (aligned over the dark ring of wheel-frame) */}
            <svg
              viewBox="0 0 400 400"
              overflow="visible"
              className="absolute z-20"
              style={{
                top: "1.5%",
                left: "0.8%",
                width: "76.8%",
                height: "76.8%",
              }}
            >
              <defs>
                <filter
                  id="sliceGlow"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {events.map((event, idx) => {
                const startDeg = START_OFFSET + idx * 120;
                const endDeg = startDeg + 120;
                const midDeg = startDeg + 60;
                const midRad = (midDeg * Math.PI) / 180;
                const labelX = CX + R_LABEL * Math.cos(midRad);
                const labelY = CY + R_LABEL * Math.sin(midRad);
                const isActive = event.id === activeId;
                const isHovered = event.id === hoveredId;
                const popDistance = 14;
                const offsetX = isHovered ? Math.cos(midRad) * popDistance : 0;
                const offsetY = isHovered ? Math.sin(midRad) * popDistance : 0;

                return (
                  <g
                    key={event.id}
                    onMouseEnter={() => {
                      setHoveredId(event.id);
                      setActiveId(event.id);
                    }}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setActiveId(event.id)}
                    className="cursor-pointer"
                    style={{
                      transform: `translate(${offsetX}px, ${offsetY}px)`,
                      transition: "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <path
                      d={describeDonutSlice(
                        CX,
                        CY,
                        R_OUTER,
                        R_INNER,
                        startDeg,
                        endDeg
                      )}
                      fill={
                        isHovered
                          ? "rgba(34, 211, 238, 0.34)"
                          : isActive
                          ? "rgba(34, 211, 238, 0.22)"
                          : "rgba(2, 24, 42, 0.35)"
                      }
                      stroke={
                        isHovered
                          ? "#67e8f9"
                          : isActive
                          ? "#22d3ee"
                          : "rgba(34, 211, 238, 0.4)"
                      }
                      strokeWidth={isHovered ? 4.5 : isActive ? 3 : 2}
                      filter={isHovered || isActive ? "url(#sliceGlow)" : undefined}
                      style={{
                        transition:
                          "fill 0.25s ease, stroke 0.25s ease, stroke-width 0.25s ease",
                      }}
                    />

                    {/* Event name inside section */}
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={isActive ? "#ffffff" : "#93c5fd"}
                      fontSize="16"
                      fontWeight="700"
                      style={{
                        pointerEvents: "none",
                        textShadow: isActive
                          ? "0 0 12px rgba(34,211,238,0.9)"
                          : "0 1px 4px rgba(0,0,0,0.8)",
                        transition: "fill 0.25s ease",
                      }}
                    >
                      {event.labelLines.map((line, i) => (
                        <tspan
                          key={line}
                          x={labelX}
                          dy={i === 0 ? "-0.45em" : "1.2em"}
                        >
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                );
              })}

              {/* Crisp center divider lines */}
              <circle
                cx={CX}
                cy={CY}
                r={R_INNER}
                fill="none"
                stroke="rgba(34, 211, 238, 0.65)"
                strokeWidth="2.5"
                className="pointer-events-none"
              />
            </svg>

            {/* CENTER CIRCLE: TEAM SRM HACKATHON LOGO */}
            <div
              className="absolute z-30 rounded-full bg-gradient-to-br from-[#06243d] via-[#03121f] to-black border-2 border-cyan-400/70 shadow-[0_0_30px_rgba(34,211,238,0.45)] flex items-center justify-center pointer-events-none"
              style={{
                top: "24.9%",
                left: "23.7%",
                width: "31%",
                height: "29.8%",
              }}
            >
              <div className="absolute inset-3 rounded-full bg-cyan-400/15 blur-xl pointer-events-none" />
              <img
                src={logoImage}
                alt="Team SRM Hackathon Logo"
                className="relative w-[68%] h-[68%] object-contain drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]"
              />
            </div>
          </div>
        </div>

        {/* LEFT: HOLOGRAPHIC BLUEPRINT PANEL PROJECTED BY THE BASE */}
        <div className="lg:col-span-6 lg:order-1 flex flex-col items-center">
          {/* Holographic Blueprint Folder Card */}
          <div className="relative w-full max-w-[660px]">
            <div className="relative w-full min-h-[390px] sm:min-h-[440px] flex flex-col justify-center">
              {/* Blueprint grid folder background image (transparent corners stay fully transparent) */}
              <img
                src={bgImg}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-fill opacity-90 brightness-75 drop-shadow-[0_0_28px_rgba(34,211,238,0.28)] pointer-events-none"
              />

              {/* Event poster (left) & details (right) */}
              <div className="relative z-10 px-6 sm:px-8 pt-10 sm:pt-12 pb-6 sm:pb-7 flex flex-col h-full justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEvent.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center"
                  >
                    {/* LEFT: Event Poster */}
                    <div className="relative h-56 sm:h-64 w-full rounded-xl overflow-hidden border border-cyan-300/40 shadow-[0_0_24px_rgba(0,0,0,0.5)]">
                      <img
                        src={activeEvent.img}
                        alt={activeEvent.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 left-3.5 text-cyan-200 text-xs font-semibold tracking-wider uppercase drop-shadow">
                        📅 {activeEvent.date}
                      </span>
                    </div>

                    {/* RIGHT: Title, Description & Stats */}
                    <div className="flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                          {activeEvent.title}
                        </h3>
                        <p className="text-cyan-50/90 text-sm mt-2 leading-relaxed">
                          {activeEvent.desc}
                        </p>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <div className="bg-black/40 backdrop-blur-sm border border-cyan-300/30 px-3 py-2.5 rounded-xl text-center">
                          <p className="text-white text-lg font-bold">
                            {activeEvent.participants}
                          </p>
                          <p className="text-[11px] text-cyan-200/80">
                            Participants
                          </p>
                        </div>
                        <div className="bg-black/40 backdrop-blur-sm border border-cyan-300/30 px-3 py-2.5 rounded-xl text-center">
                          <p className="text-white text-lg font-bold">
                            {activeEvent.prize}
                          </p>
                          <p className="text-[11px] text-cyan-200/80">
                            Prize Pool
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Hologram projection beam radiating up from the base */}
            <div
              className="w-full h-16 sm:h-20 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(34,211,238,0.38) 0%, rgba(34,211,238,0.08) 70%, transparent 100%)",
                clipPath: "polygon(36% 100%, 64% 100%, 96% 0%, 4% 0%)",
              }}
            />
          </div>

          {/* Pedestal base */}
          <img
            src={baseImg}
            alt="Hologram Projector Base"
            className="w-32 sm:w-36 h-auto object-contain -mt-2 drop-shadow-[0_0_24px_rgba(34,211,238,0.5)] pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}

export default Events;
