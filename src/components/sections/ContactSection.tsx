import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Send, Mail, Phone, MapPin, Linkedin, Github, MessageCircle, CheckCircle, AlertCircle, Copy, Check, FileText,
} from 'lucide-react';
import { EMAIL, PHONE, LOCATION, LINKS, RESUME_URL } from '../../data/site';

// EmailJS public identifiers (safe to ship to the browser).
// If sending fails with "Gmail_API: Invalid grant", reconnect Gmail for this
// service in the EmailJS dashboard (Email Services → service → Reconnect).
const SERVICE_ID  = 'service_f08a9hf';
const TEMPLATE_ID = 'template_k4xco85';
const PUBLIC_KEY  = 'cTTL5rhvDIXphsefm';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputCls =
  'w-full px-3.5 py-2.5 text-sm bg-white dark:bg-white/[0.03] border border-gray-300/80 dark:border-white/[0.17] rounded-lg ' +
  'text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ' +
  'focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500 transition-colors duration-150';

const labelCls = 'block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5';

const empty = { name: '', email: '', subject: '', message: '' };

const ContactSection = () => {
  const [form, setForm]     = useState(empty);
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const mailtoHref = () => {
    const subject = form.subject || 'Hello from your portfolio';
    const body = `${form.message}\n\n- ${form.name}${form.email ? ` (${form.email})` : ''}`;
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // Loaded on demand so the email SDK never weighs down the initial page.
      const { default: emailjs } = await import('emailjs-com');
      const send = emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          // Names used by the "Contact Us" template: {{name}} {{email}} {{title}} {{time}} {{message}}
          name: form.name,
          email: form.email,
          title: form.subject,
          time: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
          message: form.message,
          // Common aliases, so a template using either naming style still fills in.
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          subject: form.subject,
        },
        PUBLIC_KEY,
      );
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 12000));
      await Promise.race([send, timeout]);
      setStatus('sent');
      setForm(empty);
    } catch (err) {
      console.error('Contact form failed:', err);
      setStatus('error'); // keep the typed message so the fallback can reuse it
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard unavailable */ }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <p className="eyebrow">// contact.init()</p>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Get In Touch</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl">
          Hiring for backend, distributed systems or applied-AI roles, or just want to talk shop? My inbox is open.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-4 lg:gap-5">
        {/* Left: info */}
        <div className="space-y-4 min-w-0">
          <div className="card p-4 sm:p-5">
            <p className="font-mono text-[10px] text-gray-500 mb-2 select-none">// reach_me_at</p>

            <div className="flex items-center gap-3 py-2">
              <Mail className="w-4 h-4 text-accent-500 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] text-gray-500">Email</p>
                <a href={`mailto:${EMAIL}`} title={EMAIL} className="block truncate text-[13px] text-gray-800 dark:text-gray-200 font-medium hover:text-accent-600 dark:hover:text-accent-400">
                  {EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                title="Copy email"
                className="p-2 rounded-lg text-gray-500 hover:text-accent-600 dark:hover:text-accent-400 hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors flex-shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="flex items-center gap-3 py-2 group">
              <Phone className="w-4 h-4 text-accent-500 flex-shrink-0" />
              <div>
                <p className="font-mono text-[10px] text-gray-500">Phone</p>
                <p className="text-sm text-gray-800 dark:text-gray-200 font-medium group-hover:text-accent-600 dark:group-hover:text-accent-400">{PHONE}</p>
              </div>
            </a>

            <div className="flex items-center gap-3 py-2">
              <MapPin className="w-4 h-4 text-accent-500 flex-shrink-0" />
              <div>
                <p className="font-mono text-[10px] text-gray-500">Location</p>
                <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">{LOCATION}</p>
              </div>
            </div>
          </div>

          <div className="card p-4 sm:p-5">
            <p className="font-mono text-[10px] text-gray-500 mb-3 select-none">// connect</p>
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Linkedin, label: 'LinkedIn', href: LINKS.linkedin },
                { icon: Github,   label: 'GitHub',   href: LINKS.github },
                { icon: FileText, label: 'Resume',   href: RESUME_URL },
              ].map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 dark:border-white/[0.15] text-xs font-mono text-gray-700 dark:text-gray-300 hover:text-accent-600 dark:hover:text-accent-400 hover:border-accent-400/60 transition-colors">
                  <Icon className="w-3.5 h-3.5" />{label}
                </a>
              ))}
            </div>
          </div>

          <div className="card p-4 sm:p-5 border-l-[3px] border-l-emerald-500 dark:border-l-emerald-500">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-medium">SWE @ UKG · Pune</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Usually replies within a day. Happy to chat about engineering roles, collaborations and interesting problems.
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div className="card p-4 sm:p-6 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-accent-500" />
            Send a Message
          </h3>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className={labelCls}>Your Name</label>
                <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={onChange}
                  className={inputCls} placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className={labelCls}>Your Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange}
                  aria-describedby="email-hint" className={inputCls} placeholder="you@company.com" />
              </div>
            </div>
            <p id="email-hint" className="-mt-1.5 text-[11.5px] text-gray-500 dark:text-gray-400">
              Your message comes straight to my inbox. Your email is only used to reply to you.
            </p>
            <div>
              <label htmlFor="subject" className={labelCls}>Subject</label>
              <input id="subject" name="subject" type="text" required value={form.subject} onChange={onChange}
                className={inputCls} placeholder="Role, project or question" />
            </div>
            <div>
              <label htmlFor="message" className={labelCls}>Message</label>
              <textarea id="message" name="message" required rows={5} value={form.message} onChange={onChange}
                className={`${inputCls} resize-y min-h-[120px]`} placeholder="A few lines about what you have in mind…" />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full px-6 py-3 bg-accent-600 hover:bg-accent-700 text-white text-sm font-medium rounded-xl shadow-lg shadow-accent-500/20 disabled:opacity-70 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
            >
              {status === 'sending' ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending…</>
              ) : (
                <><Send className="w-4 h-4" /> Send Message</>
              )}
            </button>

            <div aria-live="polite">
              {status === 'sent' && (
                <div className="p-3.5 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700/50 rounded-xl flex items-start gap-2.5 text-sm">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span className="text-emerald-800 dark:text-emerald-300">Thanks, your message was sent. I'll get back to you soon.</span>
                </div>
              )}
              {status === 'error' && (
                <div className="p-3.5 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/50 rounded-xl text-sm space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 mt-0.5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                    <span className="text-amber-900 dark:text-amber-200">
                      The form couldn't send just now. Your message is still here, so send it straight from your email app instead:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-6">
                    <a href={mailtoHref()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-medium transition-colors">
                      <Mail className="w-3.5 h-3.5" /> Open in email app
                    </a>
                    <button type="button" onClick={copyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700/60 text-amber-900 dark:text-amber-200 text-xs font-medium hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors">
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} {copied ? 'Copied' : 'Copy address'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
