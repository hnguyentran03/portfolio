import styles from "./About.module.css";
import skills from "../../data/skills.json";

import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <div className={styles.content}>
        <div className={styles.col}>
          <h2 className={styles.title}>About</h2>
          <div className={`${styles.aboutItems} ${styles.aboutItemText}`}>
            <p>
              Hello, I&apos;m <span className={styles.custom_bold}>Ben Nguyen</span>! I build software end to end, from APIs and front ends to the pipelines and tests that keep them working, and lately a lot of what I build involves games.
            </p>
            <p>
              At <span className={styles.custom_bold}>CACI</span>, where I’m a software quality engineer, I moved regression testing from manual to automated. I built the CI/CD pipeline that runs 200 smoke tests on every build, backed by a suite of 3,000+ Playwright tests, about 400 of which I wrote. I also write the Python interfaces that communicate with manufacturing equipment over TCP.
            </p>
            <p>
              In my free time I trained a reinforcement learning agent that beats bosses in Hollow Knight, wrote an NES emulator, and built a full-stack match tracker for Overwatch that reads scoreboards with a vision model. They’re all on this site.
            </p>
            <p>
              I studied computer science at <span className={styles.custom_bold}>Carnegie Mellon</span> with a concentration in security and privacy, and was a teaching assistant and review division lead for 15-112. Before CACI I interned twice at <span className={styles.custom_bold}>FPT Software</span> as an AI engineer, working on embedding models for retail search and LLM-powered applications.
            </p>
            <p>
              I’m most interested in software that has to behave reliably in the real world: autonomous systems, robotics and games.
            </p>
          </div>

          {/* <ul className={styles.aboutItems}>
                    <li className={styles.aboutItem}>
                        <img src={getImageUrl('about/cursorIcon.png')} alt='Cursor Icon'/>
                        <div className={styles.aboutItemText}>
                            <h3>Croaker</h3>
                            <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                            </p>
                        </div>
                    </li>
                    <li className={styles.aboutItem}>
                        <img src={getImageUrl('about/serverIcon.png')} alt='Server Icon'/>
                        <div className={styles.aboutItemText}>
                            <h3>Sobber</h3>
                            <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                            </p>
                        </div>
                    </li>
                    <li className={styles.aboutItem}>
                        <img src={getImageUrl('about/uiIcon.png')} alt='UI Icon'/>
                        <div className={styles.aboutItemText}>
                            <h3>Fired</h3>
                            <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                            </p>
                        </div>
                    </li>
                </ul> */}
        </div>
        <div className={styles.col}>
          <h2 className={styles.title}>Skills</h2>
          <div className={styles.skills}>
            {skills.map((skill, id) => {
              return (
                <div key={id} className={styles.skill}>
                  <div className={styles.skillImageContainer}>
                    <img src={getImageUrl(skill.imageSrc)} alt={skill.title} className={styles.skillImage}/>
                  </div>
                  <p>{skill.title}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
