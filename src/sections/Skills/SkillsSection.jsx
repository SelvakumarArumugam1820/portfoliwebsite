import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Reveal from '../../components/Reveal/Reveal';
import { skillGroups, concepts } from '../../data/skillsData';
import styles from './Skills.module.css';

const SkillsSection = () => (
    <section className="section" id="skills" aria-labelledby="skills-title">
        <div className="container">
            <SectionTitle
                id="skills-title"
                index="02"
                eyebrow="Skills"
                title={<>The stack I <span className="serif">ship</span> with.</>}
                lede="Flutter for mobile, C# and ASP.NET Core for services, React for the web, and PostgreSQL or SQL Server underneath. Highlighted items are my primary stack."
            />

            <Reveal group staggerBy={0.1} className={styles.grid}>
                {skillGroups.map((group, gi) => (
                    <Reveal.Item key={group.id} className={`${styles.card} ${gi === 0 ? styles.cardFeatured : ''}`}>
                        <header className={styles.cardHead}>
                            <span className={styles.cardIndex}>0{gi + 1}</span>
                            <div>
                                <h3>{group.title}</h3>
                                <p>{group.blurb}</p>
                            </div>
                        </header>
                        <ul className={styles.skills}>
                            {group.skills.map(({ name, icon: Icon, primary }) => (
                                <li key={name} className={`${styles.skill} ${primary ? styles.primary : ''}`}>
                                    <Icon aria-hidden="true" />
                                    <span>{name}</span>
                                </li>
                            ))}
                        </ul>
                    </Reveal.Item>
                ))}
            </Reveal>

            <Reveal className={styles.concepts}>
                <span className={styles.conceptsLabel}>Practices</span>
                <ul>
                    {concepts.map((c) => (
                        <li key={c} className="chip">{c}</li>
                    ))}
                </ul>
            </Reveal>
        </div>
    </section>
);

export default SkillsSection;
