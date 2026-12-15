import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import {
  ACADEMIC_COMPETITIONS,
  CERTIFICATIONS,
  COURSEWORK_HIGHLIGHTS,
  EXPERIENCE_TIMELINE,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  RESEARCH_AND_RD,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { PrintCvButton } from "@/components/PrintCvButton";

export const metadata: Metadata = {
  title: "Curriculum Vitae (CV)",
  description: `Updated ATS-friendly CV for ${PROFILE.fullName} (GPA ${PROFILE.gpa}, ${PROFILE.creditsCompleted}), Computer Science student, developer, workplace automation builder, and creative media editor.`,
};

export default function CvPage() {
  return (
    <div className="min-h-screen bg-[#e9e6de] text-[#111318] py-8 px-3 sm:px-6 print:bg-white print:p-0">
      {/* Top Floating Control Bar (Hidden on Print) */}
      <div className="max-w-[900px] mx-auto mb-5 flex flex-wrap items-center justify-between gap-3 no-print">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white border border-black/10 text-[#111318] hover:border-black/30 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to 3D Portfolio</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="font-mono-tech text-[11px] text-[#4b5563] hidden sm:inline">
            A4 Print-Ready · Updated Dec 2026 (GPA {PROFILE.gpa})
          </span>
          <PrintCvButton />
        </div>
      </div>

      {/* A4 Editorial ATS Paper Sheet */}
      <article className="max-w-[900px] mx-auto bg-white rounded-2xl shadow-[0_24px_70px_rgba(0,0,0,0.1)] border border-black/10 p-6 sm:p-10 print:shadow-none print:border-0 print:rounded-none print:p-0 space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-5 border-b-2 border-[#111827]">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.profileImage}
              alt={PROFILE.fullName}
              className="w-20 h-24 rounded-xl object-cover object-[50%_32%] border border-black/15 shrink-0"
            />
            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111827]">
                {PROFILE.fullName.toUpperCase()}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-[#2554e8]">
                {PROFILE.nickname} · {PROFILE.chineseDisplay} | Computer Science
                Undergraduate, Developer &amp; Creative Builder
              </p>
              <p className="text-xs text-[#4b5563]">{PROFILE.location}</p>
            </div>
          </div>

          <div className="text-xs text-[#374151] space-y-1 sm:text-right font-mono-tech">
            <p>{PROFILE.email}</p>
            <p>WhatsApp: {PROFILE.whatsappDisplay}</p>
            <p>github.com/skuvisx</p>
            <p>linkedin.com/in/putradhrm</p>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="space-y-1.5">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#2554e8]">
            Professional Summary
          </h2>
          <p className="text-[13px] text-[#1f2937] leading-relaxed">
            Computer Science undergraduate at Universitas Bunda Mulia (GPA{" "}
            {PROFILE.gpa}/4.00, {PROFILE.creditsCompleted}) with 6 live web
            deployments across Next.js, TypeScript, Python FastAPI, PostgreSQL,
            Supabase, and Three.js. Combines software engineering, workplace tax
            automation (CORETAX reconciliation and a batch document auto-renamer
            for hundreds to thousands of files), and active XSS security
            research (OWASP ZAP and Selenium) with real experience as Staff Tax
            Admin, Assistant Accountant, Barista at Kopi Konnichiwa, President
            of KMB Dhammamitta UBM (Jun 2025 to Jun 2026), GEMASTIK XVII
            participant, and marketing/promotional video editing. Certified by
            Google for Education (Gemini) and Dicoding. Open to full-time roles,
            internships, freelance work, and cross-functional collaborations.
          </p>
        </section>

        {/* Education */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#2554e8]">
            Education
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-[#111827]">
                Universitas Bunda Mulia (UBM), Bachelor of Computer Science
                (Informatics)
              </h3>
              <p className="text-xs text-[#4b5563]">
                Faculty of Technology &amp; Design · Current GPA:{" "}
                <strong className="text-[#111827]">{PROFILE.gpa} / 4.00</strong>{" "}
                ({PROFILE.creditsCompleted} completed)
              </p>
            </div>
            <span className="font-mono-tech text-xs text-[#4b5563]">
              Sep 2023 – Present
            </span>
          </div>
          <p className="text-xs text-[#374151] leading-relaxed">
            <strong>Key Coursework:</strong>{" "}
            {COURSEWORK_HIGHLIGHTS.slice(0, 10)
              .map((c) => `${c.course} (${c.grade})`)
              .join(" · ")}
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
            <p className="text-xs text-[#374151]">
              <strong>SMA Ananda Bekasi</strong>, Natural Science Major · Vice
              Chairman BIYODA, GoodNews Journalism, Youth Science Club (KIR),
              NaMO 2020
            </p>
            <span className="font-mono-tech text-xs text-[#4b5563]">
              2020 – 2023
            </span>
          </div>
        </section>

        {/* Verified Technical Projects */}
        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#2554e8]">
            Selected Production Projects (Verified Live on Vercel)
          </h2>
          <div className="space-y-3">
            {PROJECTS.map((proj) => (
              <div key={proj.slug} className="space-y-0.5 break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[13px] font-bold text-[#111827]">
                    {proj.title}{" "}
                    <span className="font-normal text-[#4b5563]">
                      ({proj.ownership})
                    </span>
                  </h3>
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech text-[11px] text-[#2554e8] inline-flex items-center gap-1 hover:underline"
                  >
                    <span>{proj.liveDomain}</span>
                    <ExternalLink className="w-2.5 h-2.5 no-print" />
                  </a>
                </div>
                <p className="text-xs text-[#374151] leading-relaxed">
                  {proj.summary}
                </p>
                <p className="font-mono-tech text-[11px] text-[#4b5563]">
                  Stack: {proj.stack.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Applied Automation, Thesis Research & R&D */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#2554e8]">
            Applied Workplace Automation, Thesis Research &amp; R&amp;D
          </h2>
          <ul className="space-y-1.5 text-xs text-[#374151]">
            {RESEARCH_AND_RD.slice(0, 3).map((item) => (
              <li key={item.id} className="leading-relaxed">
                <strong className="text-[#111827]">{item.title}</strong>{" "}
                <span className="font-mono-tech text-[10px] text-[#2554e8]">
                  [{item.status}]
                </span>
                {": "}
                {item.summary}
              </li>
            ))}
          </ul>
        </section>

        {/* Work, Leadership & Business Experience */}
        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#2554e8]">
            Work, Organizational Leadership &amp; Business Experience
          </h2>
          <div className="space-y-3">
            {EXPERIENCE_TIMELINE.map((exp) => (
              <div key={exp.id} className="space-y-1 break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[13px] font-bold text-[#111827]">
                    {exp.role} ·{" "}
                    <span className="font-medium text-[#374151]">
                      {exp.organization}
                    </span>
                  </h3>
                  <span className="font-mono-tech text-[11px] text-[#4b5563]">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#374151]">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-black/10">
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#2554e8]">
              Technical &amp; Operational Skills
            </h2>
            <div className="space-y-1.5 text-xs text-[#374151]">
              {SKILL_GROUPS.map((grp) => (
                <p key={grp.category} className="leading-relaxed">
                  <strong className="text-[#111827]">{grp.category}:</strong>{" "}
                  {grp.items.map((i) => i.name).join(", ")}
                </p>
              ))}
            </div>
            <p className="text-xs text-[#374151] pt-1">
              <strong className="text-[#111827]">Languages:</strong>{" "}
              {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(" · ")}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#2554e8]">
              Certifications &amp; Competitions
            </h2>
            <ul className="space-y-1.5 text-xs text-[#374151]">
              {CERTIFICATIONS.map((c) => (
                <li key={`${c.title}-${c.credentialId}`}>
                  <strong className="text-[#111827]">{c.title}</strong>,{" "}
                  {c.issuer} ({c.period}
                  {c.verifyUrl ? (
                    <>
                      {", "}
                      <a
                        href={c.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2554e8] underline"
                      >
                        Accredible Link
                      </a>
                    </>
                  ) : (
                    `, ID: ${c.credentialId}`
                  )}
                  )
                </li>
              ))}
            </ul>
            <ul className="space-y-1 text-xs text-[#374151] pt-2 border-t border-black/10">
              {ACADEMIC_COMPETITIONS.map((comp) => (
                <li key={comp}>• {comp}</li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
