import styles from './Certifications.module.css';

const CERTS = [
  { title: 'Mastering Data Structures & Algorithms in C & C++', issuer: 'Udemy', icon: '🧮', color: '#a435f0' },
  { title: 'Diploma in Python', issuer: 'Online Platform', icon: '🐍', color: '#3776ab' },
  { title: 'Java Programming', issuer: 'Udemy', icon: '📚', color: '#a435f0' },
  { title: 'Java Programming', issuer: 'SoloLearn', icon: '🔖', color: '#149dff' },
  { title: 'CSS', issuer: 'HackerRank', icon: '🎨', color: '#00ea64' },
  { title: 'Python', issuer: 'HackerRank', icon: '🐍', color: '#00ea64' },
  { title: 'SQL', issuer: 'HackerRank', icon: '🗄️', color: '#00ea64' },
  { title: 'C Programming', issuer: 'SoloLearn', icon: '⚙️', color: '#149dff' },
];

export default function Certifications() {
  return (
    <section id="certifications" className={`section ${styles.s}`}>
      <div className="container">
        <p className="sec-label">Credentials</p>
        <h2 className="neon-h">CERTIFICATIONS</h2>
        <div className={styles.grid}>
          {CERTS.map((c, i) => (
            <div key={i} className={`glass ${styles.card} anim`} style={{ transitionDelay: `${i * 0.07}s`, '--cc': c.color }}>
              <div className={styles.cardTop}>
                <span className={styles.icon}>{c.icon}</span>
                <span className={styles.num}>0{i + 1}</span>
              </div>
              <div className={styles.body}>
                <span className={styles.issuer} style={{ color: c.color }}>{c.issuer}</span>
                <h3 className={styles.title}>{c.title}</h3>
              </div>
              <div className={styles.footer}>
                <span className={styles.badge} style={{ color: c.color, background: `${c.color}15`, borderColor: `${c.color}30` }}>✓ Certified</span>
                <span className={styles.arrow}>→</span>
              </div>
              <div className={styles.glow} style={{ background: c.color }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
