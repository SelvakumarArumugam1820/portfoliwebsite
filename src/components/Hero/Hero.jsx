import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { SiFlutter } from 'react-icons/si';
import portrait from '../../assets/selva_prof.jpg';
import { profileData } from '../../data/profileData';
import { openLinkedIn } from '../../utils/linkedinUtils';
import { EASE } from '../../animations/framerConfig';
import CountUp from './CountUp';
import styles from './Hero.module.css';

const intro = {
    hidden: { opacity: 0, y: 18 },
    show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.35 + i * 0.08 } }),
};

const line = {
    hidden: { y: '110%' },
    show: (i = 0) => ({ y: '0%', transition: { duration: 1, ease: EASE, delay: 0.1 + i * 0.1 } }),
};

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const portraitY = useTransform(scrollYProgress, [0, 1], [0, 40]);

    const [first, last] = profileData.name.split(' ');

    return (
        <section ref={ref} className={styles.hero} id="home" aria-labelledby="hero-title">
            <div className={styles.backdrop} aria-hidden="true" />

            <div className={`container ${styles.layout}`}>
                <div className={styles.copy}>
                    <motion.p className={styles.status} variants={intro} custom={0} initial="hidden" animate="show">
                        <span className={styles.statusDot} aria-hidden="true" />
                        {profileData.currentRole} at {profileData.currentCompany}
                    </motion.p>

                    <h1 id="hero-title" className={styles.name}>
                        <span className={styles.mask}>
                            <motion.span className={styles.line} variants={line} custom={0} initial="hidden" animate="show">
                                {first}
                            </motion.span>
                        </span>
                        <span className={styles.mask}>
                            <motion.span className={styles.line} variants={line} custom={1} initial="hidden" animate="show">
                                {last}
                                <span className={styles.period}>.</span>
                            </motion.span>
                        </span>
                    </h1>

                    <motion.p className={styles.title} variants={intro} custom={1} initial="hidden" animate="show">
                        Full-Stack <span className="serif">Mobile</span> Developer
                    </motion.p>

                    <motion.p className={styles.intro} variants={intro} custom={2} initial="hidden" animate="show">
                        {profileData.heroIntro}
                    </motion.p>

                    <motion.ul
                        className={styles.stackList}
                        aria-label="Core technologies"
                        variants={intro}
                        custom={2.5}
                        initial="hidden"
                        animate="show"
                    >
                        {profileData.coreStack.map((t) => (
                            <li key={t}>{t}</li>
                        ))}
                    </motion.ul>

                    <motion.div className={styles.ctas} variants={intro} custom={3} initial="hidden" animate="show">
                        <a href="#projects" className="btn btn-primary">
                            View Projects <ArrowUpRight aria-hidden="true" />
                        </a>
                        <a
                            href={profileData.resume}
                            download={profileData.resumeFileName}
                            className="btn btn-ghost"
                            data-testid="hero-resume"
                        >
                            Download Resume <Download aria-hidden="true" />
                        </a>
                    </motion.div>

                    <motion.div className={styles.meta} variants={intro} custom={4} initial="hidden" animate="show">
                        <div className={styles.socials}>
                            <a
                                href={profileData.linkedin}
                                onClick={openLinkedIn}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="icon-btn"
                                aria-label="LinkedIn profile"
                            >
                                <FaLinkedinIn aria-hidden="true" />
                            </a>
                            <a
                                href={profileData.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="icon-btn"
                                aria-label="GitHub profile"
                            >
                                <FaGithub aria-hidden="true" />
                            </a>
                            <a href={`mailto:${profileData.email}`} className="icon-btn" aria-label="Send an email">
                                <Mail aria-hidden="true" />
                            </a>
                        </div>
                        <span className={styles.location}>
                            <MapPin aria-hidden="true" /> Tiruchirappalli, India
                        </span>
                    </motion.div>
                </div>

                <motion.div className={styles.visual} style={{ y: portraitY }}>
                    <motion.div
                        className={styles.frame}
                        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                        transition={{ duration: 1.3, ease: EASE, delay: 0.2 }}
                    >
                        <motion.img
                            src={portrait}
                            alt="Portrait of Selvakumar Arumugam, Full-Stack Mobile Developer"
                            width="1086"
                            height="1448"
                            fetchPriority="high"
                            decoding="async"
                            className={styles.portrait}
                            initial={{ scale: 1.12 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
                        />
                    </motion.div>

                    <motion.div
                        className={`${styles.badge} ${styles.badgeTop}`}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
                    >
                        <span className={styles.badgeIcon} aria-hidden="true"><SiFlutter /></span>
                        <span>
                            <strong>Flutter-first</strong>
                            <small>Mobile · .NET · React</small>
                        </span>
                    </motion.div>

                    <motion.div
                        className={`${styles.badge} ${styles.badgeBottom}`}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 1.25 }}
                    >
                        <span className={styles.badgeMetric}>2,500+</span>
                        <span>
                            <strong>users in production</strong>
                            <small>StudioMart 2.0</small>
                        </span>
                    </motion.div>
                </motion.div>
            </div>

            <div className={`container ${styles.statsWrap}`}>
                <motion.dl
                    className={styles.stats}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.8 }}
                >
                    {profileData.stats.map((s) => (
                        <div key={s.label} className={styles.stat}>
                            <dt className={styles.statLabel}>{s.label}</dt>
                            <dd className={styles.statValue}>
                                <CountUp value={s.value} suffix={s.suffix} />
                            </dd>
                        </div>
                    ))}
                </motion.dl>
            </div>

        </section>
    );
};

export default Hero;
