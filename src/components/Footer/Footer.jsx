import { ArrowUp } from 'lucide-react';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { profileData } from '../../data/profileData';
import { navLinks } from '../../data/navigation';
import { openLinkedIn } from '../../utils/linkedinUtils';
import Reveal from '../Reveal/Reveal';
import styles from './Footer.module.css';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <Reveal className={styles.cta}>
                    <p className={styles.ctaEyebrow}>Have a role or project in mind?</p>
                    <a href={`mailto:${profileData.email}`} className={styles.ctaMail}>
                        Let&apos;s <span className="serif">talk</span>.
                    </a>
                </Reveal>

                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <p className={styles.name}>{profileData.name}</p>
                        <p className={styles.role}>{profileData.title} · Flutter · .NET · React</p>
                    </div>

                    <nav aria-label="Footer">
                        <ul className={styles.links}>
                            {navLinks.map((l) => (
                                <li key={l.id}>
                                    <a href={`#${l.id}`}>{l.name}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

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
                        <a href="#home" className="icon-btn" aria-label="Back to top">
                            <ArrowUp aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <p className={styles.legal}>
                    © {year} {profileData.name}. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
