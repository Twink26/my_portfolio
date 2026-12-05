'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { profile, socials } from '../../data';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #ff6a3d 0%, transparent 65%)' }}
      />

      <div className="shell relative pt-28 pb-10 sm:pt-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <p className="label mb-8">
            <span className="text-ember">06</span>&nbsp;&nbsp; Collaborate
          </p>
          <h2 className="text-[15vw] leading-[0.9] font-medium tracking-[-0.05em] lg:text-[clamp(3.5rem,10vw,9rem)]">
            Let&apos;s build
            <br />
            <span className="serif-italic text-ember">something.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-8 lg:col-span-4 lg:pb-4">
          <p className="max-w-md text-lg leading-relaxed text-mute">
            Partnerships, product ideas, early-stage teams, or just a good conversation about
            building. My inbox is open.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-bone px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ember"
            >
              {profile.email} <ArrowUpRight size={16} />
            </a>
            <button
              onClick={copy}
              aria-label="Copy email address"
              className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-bone/40"
            >
              {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
            </button>
          </div>
        </Reveal>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between bg-ink p-5 transition-colors hover:bg-ink-2"
            >
              <div>
                <p className="text-sm font-medium">{s.name}</p>
                <p className="label mt-1 normal-case tracking-normal">{s.handle}</p>
              </div>
              <ArrowUpRight size={18} className="text-mute transition-colors group-hover:text-ember" />
            </a>
          ))}
        </div>

        <div className="label mt-10 flex flex-col justify-between gap-2 sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top" className="transition-colors hover:text-bone">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
