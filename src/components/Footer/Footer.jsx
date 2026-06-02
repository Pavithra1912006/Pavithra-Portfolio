import styles from './Footer.module.css';

const NAV = [
  {l:'About',id:'about'},{l:'Skills',id:'skills'},{l:'Experience',id:'experience'},
  {l:'Projects',id:'projects'},{l:'Achievements',id:'achievements'},
  {l:'Certifications',id:'certifications'},{l:'Coding Profiles',id:'coding'},{l:'Contact',id:'contact'},
];

export default function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className={styles.footer}>
      {/* Thank You section */}
      <div className={styles.thankYou}>
        <div className={styles.tyGrid} />
        <div className={`${styles.tyC} ${styles.tl}`} /><div className={`${styles.tyC} ${styles.tr}`} />
        <div className={`${styles.tyC} ${styles.bl}`} /><div className={`${styles.tyC} ${styles.br}`} />
        <span className={`${styles.star} ${styles.s1}`}>✦</span>
        <span className={`${styles.star} ${styles.s2}`}>✦</span>
        <span className={`${styles.star} ${styles.s3}`}>★</span>

        <div className={styles.tyContent}>
          {/* <p className={styles.tyLabel}>// end_of_portfolio</p> */}
          <h2 className={styles.tyTitle}>THANK YOU</h2>
          <p className={styles.tySub}>For Your Attention</p>
          <p className={styles.tyDesc}>
            Let's build something amazing together. I'm open to internship opportunities,
            freelance projects, and full-time roles. Reach out anytime!
          </p>
          <div className={styles.tyActions}>
            <a href="mailto:pavithra.b2024cse@sece.ac.in" className="btn-solid" data-cursor>
              📧 Email Me
            </a>
            <a href="https://www.linkedin.com/in/pavithrabala19" target="_blank" rel="noreferrer" className="btn-neon" data-cursor>
              LinkedIn →
            </a>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className={styles.main}>
        <div className={`container ${styles.mainInner}`}>
          <div className={styles.brand}>
            <span className={styles.logo}>[PB]</span>
            <p className={styles.tagline}>Full Stack Developer | CSE Student<br />Sri Eshwar College of Engineering</p>
            <div className={styles.socials}>
              {[['GH','https://github.com'],['LI','https://linkedin.com'],['LC','https://leetcode.com']].map(([s,h]) => (
                <a key={s} href={h} target="_blank" rel="noreferrer" className={styles.soc} data-cursor>{s}</a>
              ))}
            </div>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Navigation</h4>
            <ul className={styles.linkList}>
              {NAV.map((n) => (
                <li key={n.id}>
                  <button className={styles.link} onClick={() => go(n.id)} data-cursor>
                    <span className={styles.arr}>→</span>{n.l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contact</h4>
            <ul className={styles.infoList}>
              {[
                ['Phone','+91 7397557433'],
                ['Email','pavithra.b2024cse@sece.ac.in'],
                ['College','Sri Eshwar College of Engg.'],
                ['Batch','2024–2028'],
                ['CGPA','8.04'],
              ].map(([k,v]) => (
                <li key={k} className={styles.infoRow}>
                  <span className={styles.infoK}>{k}</span>
                  <span className={styles.infoV}>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p className={styles.copy}>© 2026 Pavithra B. All Rights Reserved.</p>
            <button className={styles.backTop}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-cursor>
              ↑ Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
