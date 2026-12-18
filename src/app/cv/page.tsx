import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Globe,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import {
  CV_CERTIFICATIONS,
  CV_COMPETENCIES,
  CV_EDUCATION,
  CV_HEADER,
  CV_LEADERSHIP,
  CV_PROJECTS,
  CV_SKILLS_TABLE,
  CV_SUMMARY,
  CV_WORK_EXPERIENCE,
  type CvExperienceEntry,
} from "@/data/cv";
import { PrintCvButton } from "@/components/PrintCvButton";

export const metadata: Metadata = {
  title: "Curriculum Vitae (CV)",
  description:
    "Updated executive ATS-friendly CV for Putra Dharma Prajna Adhitthana Bun (GPA 3.11), Computer Science undergraduate, full-stack web developer, and workplace automation builder.",
};

function SectionBanner({ title }: { title: string }) {
  return (
    <h2 className="bg-[#1B4D7A] text-white text-[10.5px] font-bold uppercase tracking-[0.04em] px-2.5 py-[3.5px] mb-2.5">
      {title}
    </h2>
  );
}

function ExperienceBlock({ entry }: { entry: CvExperienceEntry }) {
  return (
    <div className="break-inside-avoid space-y-1">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <div>
          <h3 className="text-[11.5px] font-bold text-[#1B4D7A] leading-snug">
            {entry.role}
          </h3>
          <p className="text-[10.5px] text-[#1e293b] leading-snug">
            <strong className="font-semibold">{entry.organization}</strong>
            <span className="text-slate-400 mx-1.5">|</span>
            <span className="text-slate-600">{entry.period}</span>
            <span className="text-slate-400 mx-1.5">|</span>
            <span className="text-slate-600">{entry.location}</span>
          </p>
        </div>
      </div>

      {entry.context && (
        <p className="text-[9.5px] italic text-slate-600 leading-[1.35]">
          {entry.context}
        </p>
      )}

      <div className="space-y-1.5 pt-0.5">
        {entry.groups.map((group, idx) => (
          <div key={`${entry.id}-g-${idx}`} className="space-y-0.5">
            {group.heading && (
              <p className="text-[10px] font-semibold text-[#1B4D7A] leading-snug">
                ▸ {group.heading}
              </p>
            )}
            <ul className="list-disc pl-4 space-y-[2px] text-[10px] text-[#1e293b] leading-[1.38]">
              {group.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {entry.keyImpact && (
        <div className="mt-1.5 bg-[#EEF4FA] border-l-[3px] border-[#1B4D7A] px-2.5 py-1.5 text-[9.5px] text-[#1e293b] leading-[1.38]">
          <span className="inline-flex items-center gap-1 font-bold text-[#1B4D7A] mr-1">
            <Star className="w-2.5 h-2.5 fill-[#1B4D7A] text-[#1B4D7A] inline" />
            Key Impact:
          </span>
          <span>{entry.keyImpact}</span>
        </div>
      )}
    </div>
  );
}

export default function CvPage() {
  return (
    <div className="font-cv min-h-screen bg-[#e8ecf0] text-[#1e293b] py-7 px-3 sm:px-6 print:bg-white print:p-0">
      {/* Top Floating Control Bar (Hidden on Print) */}
      <div className="max-w-[794px] mx-auto mb-4 flex flex-wrap items-center justify-between gap-3 no-print">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-600 hidden sm:inline">
            A4 Executive Format · 2 Pages · Updated Dec 2026
          </span>
          <PrintCvButton />
        </div>
      </div>

      {/* A4 Executive Resume Paper */}
      <article className="max-w-[794px] mx-auto bg-white shadow-[0_18px_50px_rgba(15,23,42,0.12)] border border-slate-200 px-6 py-7 sm:px-10 sm:py-9 print:max-w-none print:shadow-none print:border-0 print:p-0">
        {/* PAGE 1 CONTENT */}
        <div>
          {/* Executive Header */}
          <header className="flex items-start justify-between gap-5 pb-3.5 mb-3.5 border-b-[1.5px] border-[#1B4D7A]">
            <div className="min-w-0 flex-1 space-y-1">
              <h1 className="text-[18px] sm:text-[20px] font-bold text-[#1B4D7A] leading-tight">
                {CV_HEADER.fullName}
              </h1>
              <p className="text-[10.5px] font-medium text-slate-700 leading-snug">
                {CV_HEADER.subtitle}
              </p>
              <p className="text-[9.5px] text-slate-500 leading-snug">
                {CV_HEADER.alias}
              </p>

              {/* Contact Line 1 */}
              <div className="pt-1 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[9.5px] text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#1B4D7A] shrink-0" />
                  <span>{CV_HEADER.location}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3 h-3 text-[#1B4D7A] shrink-0" />
                  <span>{CV_HEADER.phone}</span>
                </span>
                <a
                  href={`mailto:${CV_HEADER.email}`}
                  className="inline-flex items-center gap-1 hover:text-[#1B4D7A]"
                >
                  <Mail className="w-3 h-3 text-[#1B4D7A] shrink-0" />
                  <span>{CV_HEADER.email}</span>
                </a>
              </div>

              {/* Contact Line 2 */}
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[9.5px] text-[#1B4D7A] font-medium">
                <a
                  href={CV_HEADER.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <Globe className="w-3 h-3 shrink-0" />
                  <span>{CV_HEADER.portfolioLabel}</span>
                </a>
                <a
                  href={CV_HEADER.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {CV_HEADER.linkedinLabel}
                </a>
                <a
                  href={CV_HEADER.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {CV_HEADER.githubLabel}
                </a>
              </div>
            </div>

            {/* Right Portrait separated by clean rule */}
            <div className="pl-4 border-l border-slate-300 shrink-0 hidden sm:block print:block">
              <div className="w-[74px] h-[90px] overflow-hidden rounded-[3px] border border-slate-200 bg-slate-100">
                <img
                  src={CV_HEADER.photo}
                  alt={CV_HEADER.fullName}
                  className="w-full h-full object-cover object-[50%_34%] scale-[1.15]"
                />
              </div>
            </div>
          </header>

          {/* 1. Professional Summary */}
          <section className="mb-3.5">
            <SectionBanner title="Professional Summary" />
            <div className="space-y-1.5 text-[10px] text-[#1e293b] leading-[1.42]">
              {CV_SUMMARY.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* 2. Core Competencies */}
          <section className="mb-3.5">
            <SectionBanner title="Core Competencies" />
            <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 border-t border-b border-slate-300 text-[9.5px] text-[#1e293b]">
              {CV_COMPETENCIES.map((skill, idx) => (
                <div
                  key={skill}
                  className={`flex items-center gap-1.5 px-2 py-[4.5px] border-slate-200 ${
                    idx < CV_COMPETENCIES.length - 3 ? "border-b" : ""
                  } ${idx % 3 !== 2 ? "sm:border-r print:border-r" : ""}`}
                >
                  <Check className="w-3 h-3 text-[#1B4D7A] shrink-0 stroke-[2.5]" />
                  <span className="font-medium leading-tight">{skill}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Professional Experience */}
          <section className="mb-2">
            <SectionBanner title="Professional Experience" />
            <div className="space-y-3">
              {CV_WORK_EXPERIENCE.map((entry) => (
                <ExperienceBlock key={entry.id} entry={entry} />
              ))}
            </div>
          </section>
        </div>

        {/* PAGE 2 CONTENT */}
        <div className="cv-page-break pt-5 mt-5 border-t border-dashed border-slate-300 print:border-0 print:mt-0 print:pt-0 space-y-3.5">
          {/* 4. Selected Technical Projects & Research */}
          <section>
            <SectionBanner title="Selected Technical Projects & Research" />
            <div className="space-y-2.5">
              {CV_PROJECTS.map((project) => (
                <div key={project.id} className="break-inside-avoid space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[10.5px] font-bold text-[#1B4D7A] leading-snug">
                      {project.title}{" "}
                      <span className="font-normal text-slate-600">
                        ({project.ownership})
                      </span>
                    </h3>
                    {project.url && project.urlLabel && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[9.5px] font-medium text-[#1B4D7A] hover:underline"
                      >
                        {project.urlLabel}
                      </a>
                    )}
                  </div>
                  <p className="text-[9.5px] text-[#1e293b] leading-[1.38]">
                    {project.description}
                  </p>
                  <p className="text-[9px] text-slate-500 leading-snug">
                    <strong className="font-semibold text-slate-600">
                      Stack:
                    </strong>{" "}
                    {project.stack}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Leadership & Commercial Media */}
          <section>
            <SectionBanner title="Leadership & Commercial Media" />
            <div className="space-y-2.5">
              {CV_LEADERSHIP.map((entry) => (
                <ExperienceBlock key={entry.id} entry={entry} />
              ))}
            </div>
          </section>

          {/* 6. Education */}
          <section>
            <SectionBanner title="Education" />
            <div className="space-y-2">
              {CV_EDUCATION.map((edu) => (
                <div key={edu.degree} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[10.5px] font-bold text-[#1B4D7A] leading-snug">
                      {edu.degree}
                    </h3>
                    <span className="text-[9.5px] text-slate-600">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold text-[#1e293b] leading-snug">
                    {edu.institution}
                  </p>
                  <p className="text-[9.5px] text-slate-600 leading-snug">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Certifications & Recognition */}
          <section>
            <SectionBanner title="Certifications & Recognition" />
            <ul className="list-disc pl-4 space-y-1 text-[9.5px] text-[#1e293b] leading-[1.38]">
              {CV_CERTIFICATIONS.map((cert) => (
                <li key={cert.title}>
                  <strong className="font-semibold text-[#0f172a]">
                    {cert.title}
                  </strong>
                  {" | "}
                  <span>{cert.detail}</span>
                  {cert.verifyUrl && (
                    <>
                      {" · "}
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1B4D7A] underline font-medium"
                      >
                        Verify Credential
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* 8. Languages & Technical Skills */}
          <section>
            <SectionBanner title="Languages & Technical Skills" />
            <div className="space-y-1 text-[9.5px] text-[#1e293b] leading-[1.38]">
              {CV_SKILLS_TABLE.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-[125px_1fr] print:grid-cols-[125px_1fr] gap-x-2"
                >
                  <span className="font-bold text-[#1B4D7A]">{row.label}</span>
                  <span>
                    <span className="hidden sm:inline print:inline text-slate-400 mr-1.5">
                      :
                    </span>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
