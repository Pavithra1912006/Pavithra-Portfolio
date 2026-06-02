import { useState } from 'react';
import styles from './Contact.module.css';

const INIT = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (form.message.trim().length < 10) e.message = 'Min 10 characters';
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('loading');
    setTimeout(() => { setStatus('success'); setForm(INIT); setTimeout(() => setStatus('idle'), 5000); }, 1500);
  };

  return (
    <section id="contact" className={`section ${styles.s}`}>
      <div className={styles.bgText} aria-hidden="true">CONTACT</div>
      <div className="container">
        <p className="sec-label">Get In Touch</p>
        <h2 className="neon-h">CONTACT ME</h2>

        <div className={styles.grid}>
          {/* Info */}
          <div className={`${styles.info} anim-l`}>
            <p className={styles.infoText}>
              I'm currently open to internship opportunities and freelance projects.
              Feel free to reach out — I'd love to connect and discuss how we can work together!
            </p>

            <div className={styles.contactList}>
              {[
                { icon: '📞', label: 'Phone', val: '+91 7397557433', href: 'tel:+917397557433' },
                { icon: '📧', label: 'Email', val: 'pavithra.b2024cse@sece.ac.in', href: 'mailto:pavithra.b2024cse@sece.ac.in' },
                { icon: '🎓', label: 'College', val: 'Sri Eshwar College of Engineering', href: '#' },
                { icon: '📍', label: 'Location', val: 'Tamil Nadu, India', href: '#' },
              ].map(({ icon, label, val, href }) => (
                <a key={label} href={href} className={styles.contactItem} data-cursor>
                  <span className={styles.cIcon}>{icon}</span>
                  <div>
                    <span className={styles.cLabel}>{label}</span>
                    <span className={styles.cVal}>{val}</span>
                  </div>
                </a>
              ))}
            </div>

            <div className={styles.available}>
              <span className={styles.availDot} />
              Open to Internship & Full-time Roles
            </div>

            {/* Social links */}
            <div className={styles.socials}>
              {[
                { label: 'GitHub', href: 'https://github.com/Pavithra1912006' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pavithrabala19' },
                { label: 'LeetCode', href: 'https://leetcode.com/u/pavithra_B_19_10/' },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  className={styles.socialBtn} data-cursor>{s.label}</a>
              ))}
            </div>
          </div>

          {/* Form */}
          <form className={`glass ${styles.form} anim-r`} onSubmit={handleSubmit} noValidate>
            <div className={styles.formTL} /><div className={styles.formBR} />

            {status === 'success' && (
              <div className={styles.success} role="alert">
                ✓ Message sent! I'll get back to you soon.
              </div>
            )}

            <Field label="Name" name="name" value={form.name} onChange={handleChange}
              error={errors.name} placeholder="Your full name" />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange}
              error={errors.email} placeholder="your@email.com" />
            <Field label="Message" name="message" as="textarea" value={form.message}
              onChange={handleChange} error={errors.message}
              placeholder="Tell me about your project or opportunity..." rows={5} />

            <button type="submit" className={`btn-solid ${styles.submit}`}
              disabled={status === 'loading'} data-cursor>
              {status === 'loading' ? '⏳ Sending...' : '🚀 Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', as, value, onChange, error, placeholder, rows }) {
  const Tag = as || 'input';
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={name}>{label}</label>
      <Tag id={name} name={name} type={as ? undefined : type} value={value}
        onChange={onChange} placeholder={placeholder} rows={rows}
        className={`${styles.input} ${error ? styles.inputErr : ''}`}
        aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} />
      {error && <span id={`${name}-err`} className={styles.error} role="alert">{error}</span>}
    </div>
  );
}
