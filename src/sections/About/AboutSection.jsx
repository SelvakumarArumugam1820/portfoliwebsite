import { Smartphone, Server, Monitor, Database } from 'lucide-react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Reveal from '../../components/Reveal/Reveal';
import { profileData } from '../../data/profileData';
import styles from './About.module.css';

const facts = [
    { label: 'Currently', value: `${profileData.currentRole}, ${profileData.currentCompany}` },
    { label: 'Experience', value: '1+ years (since May 2025)' },
    { label: 'Education', value: 'MCA, Anna University (2025)' },
    { label: 'Based in', value: 'Tiruchirappalli, Tamil Nadu' },
];

const focus = [
    {
        icon: Smartphone,
        title: 'Mobile apps',
        text: 'Cross-platform Flutter and Dart applications with responsive UI and REST API integration.',
    },
    {
        icon: Server,
        title: 'Backend & APIs',
        text: 'REST APIs and service layers on ASP.NET Core and .NET Web API, written in C#.',
    },
    {
        icon: Monitor,
        title: 'Web interfaces',
        text: 'Responsive React interfaces connected to .NET Web API back ends.',
    },
    {
        icon: Database,
        title: 'Data & performance',
        text: 'PostgreSQL and SQL Server data layers, with a focus on query optimization and performance.',
    },
];

const AboutSection = () => (
    <section className="section" id="about" aria-labelledby="about-title">
        <div className="container">
            <div className={styles.top}>
                <div>
                    <SectionTitle
                        id="about-title"
                        index="01"
                        eyebrow="About"
                        title={<>Building products that <span className="serif">hold up</span> in production.</>}
                    />
                    <Reveal group className={styles.copy}>
                        {profileData.summary.map((p) => (
                            <Reveal.Item as="p" key={p.slice(0, 24)}>{p}</Reveal.Item>
                        ))}
                    </Reveal>
                </div>

                <Reveal as="aside" delay={0.15} className={styles.facts} aria-label="Quick facts">
                    <p className={styles.factsHeading}>Quick facts</p>
                    <dl>
                        {facts.map((f) => (
                            <div key={f.label} className={styles.fact}>
                                <dt>{f.label}</dt>
                                <dd>{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </div>

            <Reveal group as="ul" staggerBy={0.1} className={styles.focusGrid}>
                {focus.map(({ icon: Icon, title, text }) => (
                    <Reveal.Item as="li" key={title} className={styles.focusCard}>
                        <span className={styles.focusIcon} aria-hidden="true"><Icon /></span>
                        <h3>{title}</h3>
                        <p>{text}</p>
                    </Reveal.Item>
                ))}
            </Reveal>
        </div>
    </section>
);

export default AboutSection;
