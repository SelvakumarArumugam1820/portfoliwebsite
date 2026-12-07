import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Mail, Phone, MapPin, Copy, Check, Send, ArrowUpRight } from 'lucide-react';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Reveal from '../../components/Reveal/Reveal';
import { profileData } from '../../data/profileData';
import { openLinkedIn } from '../../utils/linkedinUtils';
import styles from './Contact.module.css';

// Web3Forms public access key (designed to be exposed client-side).
const WEB3FORMS_KEY = 'b467c9ab-6830-4eae-b869-021eaddea78e';
const EMPTY = { from_name: '', from_email: '', message: '' };

const Contact = () => {
    const [formData, setFormData] = useState(EMPTY);
    const [status, setStatus] = useState('idle'); // idle | sending | success | error
    const [copied, setCopied] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profileData.email);
            setCopied(true);
            toast.success('Email address copied');
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${profileData.email}`;
        }
    };

    const sendEmail = async (e) => {
        e.preventDefault();
        setStatus('sending');

        const body = new FormData();
        body.append('access_key', WEB3FORMS_KEY);
        body.append('name', formData.from_name.trim());
        body.append('email', formData.from_email.trim());
        body.append('message', formData.message.trim());
        body.append('subject', 'New Portfolio Message');
        body.append('from_name', 'Portfolio Contact Form');

        try {
            const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body });
            const data = await response.json();
            if (data.success) {
                setStatus('success');
                toast.success("Message sent. I'll get back to you soon.", { duration: 5000 });
                setFormData(EMPTY);
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                toast.error(data.message || 'The message could not be sent. Please try again.');
            }
        } catch {
            setStatus('error');
            toast.error('Network error. Please check your connection or email me directly.');
        }
    };

    return (
        <section className="section" id="contact" aria-labelledby="contact-title">
            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        background: 'var(--surface)',
                        color: 'var(--text)',
                        border: '1px solid var(--line-strong)',
                        fontFamily: 'var(--font-sans)',
                    },
                }}
            />
            <div className="container">
                <div className={styles.layout}>
                    <div>
                        <SectionTitle
                            id="contact-title"
                            index="06"
                            eyebrow="Contact"
                            title={<>Let&apos;s build something <span className="serif">reliable</span>.</>}
                            lede="I'm open to new opportunities and collaborations. Whether it's a role, a project or a question, my inbox is open."
                        />

                        <Reveal group as="ul" className={styles.channels}>
                            <Reveal.Item as="li" className={styles.channel}>
                                <span className={styles.channelIcon} aria-hidden="true"><Mail /></span>
                                <span className={styles.channelBody}>
                                    <small>Email</small>
                                    <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
                                </span>
                                <button
                                    type="button"
                                    className={styles.copy}
                                    onClick={copyEmail}
                                    aria-label="Copy email address"
                                >
                                    {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                                </button>
                            </Reveal.Item>
                            <Reveal.Item as="li" className={styles.channel}>
                                <span className={styles.channelIcon} aria-hidden="true"><Phone /></span>
                                <span className={styles.channelBody}>
                                    <small>Phone</small>
                                    <a href={profileData.phoneHref}>{profileData.phoneDisplay}</a>
                                </span>
                            </Reveal.Item>
                            <Reveal.Item as="li" className={styles.channel}>
                                <span className={styles.channelIcon} aria-hidden="true"><MapPin /></span>
                                <span className={styles.channelBody}>
                                    <small>Location</small>
                                    <span>{profileData.location}</span>
                                </span>
                            </Reveal.Item>
                        </Reveal>

                        <Reveal className={styles.profiles}>
                            <a
                                href={profileData.linkedin}
                                onClick={openLinkedIn}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.profileLink}
                            >
                                <FaLinkedinIn aria-hidden="true" /> LinkedIn <ArrowUpRight aria-hidden="true" />
                            </a>
                            <a
                                href={profileData.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.profileLink}
                            >
                                <FaGithub aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
                            </a>
                        </Reveal>
                    </div>

                    <Reveal delay={0.15} className={styles.formCard}>
                        <form onSubmit={sendEmail} className={styles.form} aria-describedby="form-status">
                            <h3 className={styles.formTitle}>Send a message</h3>
                            <div className={styles.field}>
                                <label htmlFor="user_name">Full name</label>
                                <input
                                    type="text"
                                    id="user_name"
                                    name="from_name"
                                    autoComplete="name"
                                    value={formData.from_name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    required
                                />
                            </div>
                            <div className={styles.field}>
                                <label htmlFor="user_email">Email address</label>
                                <input
                                    type="email"
                                    id="user_email"
                                    name="from_email"
                                    autoComplete="email"
                                    value={formData.from_email}
                                    onChange={handleChange}
                                    placeholder="you@company.com"
                                    required
                                />
                            </div>
                            <div className={styles.field}>
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell me about the role or project…"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className={`btn btn-primary ${styles.submit}`}
                            >
                                {status === 'sending' ? (
                                    <>
                                        <span className={styles.spinner} aria-hidden="true" /> Sending…
                                    </>
                                ) : status === 'success' ? (
                                    <>
                                        Message sent <Check aria-hidden="true" />
                                    </>
                                ) : (
                                    <>
                                        Send message <Send aria-hidden="true" />
                                    </>
                                )}
                            </button>
                            <p id="form-status" className="visually-hidden" aria-live="polite">
                                {status === 'success' && 'Your message was sent successfully.'}
                                {status === 'error' && 'Your message could not be sent.'}
                            </p>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default Contact;
