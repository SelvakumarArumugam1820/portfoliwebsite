import { Users, CalendarDays, FileText, ShoppingBag, Receipt, BarChart3, Check } from 'lucide-react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Reveal from '../../components/Reveal/Reveal';
import { projectsData } from '../../data/projectsData';
import styles from './Projects.module.css';

const moduleIcons = {
    Customers: Users,
    Bookings: CalendarDays,
    Quotations: FileText,
    Orders: ShoppingBag,
    Invoices: Receipt,
    Reports: BarChart3,
};

// Cursor-following spotlight: writes CSS vars, no React state.
const trackPointer = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

const PhoneMock = ({ modules }) => (
    <div className={styles.phone} aria-hidden="true">
        <div className={styles.phoneNotch} />
        <div className={styles.phoneScreen}>
            <div className={styles.appBar}>
                <span className={styles.appDot} />
                <span>StudioMart</span>
            </div>
            <ul className={styles.moduleList}>
                {modules.map((m) => {
                    const Icon = moduleIcons[m] ?? FileText;
                    return (
                        <li key={m}>
                            <span className={styles.moduleIcon}><Icon /></span>
                            {m}
                        </li>
                    );
                })}
            </ul>
        </div>
    </div>
);

const ProjectBody = ({ project, index }) => (
    <div className={styles.body}>
        <div className={styles.topline}>
            <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
            <span className={styles.context}>{project.context}</span>
        </div>

        <p className={styles.category}>{project.category}</p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.role}>
            Role · <span>{project.role}</span>
        </p>
        <p className={styles.desc}>{project.description}</p>

        <ul className={styles.highlights}>
            {project.highlights.map((h) => (
                <li key={h}>
                    <Check aria-hidden="true" />
                    {h}
                </li>
            ))}
        </ul>

        <div className={styles.footer}>
            <ul className={styles.stack} aria-label="Technologies used">
                {project.stack.map((t) => (
                    <li key={t} className="chip">{t}</li>
                ))}
            </ul>
            <p className={styles.metric}>
                <strong>{project.metric.value}</strong>
                <span>{project.metric.label}</span>
            </p>
        </div>
    </div>
);

const ProjectsSection = () => {
    const featured = projectsData.find((p) => p.featured);
    const rest = projectsData.filter((p) => !p.featured);

    return (
        <section className="section" id="projects" aria-labelledby="projects-title">
            <div className="container">
                <SectionTitle
                    id="projects-title"
                    index="04"
                    eyebrow="Selected work"
                    title={<>Projects with <span className="serif">real users</span>.</>}
                    lede="Production and academic work, with my role on each project and the scale it runs at."
                />

                <div className={styles.grid}>
                    {featured && (
                        <Reveal as="article" className={`${styles.card} ${styles.featured}`} onPointerMove={trackPointer}>
                            <ProjectBody project={featured} index={0} />
                            <div className={styles.visual}>
                                <PhoneMock modules={featured.modules} />
                            </div>
                        </Reveal>
                    )}

                    {rest.map((project, i) => (
                        <Reveal
                            as="article"
                            key={project.id}
                            delay={i * 0.1}
                            className={styles.card}
                            onPointerMove={trackPointer}
                        >
                            <ProjectBody project={project} index={i + 1} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
