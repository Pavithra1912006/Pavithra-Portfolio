import styles from './Achievements.module.css';

const ITEMS = [
  { icon: '🏆', title: 'Smart India Hackathon 2025', sub: 'Shortlisted for First Round', desc: 'Selected among thousands of teams nationwide for the prestigious Smart India Hackathon 2025 first round.' },
  { icon: '💡', title: '125+ LeetCode Problems', sub: 'Competitive Programming', desc: 'Consistently solved 125+ algorithmic problems on LeetCode, strengthening DSA and problem-solving skills.' },
  { icon: '🎯', title: '1435+ SkillRack Problems', sub: 'Competitive Programming', desc: 'Solved over 1435 problems on SkillRack platform, earning 13 certificates and 470+ bronze achievements.' },
  { icon: '📜', title: '13 SkillRack Certificates', sub: 'Platform Achievements', desc: 'Earned 13 certificates on SkillRack across various programming domains and problem-solving categories.' },
  { icon: '⭐', title: '5 Star SQL Badge', sub: 'HackerRank Achievement', desc: 'Achieved 5-star rating in SQL on HackerRank, demonstrating strong database query and optimization skills.' },
];

export default function Achievements() {
  return (
    <section id="achievements" className={`section ${styles.s}`}>
      <div className="container">
        <p className="sec-label">Recognition</p>
        <h2 className="neon-h">ACHIEVEMENTS</h2>
        <div className={styles.grid}>
          {ITEMS.map((a, i) => (
            <div key={i} className={`glass ${styles.card} anim`} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className={styles.iconWrap}>
                <span className={styles.icon}>{a.icon}</span>
                <div className={styles.iconGlow} />
              </div>
              <div className={styles.body}>
                <span className={styles.sub}>{a.sub}</span>
                <h3 className={styles.title}>{a.title}</h3>
                <p className={styles.desc}>{a.desc}</p>
              </div>
              <div className={styles.corner} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
