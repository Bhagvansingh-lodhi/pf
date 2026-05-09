"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    title: "FitGenie",
    tagline: "AI Fitness & Meal Planner",
    description:
      "AI-powered platform generating personalized 7-day workout and meal plans in under 3 seconds. Built with secure JWT auth, bcrypt hashing, and structured prompt engineering for clean JSON responses.",
    stack: ["React.js", "Node.js", "Express", "MongoDB", "OpenAI API", "JWT"],
    live: "https://fitgenie-one.vercel.app/",
    github: "https://github.com/Bhagvansingh-lodhi/fitgenie",
    index: "01",
    accent: "#4ade80",
  },
  {
    title: "StudyArchitect",
    tagline: "AI Learning Generator",
    description:
      "Full-stack AI application that converts any topic into structured notes, MCQs, subjective questions, and revision plans. Powered by Gemini API with optimized response formatting and secure auth.",
    stack: ["React.js", "Node.js", "Express", "MongoDB", "Gemini API", "JWT"],
    live: "https://studyarchitect.vercel.app",
    github: "https://github.com/Bhagvansingh-lodhi/studyfrontend",
    index: "02",
    accent: "#60a5fa",
  },
  {
    title: "CodeSensei",
    tagline: "AI Code Reviewer",
    description:
      "AI-based code review tool that detects bugs, logic errors, and poor coding practices with actionable improvement suggestions. Designed for instant, no-login developer productivity.",
    stack: ["React.js", "Node.js", "Express", "OpenAI API", "Tailwind CSS"],
    live: "https://codesenseiai.vercel.app/",
    github: "https://github.com/Bhagvansingh-lodhi/sensie",
    index: "03",
    accent: "#f472b6",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

type Project = (typeof projects)[number];

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), {
    stiffness: 200,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), {
    stiffness: 200,
    damping: 30,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(nx);
    y.set(ny);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setHovered(false);
  }

  return (
    <motion.article
      ref={cardRef}
      variants={item}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] backdrop-blur-sm transition-all duration-500 hover:border-white/[0.14] hover:bg-white/[0.04]"
    >
      {/* Glow spot that follows mouse */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at 50% 50%, ${project.accent}0d, transparent 70%)`,
        }}
      />

      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-8 right-8 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}55, transparent)`,
          scaleX: hovered ? 1 : 0,
          transformOrigin: "left",
          transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      <div className="relative p-8 sm:p-10">
        {/* Index number */}
        <div
          className="mb-6 font-mono text-[11px] tracking-[0.2em] uppercase"
          style={{ color: project.accent + "99" }}
        >
          Project {project.index}
        </div>

        {/* Title */}
        <div className="mb-1 flex items-baseline gap-3">
          <h3
            className="font-heading text-2xl sm:text-3xl font-bold text-white/90 tracking-tight transition-colors duration-500"
            style={{ color: hovered ? project.accent : undefined }}
          >
            {project.title}
          </h3>
        </div>

        {/* Tagline */}
        <p className="mb-5 font-mono text-xs tracking-wide text-white/30">
          — {project.tagline}
        </p>

        {/* Description */}
        <p className="mb-8 font-body text-sm leading-relaxed text-white/50">
          {project.description}
        </p>

        {/* Stack pills */}
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider transition-colors duration-300"
              style={{
                borderColor: hovered ? project.accent + "33" : "rgba(255,255,255,0.06)",
                color: hovered ? project.accent + "cc" : "rgba(255,255,255,0.3)",
                backgroundColor: hovered ? project.accent + "0a" : "transparent",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer links */}
      <div className="relative flex items-center justify-between border-t border-white/[0.05] px-8 sm:px-10 py-5">
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-white/40 transition-colors duration-400 hover:text-white/90"
        >
          <span
            className="h-1.5 w-1.5 rounded-full transition-colors duration-400"
            style={{
              backgroundColor: hovered ? project.accent : "rgba(255,255,255,0.2)",
            }}
          />
          Live Preview
          <svg
            className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group/gh inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-white/25 transition-colors duration-400 hover:text-white/70"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          GitHub
        </a>
      </div>
    </motion.article>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative bg-void py-24 sm:py-36 lg:py-48 overflow-hidden">

      {/* Ambient background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 left-1/4 h-96 w-96 rounded-full opacity-[0.04] blur-3xl"
          style={{ background: "radial-gradient(circle, #60a5fa, transparent)" }}
        />
        <div
          className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full opacity-[0.04] blur-3xl"
          style={{ background: "radial-gradient(circle, #f472b6, transparent)" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">

        {/* Section heading */}
        <motion.div
          className="mb-16 lg:mb-24"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 font-mono text-[11px] tracking-[0.25em] uppercase text-white/25">
            Selected Work
          </p>
          <h2 className="font-heading text-4xl sm:text-6xl font-bold text-white/95 tracking-tight leading-[1.05]">
            Built &amp; Shipped
          </h2>
          <div className="mt-6 h-px w-16 bg-white/10" />
        </motion.div>

        {/* Project grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}

          {/* Stats card */}
          <motion.div
            variants={item}
            className="relative flex flex-col justify-center rounded-2xl border border-white/[0.07] bg-white/[0.015] p-8 sm:p-10 md:col-span-2"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {[
                { value: "3+", label: "Production AI Apps" },
                { value: "500+", label: "LeetCode Problems" },
                { value: "MERN", label: "Full-Stack Stack" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-heading text-3xl sm:text-4xl font-bold text-white/80 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-white/25">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
