import { useEffect, useRef, useState } from 'react';
import styles from './Skills.module.css';

const CATS = [
  { label: 'Programming Languages', icon: '💻', skills: [{ n: 'C', l: 80 }, { n: 'C++', l: 82 }, { n: 'Python', l: 85 }, { n: 'Java', l: 78 }] },
  { label: 'Core Subjects', icon: '📚', skills: [{ n: 'Data Structures & Algorithms', l: 82 }, { n: 'Object-Oriented Programming', l: 88 }, { n: 'DBMS', l: 80 }, { n: 'Design & Analysis of Algorithms', l: 75 }] },
  { label: 'Frontend', icon: '🎨', skills: [{ n: 'HTML', l: 92 }, { n: 'CSS', l: 88 }, { n: 'JavaScript', l: 85 }, { n: 'React.js', l: 87 }, { n: 'Tailwind CSS', l: 84 }] },
  { label: 'Backend', icon: '⚙️', skills: [{ n: 'Django', l: 83 }, { n: 'Node.js', l: 80 }, { n: 'Express.js', l: 80 }, { n: 'REST APIs', l: 85 }] },
  { label: 'Databases', icon: '🗄️', skills: [{ n: 'MongoDB', l: 82 }, { n: 'MySQL', l: 80 }] },
  { label: 'Tools', icon: '🛠️', skills: [{ n: 'Git', l: 88 }, { n: 'GitHub', l: 88 }, { n: 'Postman', l: 80 }, { n: 'VS Code', l: 92 }, { n: 'Canva', l: 78 }, { n: 'Excel', l: 75 }, { n: 'PowerPoint', l: 75 }] },
  { label: 'Cloud', icon: '☁️', skills: [{ n: 'AWS EC2', l: 70 }, { n: 'AWS S3', l: 70 }] },
];

export default function Skills() {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setAnimate(true), { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className={`section ${styles.s}`} ref={ref}>
      <div className="container">
        <p className="sec-label">Tech Stack</p>
        <h2 className="neon-h">SKILLS</h2>
        <div className={styles.grid}>
          {CATS.map((cat, ci) => (
            <div key={cat.label} className={`glass ${styles.catCard} anim`} style={{ transitionDelay: `${ci * 0.08}s` }}>
              <div className={styles.catHeader}>
                <span className={styles.catIcon}>{cat.icon}</span>
                <h3 className={styles.catLabel}>{cat.label}</h3>
              </div>
              <div className={styles.skillList}>
                {cat.skills.map((sk) => (
                  <div key={sk.n} className={styles.skillItem}>
                    <div className={styles.skillTop}>
                      <span className={styles.skillName}>{sk.n}</span>
                      <span className={styles.skillPct}>{sk.l}%</span>
                    </div>
                    <div className={styles.track}>
                      <div className={styles.fill} style={{ width: animate ? `${sk.l}%` : '0%' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
