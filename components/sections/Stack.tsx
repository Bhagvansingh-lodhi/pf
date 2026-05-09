"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const categories = [
  {
    title: "Languages",
    index: "01",
    accent: "#facc15",
    items: [
      { name: "JavaScript (ES6+)" },
      { name: "Java" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    title: "Frontend",
    index: "02",
    accent: "#60a5fa",
    items: [
      { name: "React.js" },
      { name: "Tailwind CSS" },
      { name: "Context API" },
      { name: "React Hooks" },
      { name: "Responsive UI" },
    ],
  },
  {
    title: "Backend",
    index: "03",
    accent: "#4ade80",
    items: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "REST APIs" },
      { name: "JWT Auth" },
      { name: "bcrypt" },
    ],
  },
  {
    title: "AI Integration",
    index: "04",
    accent: "#f472b6",
    items: [
      { name: "OpenAI API" },
      { name: "Gemini API" },
      { name: "Prompt Engineering" },
      { name: "JSON Parsing" },
    ],
  },
  {
    title: "Tools & DevOps",
    index: "05",
    accent: "#a78bfa",
    items: [
      { name: "Git & GitHub" },
      { name: "Postman" },
      { name: "npm / Vite" },
      { name: "VS Code" },
    ],
  },
  {
    title: "Core CS",
    index: "06",
    accent: "#fb923c",
    items: [
      { name: "Data Structures" },
      { name: "Algorithms" },
      { name: "OOP" },
      { name: "DBMS" },
      { name: "Operating Systems" },
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardAnim = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

type SkillCategory = (typeof categories)[number];

function SkillCard({ cat }: { cat: SkillCategory }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={cardAnim}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04] overflow-hidden"
    >
      {/* Glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at 50% -10%, ${cat.accent}10, transparent 70%)`,
        }}
      />

      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${cat.accent}60, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Index */}
      <p
        className="mb-5 font-mono text-[10px] tracking-[0.22em] uppercase transition-colors duration-400"
        style={{ color: hovered ? cat.accent + "bb" : "rgba(255,255,255,0.18)" }}
      >
        {cat.index}
      </p>

      {/* Category title */}
      <h3
        className="mb-6 font-heading text-base font-semibold tracking-tight transition-colors duration-400"
        style={{ color: hovered ? cat.accent : "rgba(255,255,255,0.65)" }}
      >
        {cat.title}
      </h3>

      {/* Divider */}
      <div
        className="mb-6 h-px transition-colors duration-500"
        style={{
          backgroundColor: hovered ? cat.accent + "22" : "rgba(255,255,255,0.05)",
        }}
      />

      {/* Skills list */}
      <ul className="space-y-2.5">
        {cat.items.map((skill, i) => (
          <li
            key={skill.name}
            className="flex items-center gap-2.5"
            style={{
              transitionDelay: hovered ? `${i * 25}ms` : "0ms",
            }}
          >
            <span
              className="h-1 w-1 shrink-0 rounded-full transition-colors duration-400"
              style={{
                backgroundColor: hovered ? cat.accent : "rgba(255,255,255,0.15)",
              }}
            />
            <span
              className="font-body text-sm transition-colors duration-400"
              style={{
                color: hovered ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.35)",
              }}
            >
              {skill.name}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Stack() {
  return (
    <section
      id="stack"
      className="relative bg-void py-28 sm:py-40 border-t border-white/[0.04] overflow-hidden"
    >
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 right-1/3 h-80 w-80 rounded-full opacity-[0.035] blur-3xl"
          style={{ background: "radial-gradient(circle, #facc15, transparent)" }}
        />
        <div
          className="absolute bottom-20 left-1/4 h-72 w-72 rounded-full opacity-[0.035] blur-3xl"
          style={{ background: "radial-gradient(circle, #f472b6, transparent)" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Heading */}
        <motion.div
          className="mb-20 lg:mb-28"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 font-mono text-[11px] tracking-[0.25em] uppercase text-white/25">
            Capabilities
          </p>
          <h2 className="font-heading text-4xl sm:text-6xl font-bold text-white/95 tracking-tight leading-[1.05]">
            What I work with
          </h2>
          <p className="mt-5 max-w-md font-body text-sm leading-relaxed text-white/35">
            Tools are secondary. What matters is knowing which to reach for, and why.
          </p>
          <div className="mt-7 h-px w-16 bg-white/10" />
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {categories.map((cat) => (
            <SkillCard key={cat.title} cat={cat} />
          ))}
        </motion.div>

        {/* Bottom achievement strip */}
        <motion.div
          className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.05] bg-white/[0.015] px-8 py-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/20 mr-2">
            Also
          </span>
          {["500+ LeetCode Problems", "MERN Architecture", "RESTful API Design", "Secure Auth Systems", "AI Prompt Engineering"].map(
            (badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/[0.07] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] tracking-wider text-white/30 transition-colors duration-300 hover:border-white/[0.14] hover:text-white/55"
              >
                {badge}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
