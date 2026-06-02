import styles from './Internship.module.css';

const internships = [
  { num: '01', role: 'Frontend Developer Intern', company: 'TechNova Solutions', period: 'Jun 2023 – Aug 2023', type: 'Internship', desc: 'Built reusable React component library, improved page load speed by 35%, and collaborated with senior developers on a SaaS dashboard product.', skills: ['React', 'TypeScript', 'CSS Modules', 'Git'] },
  { num: '02', role: 'Web Development Intern', company: 'PixelCraft Studio', period: 'Dec 2022 – Feb 2023', type: 'Internship', desc: 'Developed responsive landing pages for 5+ client projects. Worked closely with UI/UX designers to implement pixel-perfect interfaces from Figma designs.', skills: ['HTML', 'CSS', 'JavaScript', 'Figma'] },
  { num: '03', role: 'React Developer Intern', company: 'StartupHub India', period: 'May 2022 – Jul 2022', type: 'Internship', desc: 'Contributed to the main product dashboard, built REST API integrations, and participated in daily agile standups and sprint planning sessions.', skills: ['React', 'Redux', 'REST APIs', 'Agile'] },
];

export default function Internship() {
  return (
    <section id="internship" className={`section ${styles.section}`}>
      <div className="container">
        <p className="sec-label">Career</p>
        <div className={styles.header}>
          <h2 className={styles.title}>EXPERIENCE /<br /><span className={styles.titleNeon}>INTERNSHIP</span></h2>
        </div>
        <div className={styles.list}>
          {internships.map((item, i) => (
            <div key={i} className={`${styles.item} anim`} style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className={styles.itemLeft}>
                <span className={styles.itemNum}>{item.num}</span>
                <span className={styles.itemPeriod}>{item.period}</span>
                <span className={styles.itemType}>{item.type}</span>
              </div>
              <div className={styles.itemRight}>
                <div className={styles.itemTop}>
                  <div>
                    <h3 className={styles.role}>{item.role}</h3>
                    <p className={styles.company}>{item.company}</p>
                  </div>
                  <div className={styles.neonBar} />
                </div>
                <p className={styles.desc}>{item.desc}</p>
                <div className={styles.tags}>{item.skills.map((s) => <span key={s} className={styles.tag}>{s}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
