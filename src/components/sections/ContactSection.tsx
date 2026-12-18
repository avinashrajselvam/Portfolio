'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { PROFILE } from '@/data/portfolio';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setFeedback('Unable to copy automatically. Please copy the email directly.');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim() || 'Executive Inquiry — Sovereign AI Portfolio';
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedback('Please complete your name, email address, and message before sending.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    // Optional externally hosted endpoint via public env variable (zero exposed secrets)
    const externalEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

    if (externalEndpoint) {
      try {
        const res = await fetch(externalEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage,
          }),
        });

        if (!res.ok) throw new Error('Submission failed');

        setStatus('success');
        setFeedback('Your message has been delivered. Thank you for reaching out.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        setFeedback(
          'Direct transmission was unavailable. Please use the email link below or copy the address.'
        );
        return;
      }
    }

    // Static GitHub Pages fallback: launch pre-composed email client cleanly
    const mailtoBody = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${mailtoBody}`;

    window.location.href = mailtoHref;
    setStatus('success');
    setFeedback(
      'Your email client has been prepared with this inquiry. You can also copy the email address directly.'
    );
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-platinum/[0.06] bg-gradient-to-b from-obsidian via-[#0B1320] to-[#06080C] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 85%, rgba(214,183,121,0.12), transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="09"
          eyebrow="Contact · The Executive Connection"
          title="Let's Engineer"
          accentWord="What's Next."
          description="Open to meaningful collaborations, AI innovation, technology partnerships and opportunities to build intelligent solutions."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Direct Executive Channels */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card + Copy Interaction */}
            <div className="sovereign-glass-gold p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Direct Email</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-obsidian"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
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
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-4 block break-all font-display text-lg font-medium text-ice transition-colors hover:text-gold sm:text-xl"
              >
                {PROFILE.email}
              </a>
            </div>

            {/* Phone Card */}
            <a
              href={`tel:${PROFILE.phoneHref}`}
              className="sovereign-glass group flex items-center justify-between p-6 transition-colors hover:border-gold/45"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-platinum/60">
                  <Phone className="h-3.5 w-3.5 text-gold" />
                  <span>Telephone</span>
                </div>
                <div className="mt-2 font-display text-lg font-medium text-ice group-hover:text-gold">
                  {PROFILE.phone}
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-platinum/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
            </a>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="sovereign-glass group flex items-center justify-between p-6 transition-colors hover:border-electric/50"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-electric">
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </div>
                <div className="mt-2 font-display text-lg font-medium text-ice group-hover:text-electric">
                  Avinashraj Selvam
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-platinum/50">
                  Connect on LinkedIn
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-platinum/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric" />
            </a>

            {/* Location Card */}
            <div className="sovereign-glass p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-platinum/60">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                <span>Headquarters / Location</span>
              </div>
              <div className="mt-2 font-display text-lg font-medium text-ice">
                {PROFILE.location}
              </div>
            </div>
          </motion.div>

          {/* Right: Executive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="sovereign-glass bracket-gold relative p-6 sm:p-10"
            >
              <div className="mb-8 flex items-center justify-between border-b border-platinum/10 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                  Executive Inquiry Form
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-platinum/50">
                  Direct Channel
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/70"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-platinum/15 bg-obsidian/70 px-4 py-3 text-sm text-ice placeholder:text-platinum/35 transition-colors focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/70"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organization.com"
                    className="w-full border border-platinum/15 bg-obsidian/70 px-4 py-3 text-sm text-ice placeholder:text-platinum/35 transition-colors focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/70"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI Collaboration, Partnership, or Opportunity"
                  className="w-full border border-platinum/15 bg-obsidian/70 px-4 py-3 text-sm text-ice placeholder:text-platinum/35 transition-colors focus:border-gold focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/70"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about your initiative, timeline, or collaboration idea..."
                  className="w-full resize-none border border-platinum/15 bg-obsidian/70 px-4 py-3 text-sm text-ice placeholder:text-platinum/35 transition-colors focus:border-gold focus:outline-none"
                />
              </div>

              {/* Feedback State */}
              {feedback && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 border px-4 py-3 text-xs leading-relaxed ${
                    status === 'error'
                      ? 'border-red-400/40 bg-red-500/10 text-red-200'
                      : 'border-gold/45 bg-gold/10 text-gold-light'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-platinum/45">
                  No API keys exposed · Secure static dispatch
                </span>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2.5 bg-gold-gradient px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:shadow-goldGlow disabled:opacity-60"
                >
                  <span>{status === 'submitting' ? 'Preparing...' : 'Send Inquiry'}</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
