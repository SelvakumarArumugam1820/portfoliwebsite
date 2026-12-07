import { GraduationCap, BadgeCheck } from 'lucide-react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Reveal from '../../components/Reveal/Reveal';
import { educationData } from '../../data/educationData';
import { profileData } from '../../data/profileData';
import styles from './Education.module.css';

const EducationSection = () => (
    <section className="section" id="education" aria-labelledby="education-title">
        <div className="container">
            <SectionTitle
                id="education-title"
                index="05"
                eyebrow="Education & Certifications"
                title={<>Foundations and <span className="serif">ongoing</span> learning.</>}
            />

            <div className={styles.layout}>
                <Reveal group staggerBy={0.12} as="ul" className={styles.degrees}>
                    {educationData.map((ed) => (
                        <Reveal.Item as="li" key={ed.id} className={styles.degree}>
                            <div className={styles.degreeHead}>
                                <span className={styles.short}>{ed.short}</span>
                                <span className={styles.period}>{ed.period}</span>
                            </div>
                            <h3>{ed.degree}</h3>
                            <p className={styles.school}>
                                {ed.institution}
                                <span>{ed.university} · {ed.location}</span>
                            </p>
                            <p className={styles.score}>
                                <span>CGPA</span>
                                <strong>{ed.score}</strong>
                            </p>
                            <GraduationCap className={styles.watermark} aria-hidden="true" />
                        </Reveal.Item>
                    ))}
                </Reveal>

                <Reveal as="aside" delay={0.15} className={styles.certs} aria-labelledby="certs-title">
                    <h3 id="certs-title" className={styles.certsTitle}>Certifications</h3>
                    <ul>
                        {profileData.certifications.map((c) => (
                            <li key={c.name} className={styles.cert}>
                                <span className={styles.certIcon} aria-hidden="true"><BadgeCheck /></span>
                                <span>
                                    <strong>{c.name}</strong>
                                    <small>{c.issuer}</small>
                                </span>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </div>
    </section>
);

export default EducationSection;
