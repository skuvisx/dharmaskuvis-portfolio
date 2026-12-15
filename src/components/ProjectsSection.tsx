"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, FolderGit2, Globe } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectModal } from "@/components/ProjectModal";

const CATEGORIES = [
  "All",
  "Web & Full-Stack",
  "AI & ML",
  "Enterprise & FinTech",
  "Digital Campaign",
] as const;

function ProjectPreviewVisual({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--border)] bg-[var(--bg-subtle)]/70">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
          <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
          <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
        </div>
        <span className="font-mono-tech text-[10px] text-[var(--text-muted)] truncate max-w-[68%]">
          {project.liveDomain}
        </span>
        <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          LIVE
        </span>
      </div>

      {/* Real Screenshot (if placed in public/projects/*.png) OR Verified Architectural Blueprint */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {!imgError ? (
          <img
            src={project.screenshotPath}
            alt={`${project.title} live application preview`}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full p-5 flex flex-col justify-between editorial-grid-bg relative">
            <div
              aria-hidden
              className="absolute -right-10 -top-10 w-36 h-36 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
              style={{ backgroundColor: project.accentHex }}
            />

            <div className="flex items-center justify-between gap-2 relative z-10">
              <span
                className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-md border"
                style={{
                  borderColor: `${project.accentHex}55`,
                  color: project.accentHex,
                  backgroundColor: `${project.accentHex}14`,
                }}
              >
                {project.category}
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--text-dim)]">
                VERCEL PRODUCTION
              </span>
            </div>

            <div className="relative z-10 space-y-1.5">
              <p className="text-xl sm:text-2xl font-semibold tracking-tight">
                {project.title}{" "}
                {project.nativeTitle && (
                  <span className="font-normal text-[var(--text-muted)] text-base">
                    {project.nativeTitle}
                  </span>
                )}
              </p>
              <p className="text-xs text-[var(--text-muted)] line-clamp-2">
                {project.subtitle}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-1.5">
              {project.verifiedModules.slice(0, 4).map((mod) => (
                <span
                  key={mod}
                  className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-muted)]"
                >
                  {mod}
                </span>
              ))}
              {project.verifiedModules.length > 4 && (
                <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded text-[var(--text-dim)]">
                  +{project.verifiedModules.length - 4} modules
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="work"
      className="py-20 sm:py-28 border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              02 · Selected Projects
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              Six live deployments,{" "}
              <span className="font-serif-editorial italic font-normal">
                real repos
              </span>{" "}
              &amp; clear roles.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-md leading-relaxed">
            Every project here is running live on Vercel and backed by its
            public GitHub repository, with clear ownership labels separating
            solo builds from team projects.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "text-[var(--bg)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)] border border-[var(--border)] bg-[var(--bg-elevated)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[var(--text)] -z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group hairline-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-5">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="block w-full text-left cursor-pointer"
                  aria-label={`Inspect ${project.title} case study`}
                >
                  <ProjectPreviewVisual project={project} />
                </button>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                      {project.ownership}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-dim)]">
                      {project.year} · {project.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                      {project.nativeTitle && (
                        <span className="ml-2 text-base font-normal text-[var(--text-muted)]">
                          {project.nativeTitle}
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[11px] px-2.5 py-1 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="font-mono-tech text-[11px] px-2 py-1 text-[var(--text-dim)]">
                        +{project.stack.length - 6}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Action Row */}
              <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Case Study &amp; Preview</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs text-[var(--text-muted)] hover:text-[var(--text)] border border-[var(--border)] transition-colors"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>Repo</span>
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium border border-[var(--border-strong)] hover:border-[var(--accent)] transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Live</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
