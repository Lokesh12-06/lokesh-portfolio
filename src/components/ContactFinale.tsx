import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Play,
  RotateCcw,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactFinaleProps {
  onReplayIntro: () => void;
  onSwitchProfile: () => void;
}

export function ContactFinale({ onReplayIntro, onSwitchProfile }: ContactFinaleProps) {
  const [copied, setCopied] = useState(false);
  const [showComposer, setShowComposer] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [mailHint, setMailHint] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard blocked
    }
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const encodedSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'a Visitor'}`
    );
    const bodyLines = [
      name.trim() ? `Hi Lokesh,\n\nMy name is ${name.trim()}.` : 'Hi Lokesh,',
      '',
      message.trim(),
    ].join('\n');
    const mailto = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodeURIComponent(bodyLines)}`;
    setMailHint(true);
    window.location.href = mailto;
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-12 overflow-hidden scroll-mt-16"
    >
      {/* Subtle atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 35%, rgba(229,9,20,0.13) 0%, rgba(79,42,136,0.08) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 text-center">
        <span className="font-mono text-[11px] tracking-[0.34em] uppercase text-[#e50914]">
          The Next Episode
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="display-title mt-3 text-[clamp(3.6rem,11vw,7.8rem)] leading-[0.88] text-white"
        >
          TO BE CONTINUED...
        </motion.h2>

        <p className="mt-4 font-heading font-semibold text-base sm:text-lg tracking-[0.22em] uppercase text-white/90">
          {PROFILE.fullName}
        </p>
        <p className="mt-1 font-mono text-xs tracking-[0.18em] uppercase text-white/45">
          {PROFILE.headline}
        </p>

        {/* Primary Action Buttons matching the reference finale */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setShowComposer((v) => !v);
              setMailHint(false);
            }}
            className="inline-flex items-center gap-2 rounded-md bg-[#e50914] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(229,9,20,0.5)] transition hover:bg-[#f41621] hover:scale-[1.02]"
          >
            <Play className="h-4 w-4 fill-current" />
            Let&apos;s Build
          </button>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.06] px-5 py-3 text-xs font-mono uppercase tracking-[0.14em] text-white/90 transition hover:border-white/45 hover:bg-white/[0.12]"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
            <ExternalLink className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.06] px-5 py-3 text-xs font-mono uppercase tracking-[0.14em] text-white/90 transition hover:border-white/45 hover:bg-white/[0.12]"
          >
            <Github className="h-4 w-4" />
            GitHub
            <ExternalLink className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={PROFILE.resumePdf}
            download="Lokesh-Nimmagadda-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.06] px-5 py-3 text-xs font-mono uppercase tracking-[0.14em] text-white/90 transition hover:border-white/45 hover:bg-white/[0.12]"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
        </div>

        {/* Direct Contact Chips */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-white/65">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 transition hover:border-white/30 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-[#e50914]" />
            <span>{PROFILE.email}</span>
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] transition hover:border-white/30 hover:text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy Email'}
          </button>

          <a
            href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 transition hover:border-white/30 hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-white/50" />
            <span>{PROFILE.phone}</span>
          </a>
        </div>

        {/* Transparent Email Composer (opens real mailto: client — never fakes server submission) */}
        {showComposer && (
          <motion.form
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleComposeSubmit}
            className="mt-8 mx-auto max-w-xl cinema-panel rounded-2xl p-6 text-left space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-heading font-semibold text-base text-white">
                Compose Email Draft
              </p>
              <span className="font-mono text-[9px] uppercase tracking-wider text-white/45">
                Opens your email client
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-white/12 bg-black/45 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#e50914] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Subject (e.g., Internship Opportunity)"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-white/12 bg-black/45 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#e50914] focus:outline-none"
              />
            </div>

            <textarea
              rows={4}
              required
              placeholder="Write your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-white/12 bg-black/45 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#e50914] focus:outline-none resize-none"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] text-white/45">
                {mailHint
                  ? 'Handed off to your default mail app — nothing was submitted to a fake server.'
                  : `Drafts directly to ${PROFILE.email}.`}
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#e50914] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#f41621]"
              >
                <Send className="h-3.5 w-3.5" />
                Open in Mail App
              </button>
            </div>
          </motion.form>
        )}

        {/* Secondary Replay Links */}
        <div className="mt-10 flex items-center justify-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
          <button
            type="button"
            onClick={onSwitchProfile}
            className="inline-flex items-center gap-1.5 transition hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Switch Profile
          </button>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 transition hover:text-white"
          >
            <Play className="h-3 w-3" />
            Replay Opening
          </button>
        </div>

        {/* Original Branding Footer */}
        <div className="mt-16 pt-7 border-t border-white/[0.08] flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] bg-[#e50914] font-display text-sm leading-none text-white">
              L
            </span>
            <span className="font-display text-lg tracking-[0.14em] text-white/85">
              SERIES
            </span>
          </div>
          <p className="text-[11px] text-white/40">
            © {new Date().getFullYear()} {PROFILE.fullName}. Original streaming-inspired developer portfolio — not affiliated with any streaming service.
          </p>
        </div>
      </div>
    </footer>
  );
}
