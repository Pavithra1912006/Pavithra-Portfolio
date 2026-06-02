import styles from './CodingProfiles.module.css';

const PROFILES = [
  { platform:'LeetCode', handle:'pavithrab', href:'https://leetcode.com/u/pavithra_B_19_10/', color:'#ffa116', icon:'🧩',
    stats:[['125+','Problems Solved'],['633,679','Global Rank'],['Easy+Med','Focus']],
    desc:'Consistently solving algorithmic problems with focus on DSA fundamentals and data structures.' },
  { platform:'HackerRank', handle:'pavithrab', href:'https://www.hackerrank.com/profile/pavithra_b1910', color:'#00ea64', icon:'⭐',
    stats:[['50+','Problems Solved'],['5 Star','SQL Badge'],['Gold','Rank']],
    desc:'Achieved 5-star SQL badge and gold rank through consistent problem solving.' },
  { platform:'CodeChef', handle:'pavithrab', href:'https://www.codechef.com/users/pavithrab_19', color:'#b97a57', icon:'👨‍🍳',
    stats:[['50+','Problems Solved'],['64,083','Global Rank'],['Active','Contests']],
    desc:'Active competitive programmer participating in monthly CodeChef contests.' },
  { platform:'SkillRack', handle:'pavithrab', href:'http://www.skillrack.com/profile/515018/d817592a2425c3fa62a5c2319c49363dd228020f ', color:'#39ff14', icon:'🎯',
    stats:[['1435+','Problems Solved'],['13','Certificates'],['470+','Bronze Achievements']],
    desc:'Top performer with 1435+ problems solved, 13 certificates, and 470+ bronze achievements.' },
];

export default function CodingProfiles() {
  return (
    <section id="coding" className={`section ${styles.s}`}>
      <div className="container">
        <p className="sec-label">Competitive Programming</p>
        <h2 className="neon-h">CODING PROFILES</h2>
        <div className={styles.grid}>
          {PROFILES.map((p, i) => (
            <a key={i} href={p.href} target="_blank" rel="noreferrer"
              className={`glass ${styles.card} anim`}
              style={{ transitionDelay:`${i*0.1}s`, '--pc':p.color }}
              data-cursor>
              <div className={styles.top}>
                <div className={styles.platformRow}>
                  <span className={styles.pIcon}>{p.icon}</span>
                  <h3 className={styles.platform}>{p.platform}</h3>
                </div>
                <span className={styles.dot} style={{ background:p.color, boxShadow:`0 0 8px ${p.color}` }} />
              </div>
              <div className={styles.body}>
                <p className={styles.handle} style={{ color:p.color }}>@{p.handle}</p>
                <p className={styles.desc}>{p.desc}</p>
              </div>
              <div className={styles.statsRow}>
                {p.stats.map(([v,l]) => (
                  <div key={l} className={styles.stat}>
                    <span className={styles.statV} style={{ color:p.color }}>{v}</span>
                    <span className={styles.statL}>{l}</span>
                  </div>
                ))}
              </div>
              <div className={styles.footer}>
                <span className={styles.visit}>Visit Profile →</span>
              </div>
              <div className={styles.glow} style={{ background:p.color }} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
