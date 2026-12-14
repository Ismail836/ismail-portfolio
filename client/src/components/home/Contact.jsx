import { useState } from 'react';

const CONTACT_EMAIL = 'MIsmail1571440@gmail.com';

function buildMailtoHref({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export default function Contact() {
  const [status, setStatus] = useState({ text: '', color: '' });
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const openMailClient = () => {
    window.location.href = buildMailtoHref(form);
    setStatus({
      text: `Opening your email client to message ${CONTACT_EMAIL}...`,
      color: 'var(--accent)',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ text: '', color: '' });
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });
      const contentType = res.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');

      // Static hosts (e.g. GitHub Pages) return 404/405 HTML for /api/contact
      if (!isJson && (res.status === 404 || res.status === 405)) {
        openMailClient();
        return;
      }

      const data = isJson ? await res.json() : {};
      if (!res.ok) throw new Error(data.error || 'Could not send message');
      setStatus({ text: 'Message sent — I will reply soon.', color: 'var(--accent)' });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      if (err instanceof TypeError) {
        openMailClient();
        return;
      }
      setStatus({ text: err.message, color: '#ff6b6b' });
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-header">
        <span className="eyebrow">Get In Touch</span>
        <h2>Reach out for collaborations, product work, and new ideas.</h2>
      </div>
      <div className="contact-grid">
        <div className="glass-card contact-summary">
          <p>
            I build modern web apps, Java software, and game-driven interaction experiences. Open for internships, product work, and development partnerships.
          </p>
          <ul>
            <li>Web development with polished, responsive interfaces</li>
            <li>Java project engineering for backend, desktop, and service systems</li>
            <li>Game development with engaging interaction logic</li>
          </ul>
          <p style={{ marginTop: '1rem', color: 'var(--accent)' }}>
            Email:{' '}
            <a href="mailto:MIsmail1571440@gmail.com" style={{ color: 'inherit', textDecoration: 'underline' }}>
              MIsmail1571440@gmail.com
            </a>
          </p>
        </div>
        <form className="glass-card contact-form" onSubmit={handleSubmit}>
          <label>
            <span>Name</span>
            <input type="text" name="name" required placeholder="Your name" value={form.name} onChange={handleChange} />
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" required placeholder="you@example.com" value={form.email} onChange={handleChange} />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows={5} required placeholder="Tell me about your next project" value={form.message} onChange={handleChange} />
          </label>
          <button type="submit" className="button button-primary">Send message</button>
          <p className="form-status" style={{ color: status.color }}>{status.text}</p>
        </form>
      </div>
    </section>
  );
}
