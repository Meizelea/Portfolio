import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { profile, resumeKeySkills, experience, education, certifications } = portfolioData;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[20px] bg-white p-8 text-[#111111] shadow-2xl sm:p-10 print:max-h-none print:rounded-none print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls (hidden on print) */}
        <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-4 print:hidden">
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500">
            Resume Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-medium text-white hover:bg-neutral-800"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="rounded-full border border-neutral-300 p-1.5 text-neutral-600 hover:bg-neutral-100 hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Sheet matching user's PDF structure */}
        <div className="space-y-5 text-sm leading-relaxed">
          <header>
            <h1 className="text-3xl font-bold tracking-tight text-black">{profile.fullName}</h1>
            <p className="mt-1 text-base font-semibold text-neutral-800">
              Computer Science Student / Software Engineering Intern
            </p>
            <p className="mt-1.5 text-xs text-neutral-600">
              {profile.phone} · {profile.email} · {profile.shortLocation}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-neutral-700">{profile.summary}</p>
          </header>

          <hr className="border-neutral-300" />

          <section className="grid gap-3 sm:grid-cols-12">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 sm:col-span-3">
              Key Skills
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-neutral-700 sm:col-span-9 sm:grid-cols-3">
              {resumeKeySkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>

          <hr className="border-neutral-300" />

          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
              Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-black">
                    {exp.role} — {exp.projectOrCompany}
                  </p>
                  <span className="text-xs font-medium text-neutral-600">{exp.period}</span>
                </div>
                <ul className="list-disc space-y-0.5 pl-4 text-xs text-neutral-700">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
              Education
            </h2>
            <ul className="list-disc space-y-1 pl-4 text-xs text-neutral-700">
              {education.map((edu) => (
                <li key={edu.id}>
                  <strong className="font-medium text-black">{edu.degree}</strong> —{' '}
                  {edu.institution} ({edu.period})
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
              Certifications
            </h2>
            <ul className="list-disc space-y-1 pl-4 text-xs text-neutral-700">
              {certifications.map((cert) => (
                <li key={cert.id}>
                  {cert.name} — {cert.issuer}
                  {cert.issued ? ` (${cert.issued})` : ''}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
