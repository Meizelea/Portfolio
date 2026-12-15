import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
} from 'lucide-react';
import { portfolioData, type CertificationCategory } from '../data/portfolio';

type CertFilter = 'All' | CertificationCategory;

export function InfoView() {
  const { profile, skills, resumeKeySkills, experience, education, certifications } = portfolioData;

  const [certFilter, setCertFilter] = useState<CertFilter>('All');
  const [certQuery, setCertQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sendStatus, setSendStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const certTabs = useMemo<CertFilter[]>(() => {
    return ['All', ...Array.from(new Set(certifications.map((c) => c.category)))];
  }, [certifications]);

  const filteredCerts = useMemo(() => {
    const q = certQuery.trim().toLowerCase();
    return certifications.filter((c) => {
      const catMatch = certFilter === 'All' || c.category === certFilter;
      const queryMatch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [certifications, certFilter, certQuery]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSendStatus('sending');
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            _subject: `Portfolio Inquiry from ${name.trim()}`,
            _template: 'table',
          }),
        },
      );

      if (!response.ok) throw new Error('Request failed');
      setSendStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setSendStatus('error');
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email,
  )}&su=${encodeURIComponent(
    name.trim() ? `Portfolio Inquiry from ${name.trim()}` : 'Portfolio Inquiry',
  )}&body=${encodeURIComponent(
    message.trim()
      ? `From: ${name.trim() || 'Visitor'} (${email.trim() || 'no email provided'})\n\n${message.trim()}`
      : '',
  )}`;

  return (
    <div className="mx-auto max-w-[1040px] px-4 pt-12 pb-24 sm:px-8 sm:pt-16">
      {/* ABOUT ME Header (Perry Wang Screenshot 6) */}
      <section className="space-y-6">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8e8e93]">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.75)]"
          />
          <span>ABOUT ME</span>
        </div>

        <h1 className="pw-glow-text max-w-4xl text-[clamp(2rem,4.8vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#f5f5f7]">
          {profile.infoHeadlinePrefix.split('\n').map((line, i) => (
            <span key={i} className="block">
              {line}
              {i === profile.infoHeadlinePrefix.split('\n').length - 1 && (
                <>
                  {' '}
                  <span className="pw-serif-gradient text-[1.08em]">
                    {profile.infoHeadlineAccent}
                  </span>
                </>
              )}
            </span>
          ))}
        </h1>
      </section>

      {/* Asymmetric 2-Column Portrait + Story Section (Screenshot 6) */}
      <section className="mt-14 grid items-start gap-8 md:grid-cols-12">
        {/* Left Portrait Frame */}
        <div className="pw-showcase-card overflow-hidden rounded-[22px] p-4 md:col-span-5">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              className="aspect-[4/5] w-full rounded-[16px] object-cover"
            />
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-[16px] border border-white/10 bg-gradient-to-b from-[#1e1f23] to-[#121215] p-6 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-2xl font-semibold tracking-widest text-white">
                {profile.avatarInitials}
              </div>
              <p className="mt-5 text-base font-medium text-white">{profile.fullName}</p>
              <p className="mt-1 text-xs text-[#8e8e93]">{profile.shortLocation}</p>
            </div>
          )}
        </div>

        {/* Right Story + Personal Details + 4 Stats */}
        <div className="space-y-7 md:col-span-7 md:pt-4">
          <div className="space-y-4 text-base leading-relaxed text-[#d4d4d8]">
            <p className="text-lg font-medium text-white">{profile.summary}</p>
            {profile.bio.map((paragraph, i) => (
              <p key={i} className="text-sm leading-relaxed text-[#a1a1aa] sm:text-[15px]">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Personal Details Card */}
          <div className="pw-showcase-card rounded-[20px] p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7c82]">
                  Address
                </span>
                <p className="flex items-start gap-2 text-sm text-[#e4e4e7]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8e8e93]" aria-hidden="true" />
                  <span>{profile.location}</span>
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7c82]">
                  Phone
                </span>
                <p className="flex items-center gap-2 text-sm text-[#e4e4e7]">
                  <Phone className="h-4 w-4 shrink-0 text-[#8e8e93]" aria-hidden="true" />
                  <span>{profile.phone}</span>
                </p>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7c82]">
                  Email
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-sm text-white hover:underline"
                  >
                    <Mail className="h-4 w-4 text-[#8e8e93]" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs text-[#d4d4d8] hover:border-white/30 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3 border-t border-white/10 pt-4">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-white/30 hover:text-white"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8e8e93]" />
                </a>
              ))}
            </div>
          </div>

          {/* 4 Stats */}
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                title={stat.hint}
                className="pw-showcase-card rounded-[16px] p-4"
              >
                <dt className="text-[11px] text-[#8e8e93]">{stat.label}</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Key Skills */}
      <section className="mt-20 space-y-6">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8e8e93]">
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
          <span>KEY SKILLS</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {resumeKeySkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-[#e4e4e7]"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="grid gap-4 pt-2 md:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category} className="pw-showcase-card rounded-[20px] p-5">
              <h2 className="text-sm font-semibold text-white">{group.category}</h2>
              <ul className="mt-3 space-y-2 border-t border-white/10 pt-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between text-xs text-[#d4d4d8]"
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-[10px] text-[#7c7c82]">{item.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-20 space-y-6">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8e8e93]">
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
          <span>EXPERIENCE</span>
        </div>

        <div className="space-y-4">
          {experience.map((exp) => (
            <article key={exp.id} className="pw-showcase-card rounded-[20px] p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <h2 className="text-base font-semibold text-white sm:text-lg">
                  {exp.role} — <span className="text-[#d4d4d8]">{exp.projectOrCompany}</span>
                </h2>
                <span className="font-mono text-xs text-[#8e8e93]">{exp.period}</span>
              </div>

              <ul className="mt-3 space-y-1.5 text-sm text-[#a1a1aa]">
                {exp.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-0.5 text-[#7c7c82]" aria-hidden="true">
                      •
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#d4d4d8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mt-20 space-y-6">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8e8e93]">
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
          <span>EDUCATION</span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {education.map((edu) => (
            <article key={edu.id} className="pw-showcase-card rounded-[22px] p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-white">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#d4d4d8]">
                  {edu.period}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-semibold text-white">{edu.degree}</h2>
              <p className="mt-1 text-sm text-[#a1a1aa]">
                {edu.institution} · {edu.location}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#a1a1aa]">
                {edu.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span aria-hidden="true">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mt-20 space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8e8e93]">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
            <span>CERTIFICATIONS ({certifications.length})</span>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7c7c82]"
              aria-hidden="true"
            />
            <label htmlFor="info-cert-search" className="sr-only">
              Search certifications
            </label>
            <input
              id="info-cert-search"
              type="search"
              value={certQuery}
              onChange={(e) => setCertQuery(e.target.value)}
              placeholder="Search certifications..."
              className="w-full rounded-full border border-white/12 bg-white/[0.04] py-2 pl-9 pr-4 text-xs text-white placeholder:text-[#7c7c82] focus:border-white/30 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Certification categories">
          {certTabs.map((tab) => {
            const active = certFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCertFilter(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-white text-[#101010]'
                    : 'border border-white/12 bg-white/[0.04] text-[#a1a1aa] hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert) => (
            <article key={cert.id} className="pw-showcase-card flex flex-col justify-between rounded-[20px] p-5">
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#8e8e93]">
                  <span className="inline-flex items-center gap-1">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.category}
                  </span>
                  {cert.issued && <span className="font-mono">{cert.issued}</span>}
                </div>

                <h3 className="mt-3 text-base font-medium leading-snug text-white">
                  {cert.name}
                </h3>
                <p className="mt-1 text-xs text-[#8e8e93]">{cert.issuer}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-[#d4d4d8]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="mt-20 space-y-6">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8e8e93]">
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
          <span>GET IN TOUCH</span>
        </div>

        <form onSubmit={handleSubmit} className="pw-showcase-card rounded-[24px] p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="info-name" className="block text-xs text-[#8e8e93]">
                Your Name
              </label>
              <input
                id="info-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 text-sm text-white placeholder:text-[#52525b] focus:border-white/35 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="info-email" className="block text-xs text-[#8e8e93]">
                Your Email
              </label>
              <input
                id="info-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 text-sm text-white placeholder:text-[#52525b] focus:border-white/35 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="info-msg" className="block text-xs text-[#8e8e93]">
              Message
            </label>
            <textarea
              id="info-msg"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="OJT opportunity, collaboration, or inquiry..."
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 text-sm text-white placeholder:text-[#52525b] focus:border-white/35 focus:outline-none"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={sendStatus === 'sending'}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#101010] transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{sendStatus === 'sending' ? 'Sending...' : 'Send Message'}</span>
              </button>

              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-white/35 hover:text-white"
              >
                <span>Open in Gmail</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8e8e93]" />
              </a>
            </div>

            {sendStatus === 'sent' && (
              <span role="status" className="text-xs text-emerald-400">
                Message sent! (Check {profile.email} once to activate FormSubmit on the first test.)
              </span>
            )}

            {sendStatus === 'error' && (
              <span role="status" className="text-xs text-amber-300">
                Could not send directly—please use “Open in Gmail” or copy {profile.email}.
              </span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
