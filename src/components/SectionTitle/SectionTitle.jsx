import Reveal from '../Reveal/Reveal';
import styles from './SectionTitle.module.css';

/**
 * Section heading: numbered mono eyebrow, display title, optional lede.
 * `title` may contain JSX (e.g. a <span className="serif"> accent word).
 */
const SectionTitle = ({ index, eyebrow, title, lede, id, align = 'left' }) => (
    <Reveal group staggerBy={0.1} className={`${styles.wrapper} ${align === 'center' ? styles.center : ''}`}>
        <Reveal.Item as="p" className={styles.eyebrow}>
            {index && <span className={styles.index}>{index}</span>}
            <span className={styles.rule} aria-hidden="true" />
            {eyebrow}
        </Reveal.Item>
        <Reveal.Item as="h2" id={id} className={styles.title}>
            {title}
        </Reveal.Item>
        {lede && (
            <Reveal.Item as="p" className={styles.lede}>
                {lede}
            </Reveal.Item>
        )}
    </Reveal>
);

export default SectionTitle;
