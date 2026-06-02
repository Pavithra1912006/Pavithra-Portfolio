import styles from './About.module.css';
import profilePhoto from '../../assets/pavi-port.jpg';

export default function About() {
  return (
    <section id="about" className={`section ${styles.s}`}>
      <div className="container">
        <div className={styles.grid}>
          <div className={`${styles.imgSide} anim-l`}>
            <div className={styles.imgWrap}>
              <div className={styles.imgBg} />
              <img src={profilePhoto} alt="Pavithra B" className={styles.img} />
              <div className={styles.imgOverlay} />
              <div className={styles.imgTag}>CSE Student</div>
            </div>
          </div>

          <div className={`${styles.textSide} anim-r`}>
            <p className="sec-label">About Me</p>
            <h2 className={styles.title}>ABOUT <span className={styles.neon}>ME</span></h2>

            <p className={styles.desc}>
              I am a passionate Computer Science student focused on software development,
              problem-solving, and creating scalable web applications. I enjoy learning
              new technologies and building impactful projects.
            </p>

            {/* Education card */}
            <div className={`glass ${styles.eduCard}`}>
              <div className={styles.eduIcon}>🎓</div>
              <div className={styles.eduInfo}>
                <h3 className={styles.eduCollege}>Sri Eshwar College of Engineering</h3>
                <p className={styles.eduDeg}>B.E Computer Science and Engineering</p>
                <div className={styles.eduMeta}>
                  <span className={styles.eduBadge}>CGPA: 8.04</span>
                  <span className={styles.eduBadge}>Batch: 2024–2028</span>
                </div>
              </div>
            </div>

            <div className={styles.infoGrid}>
              {[['Name','Pavithra B'],['College','Sri Eshwar College of Engg.'],['Email','pavithra.b2024cse@sece.ac.in'],['Status','Open to Opportunities']].map(([k,v]) => (
                <div key={k} className={styles.infoItem}>
                  <span className={styles.infoK}>{k}</span>
                  <span className={styles.infoV}>{v}</span>
                </div>
              ))}
            </div>

            <div className={styles.actions}>
              <a href="mailto:pavithra.b2024cse@sece.ac.in" className="btn-solid" data-cursor>Hire Me</a>
              <a href="/Pavithra_Resume.pdf" download="Pavithra_Resume.pdf" className="btn-neon" data-cursor>⬇ Download CV</a>
            </div>
          </div>
        </div>

        <div className={styles.statsRow}>
          {[['2+','Projects Built'],['125+','LeetCode Problems'],['1435+','SkillRack Problems'],['8.04','CGPA']].map(([n,l],i) => (
            <div key={l} className={`${styles.statCard} anim`} style={{transitionDelay:`${i*0.1}s`}}>
              <span className={styles.statN}>{n}</span>
              <span className={styles.statL}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
