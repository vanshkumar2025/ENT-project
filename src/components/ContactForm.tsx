import { useState } from 'react';
import { Send, Mail } from 'lucide-react';
import { useInView } from '../hooks/useScroll';
import { BRAND, PROJECT_TYPES } from '../config/brand';

interface FormState {
  name: string;
  email: string;
  organization: string;
  projectType: string;
  eventDate: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'success' | 'nobackend';

export default function ContactForm() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    organization: '',
    projectType: '',
    eventDate: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) {
      e.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) e.message = 'Please include a message.';
    return e;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    if (BRAND.email) {
      // Build mailto: link
      const subject = encodeURIComponent(
        `Project Enquiry — ${form.projectType || 'General'} — ${form.name}`
      );
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nOrganization: ${form.organization || 'Not provided'}\nProject Type: ${form.projectType || 'Not specified'}\nEvent Date: ${form.eventDate || 'Not specified'}\nBudget: ${form.budget || 'Not specified'}\n\nMessage:\n${form.message}`
      );
      window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
      setStatus('success');
    } else {
      setStatus('nobackend');
    }
  };

  const inputStyle = (hasError?: string): React.CSSProperties => ({
    width: '100%',
    background: '#0D0E13',
    border: `1px solid ${hasError ? '#ef4444' : '#1E2130'}`,
    borderRadius: '8px',
    padding: '0.85rem 1rem',
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.9rem',
    color: '#F5F5F5',
    outline: 'none',
    transition: 'border-color 0.25s ease',
    boxSizing: 'border-box',
  });

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.78rem',
    fontWeight: 500,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#A5A7B0',
    marginBottom: '0.4rem',
  };

  const errorStyle: React.CSSProperties = {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.78rem',
    color: '#ef4444',
    marginTop: '0.35rem',
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{
        background: '#08090C',
        padding: '8rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(88,191,255,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={ref}
        style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
            gap: '5rem',
            alignItems: 'start',
          }}
        >
          {/* Left column */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}
          >
            <span className="section-label">Get In Touch</span>
            <h2
              id="contact-heading"
              className="font-display"
              style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)',
                color: '#F5F5F5',
                marginBottom: '1.5rem',
                lineHeight: 1.08,
              }}
            >
              Let's transform your space.
            </h2>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1rem',
                color: '#A5A7B0',
                lineHeight: 1.75,
                marginBottom: '3rem',
                maxWidth: '400px',
              }}
            >
              Tell us about your venue, event, or idea. We'll explore what is possible.
            </p>

            {/* Contact info cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div
                style={{
                  background: '#111319',
                  border: '1px solid #1E2130',
                  borderRadius: '10px',
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'rgba(88,191,255,0.1)',
                    border: '1px solid rgba(88,191,255,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#58BFFF',
                    flexShrink: 0,
                  }}
                >
                  <Mail size={18} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.72rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#A5A7B0',
                      marginBottom: '0.25rem',
                    }}
                  >
                    Email
                  </div>
                  <div
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: BRAND.email ? '#58BFFF' : '#A5A7B0',
                    }}
                  >
                    {BRAND.email || 'Configure your email in src/config/brand.ts'}
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: '#111319',
                  border: '1px solid #1E2130',
                  borderRadius: '10px',
                  padding: '1.25rem',
                }}
              >
                <div
                  style={{
                    width: '24px',
                    height: '2px',
                    background: '#58BFFF',
                    marginBottom: '0.75rem',
                    borderRadius: '1px',
                  }}
                />
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.82rem',
                    color: '#A5A7B0',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  We are in an early stage and welcome enquiries, demonstrations, and
                  conversations about potential projects.
                </p>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s',
            }}
          >
            {status === 'success' && (
              <div
                role="alert"
                style={{
                  background: 'rgba(88,191,255,0.08)',
                  border: '1px solid rgba(88,191,255,0.25)',
                  borderRadius: '10px',
                  padding: '1.25rem 1.5rem',
                  marginBottom: '1.5rem',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.9rem',
                  color: '#58BFFF',
                  lineHeight: 1.6,
                }}
              >
                ✓ Your enquiry has been prepared. If your email client opened, please send the draft
                email. If not, please email us directly.
              </div>
            )}

            {status === 'nobackend' && (
              <div
                role="alert"
                style={{
                  background: 'rgba(123,108,246,0.08)',
                  border: '1px solid rgba(123,108,246,0.25)',
                  borderRadius: '10px',
                  padding: '1.25rem 1.5rem',
                  marginBottom: '1.5rem',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.9rem',
                  color: '#A5A7B0',
                  lineHeight: 1.6,
                }}
              >
                No email address is configured yet. To enable the contact form, add your email
                to <code style={{ color: '#58BFFF' }}>src/config/brand.ts</code>. See the README
                for instructions on connecting a backend form service.
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Project enquiry form"
              style={{
                background: '#111319',
                border: '1px solid #1E2130',
                borderRadius: '14px',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              {/* Name + Email */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,180px),1fr))',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <label htmlFor="contact-name" style={labelStyle}>
                    Name <span aria-hidden="true" style={{ color: '#58BFFF' }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    aria-invalid={!!errors.name}
                    placeholder="Your name"
                    style={inputStyle(errors.name)}
                    onFocus={(e) => { e.target.style.borderColor = '#58BFFF44'; }}
                    onBlur={(e) => { e.target.style.borderColor = errors.name ? '#ef4444' : '#1E2130'; }}
                  />
                  {errors.name && (
                    <span id="name-error" role="alert" style={errorStyle}>{errors.name}</span>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-email" style={labelStyle}>
                    Email <span aria-hidden="true" style={{ color: '#58BFFF' }}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    aria-invalid={!!errors.email}
                    placeholder="you@example.com"
                    style={inputStyle(errors.email)}
                    onFocus={(e) => { e.target.style.borderColor = '#58BFFF44'; }}
                    onBlur={(e) => { e.target.style.borderColor = errors.email ? '#ef4444' : '#1E2130'; }}
                  />
                  {errors.email && (
                    <span id="email-error" role="alert" style={errorStyle}>{errors.email}</span>
                  )}
                </div>
              </div>

              {/* Organisation */}
              <div>
                <label htmlFor="contact-organization" style={labelStyle}>
                  Organisation or Venue
                </label>
                <input
                  id="contact-organization"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  value={form.organization}
                  onChange={handleChange}
                  placeholder="Café, university, company…"
                  style={inputStyle()}
                  onFocus={(e) => { e.target.style.borderColor = '#58BFFF44'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#1E2130'; }}
                />
              </div>

              {/* Project type */}
              <div>
                <label htmlFor="contact-projectType" style={labelStyle}>
                  Project Type
                </label>
                <select
                  id="contact-projectType"
                  name="projectType"
                  value={form.projectType}
                  onChange={handleChange}
                  style={{ ...inputStyle(), cursor: 'pointer' }}
                  onFocus={(e) => { e.target.style.borderColor = '#58BFFF44'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#1E2130'; }}
                >
                  <option value="">Select a project type…</option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Date + Budget */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,180px),1fr))',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <label htmlFor="contact-eventDate" style={labelStyle}>
                    Expected Event Date <span style={{ color: '#A5A7B0', textTransform: 'none', letterSpacing: 0, fontSize: '0.72rem' }}>(optional)</span>
                  </label>
                  <input
                    id="contact-eventDate"
                    name="eventDate"
                    type="date"
                    value={form.eventDate}
                    onChange={handleChange}
                    style={{ ...inputStyle(), colorScheme: 'dark' }}
                    onFocus={(e) => { e.target.style.borderColor = '#58BFFF44'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#1E2130'; }}
                  />
                </div>
                <div>
                  <label htmlFor="contact-budget" style={labelStyle}>
                    Estimated Budget <span style={{ color: '#A5A7B0', textTransform: 'none', letterSpacing: 0, fontSize: '0.72rem' }}>(optional)</span>
                  </label>
                  <input
                    id="contact-budget"
                    name="budget"
                    type="text"
                    value={form.budget}
                    onChange={handleChange}
                    placeholder="e.g. ₹50,000 or 'Flexible'"
                    style={inputStyle()}
                    onFocus={(e) => { e.target.style.borderColor = '#58BFFF44'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#1E2130'; }}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" style={labelStyle}>
                  Message <span aria-hidden="true" style={{ color: '#58BFFF' }}>*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-required="true"
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  aria-invalid={!!errors.message}
                  placeholder="Tell us about your venue, event, or idea…"
                  style={{ ...inputStyle(errors.message), resize: 'vertical', minHeight: '120px' }}
                  onFocus={(e) => { e.target.style.borderColor = '#58BFFF44'; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.message ? '#ef4444' : '#1E2130'; }}
                />
                {errors.message && (
                  <span id="message-error" role="alert" style={errorStyle}>{errors.message}</span>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                id="contact-submit"
                className="btn-primary"
                style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
              >
                Send Enquiry
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
