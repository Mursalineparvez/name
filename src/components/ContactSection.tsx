import { useState, type FormEvent } from 'react';
import { Check, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { OFFICIAL_PORTAL_LINKS } from '../data/siteArchivesData';
import { SectionEyebrow } from './MotionPrimitives';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Regional Round Query');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write a brief message (at least 10 characters).');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <section
      id="contact"
      className="relative border-b border-border bg-background py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionEyebrow number="DESK" label="Secretariat & Support" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Contact BdJSO{' '}
              <span className="text-gradient">Secretariat</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Reach out to the SPSB, BFF, and BdJSO Scientific Committee (BSC)
              desk regarding registration, Regional/National centers, syllabus
              books, or institutional partnerships.
            </p>

            <div className="glass glow-border mt-8 space-y-4 rounded-3xl p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-xs font-bold text-foreground">
                    Secretariat Address
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Society for the Popularization of Science, Bangladesh (SPSB)
                    <br />
                    Level 12, Green City Center, 758 Satmasjid Road, Dhaka-1209
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-border pt-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-xs font-bold text-foreground">
                    Helpline Phone
                  </div>
                  <a
                    href="tel:+8801730716522"
                    className="mt-0.5 block font-mono text-xs text-primary hover:underline"
                  >
                    +880 1730-716522
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-border pt-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-xs font-bold text-foreground">
                    Official Email
                  </div>
                  <a
                    href="mailto:info@bdjso.org"
                    className="mt-0.5 block font-mono text-xs text-primary hover:underline"
                  >
                    info@bdjso.org
                  </a>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Official Portals
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {OFFICIAL_PORTAL_LINKS.slice(0, 2).map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="space-y-4 py-6">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
                  <Check className="h-4 w-4" />
                  <span>Message Received by BdJSO Desk</span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Thank you for writing to the Bangladesh Junior Science
                  Olympiad coordination desk. Volunteers respond within 24–48
                  hours during active olympiad cycles.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-border px-5 py-2 text-xs font-semibold text-foreground hover:border-primary/40"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-xl font-bold text-foreground">
                  Send an Inquiry
                </h3>

                {error && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-500"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Student, parent, or teacher name"
                      className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  >
                    <option value="Regional Round Query">
                      Regional / Online Round Query
                    </option>
                    <option value="IJSO Age & Category Eligibility">
                      IJSO Age &amp; Category Eligibility
                    </option>
                    <option value="School Volunteer Coordination">
                      School Olympiad &amp; Volunteer Coordination
                    </option>
                    <option value="Sponsorship & Institutional Partnership">
                      Sponsorship &amp; Institutional Partnership
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question with school name or district if relevant..."
                    className="mt-1.5 w-full rounded-xl border border-input bg-background p-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="min-h-[42px] cursor-pointer rounded-full bg-primary px-6 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
                  >
                    Submit Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
