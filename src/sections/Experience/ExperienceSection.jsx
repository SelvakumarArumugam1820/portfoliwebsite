import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Reveal from '../../components/Reveal/Reveal';
import { experienceData } from '../../data/experienceData';
import styles from './Experience.module.css';

const ExperienceSection = () => {
    const listRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });

    return (
        <section className="section" id="experience" aria-labelledby="experience-title">
            <div className="container">
                <SectionTitle
                    id="experience-title"
                    index="03"
                    eyebrow="Experience"
                    title={<>Where I&apos;ve been <span className="serif">building</span>.</>}
                />

                <div ref={listRef} className={styles.timeline}>
                    <span className={styles.rail} aria-hidden="true">
                        <motion.span className={styles.railFill} style={{ scaleY: scrollYProgress }} />
                    </span>

                    <ol className={styles.list}>
                    {experienceData.map((job) => (
                        <Reveal as="li" key={job.id} className={styles.item}>
                            <span className={`${styles.node} ${job.isCurrent ? styles.nodeCurrent : ''}`} aria-hidden="true" />

                            <div className={styles.when}>
                                <p className={styles.period}>{job.period}</p>
                                <p className={styles.metaLine}>
                                    <MapPin aria-hidden="true" /> {job.location}
                                </p>
                                <span className={`${styles.type} ${job.isCurrent ? styles.typeCurrent : ''}`}>
                                    {job.isCurrent ? 'Current role' : job.type}
                                </span>
                            </div>

                            <article className={styles.card}>
                                <header className={styles.cardHead}>
                                    <h3>{job.role}</h3>
                                    {job.website ? (
                                        <a
                                            href={job.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.company}
                                        >
                                            {job.company} <ArrowUpRight aria-hidden="true" />
                                            <span className="visually-hidden">(opens in a new tab)</span>
                                        </a>
                                    ) : (
                                        <p className={styles.company}>{job.company}</p>
                                    )}
                                </header>

                                <ul className={styles.highlights}>
                                    {job.highlights.map((h) => (
                                        <li key={h}>{h}</li>
                                    ))}
                                </ul>

                                {job.projects.length > 0 && (
                                    <p className={styles.projects}>
                                        <span>Key projects</span>
                                        {job.projects.map((p) => (
                                            <a key={p} href="#projects" className={styles.projectLink}>{p}</a>
                                        ))}
                                    </p>
                                )}

                                <ul className={styles.stack} aria-label="Technologies used">
                                    {job.stack.map((t) => (
                                        <li key={t} className="chip">{t}</li>
                                    ))}
                                </ul>
                            </article>
                        </Reveal>
                    ))}
                    </ol>
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;
