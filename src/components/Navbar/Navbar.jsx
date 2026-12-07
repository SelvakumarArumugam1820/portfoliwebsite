import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { profileData } from '../../data/profileData';
import { navLinks } from '../../data/navigation';
import { openLinkedIn } from '../../utils/linkedinUtils';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { EASE } from '../../animations/framerConfig';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('home');
    const [open, setOpen] = useState(false);

    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Active section = the section crossing a band near the top of the viewport.
    useEffect(() => {
        const ids = ['home', ...navLinks.map((l) => l.id)];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-35% 0px -60% 0px' }
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        document.body.classList.toggle('menu-open', open);
        if (!open) return undefined;
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        const onResize = () => window.innerWidth > 960 && setOpen(false);
        window.addEventListener('keydown', onKey);
        window.addEventListener('resize', onResize);
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('resize', onResize);
        };
    }, [open]);

    const close = () => setOpen(false);

    return (
        <header className={`${styles.header} ${scrolled || open ? styles.scrolled : ''}`}>
            <span className={styles.progressTrack} aria-hidden="true">
                <motion.span className={styles.progress} style={{ scaleX: progress }} />
            </span>

            <nav className={`container ${styles.bar}`} aria-label="Primary">
                <a href="#home" className={styles.brand} onClick={close} aria-label="Selvakumar Arumugam, back to top">
                    {/* Same artwork as the browser-tab favicon (public/favicon.png) for consistent branding */}
                    <span className={styles.logo}>
                        <img src="/favicon.png" alt="" width="360" height="360" decoding="async" />
                    </span>
                    <span className={styles.brandText}>
                        <span className={styles.brandName}>Selvakumar Arumugam</span>
                        <span className={styles.brandRole}>{profileData.title}</span>
                    </span>
                </a>

                <ul className={styles.links}>
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                className={`${styles.link} ${active === link.id ? styles.active : ''}`}
                                aria-current={active === link.id ? 'true' : undefined}
                            >
                                {active === link.id && (
                                    <motion.span
                                        layoutId="nav-pill"
                                        className={styles.pill}
                                        transition={{ type: 'tween', duration: 0.45, ease: EASE }}
                                    />
                                )}
                                <span className={styles.linkText}>{link.name}</span>
                            </a>
                        </li>
                    ))}
                </ul>

                <div className={styles.actions}>
                    <ThemeToggle />
                    <a
                        href={profileData.resume}
                        download={profileData.resumeFileName}
                        className={styles.resumeBtn}
                        data-testid="nav-resume"
                    >
                        Resume <Download aria-hidden="true" />
                    </a>
                    <button
                        type="button"
                        className={styles.toggle}
                        onClick={() => setOpen((o) => !o)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                    >
                        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="mobile-menu"
                        className={styles.sheet}
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: EASE }}
                    >
                        <ul className={styles.sheetLinks}>
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.id}
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.45, ease: EASE, delay: 0.05 + i * 0.04 }}
                                >
                                    <a
                                        href={`#${link.id}`}
                                        onClick={close}
                                        className={`${styles.sheetLink} ${active === link.id ? styles.sheetActive : ''}`}
                                    >
                                        <span className={styles.sheetIndex}>0{i + 1}</span>
                                        {link.name}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                        <div className={styles.sheetFooter}>
                            <a
                                href={profileData.resume}
                                download={profileData.resumeFileName}
                                className="btn btn-primary"
                                onClick={close}
                            >
                                Download Resume <Download aria-hidden="true" />
                            </a>
                            <div className={styles.sheetSocials}>
                                <a
                                    href={profileData.linkedin}
                                    onClick={(e) => { openLinkedIn(e); close(); }}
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
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
