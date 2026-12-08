import React, { useState } from 'react';
import Head from '@/components/Head';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import styles from '@/styles/contacts.module.css';
import { MoveUpRight } from 'lucide-react';

const contactEmail = 'gianlucarainis@gianlucarainis.com';
const contactLinks = [
    { label: 'Email', value: contactEmail, href: `mailto:${contactEmail}`, external: false },
    { label: 'GitHub', value: 'github.com/gianluca-rainis', href: 'https://github.com/gianluca-rainis', external: true },
    { label: 'LinkedIn', value: 'linkedin.com/in/gianluca-rainis', href: 'https://www.linkedin.com/in/gianluca-rainis/', external: true },
    { label: 'Website', value: 'gianlucarainis.com', href: 'https://www.gianlucarainis.com', external: true }
];

export async function getStaticProps() {
    return {
        props: {
            pageTitle: 'Contacts'
        }
    };
}

export default function Contacts({ pageTitle }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formStatus, setFormStatus] = useState({ text: '', isError: false });
    const [emailCopied, setEmailCopied] = useState(false);

    async function handleContactSubmit(event) {
        event.preventDefault();
        setIsSubmitting(true);
        setFormStatus({ text: '', isError: false });

        const form = event.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    senderName: formData.get('senderName'),
                    replyEmail: formData.get('replyEmail'),
                    subject: formData.get('subject'),
                    message: formData.get('message')
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Unable to send your message.');
            }

            form.reset();
            setFormStatus({ text: 'Your message has been sent. Thank you!', isError: false });
        } catch (error) {
            setFormStatus({ text: error.message || 'Unable to send your message. Please try again.', isError: true });
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleCopyEmail() {
        try {
            await navigator.clipboard.writeText(contactEmail);
            setEmailCopied(true);
            window.setTimeout(() => setEmailCopied(false), 2000);
        } catch {
            setFormStatus({ text: 'Unable to copy the email. Please copy it manually.', isError: true });
        }
    }

    return (
        <>
            <Head pageTitle={pageTitle} />

            <Nav />

            <main className={styles.contacts}>
                <header className={styles.header}>
                    <div className={styles.headerTitle}>
                        <p className={styles.pageEyebrow}>03 / Get in touch</p>
                        <h1>Contacts</h1>
                    </div>
                    <span className={styles.headerIndex}>GR / 03</span>
                </header>

                <section className={styles.content} aria-label='Contact options'>
                    <div className={styles.info}>
                        <p className={styles.sectionEyebrow}>Direct</p>
                        
                        <h2>Reach out</h2>
                        <p className={styles.intro}>
                            Questions about a project, feedback or an idea to build together? Use the form or any of the links below.
                        </p>

                        <ul className={styles.contactList}>
                            {contactLinks.map((contact) => (
                                <li key={contact.label}>
                                    <a
                                        href={contact.href}
                                        className={styles.contactRow}
                                        aria-label={`${contact.label}: ${contact.value}`}
                                        {...(contact.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    >
                                        <span className={styles.contactLabel}>{contact.label}</span>
                                        <span className={styles.contactValue}>{contact.value}</span>
                                        <MoveUpRight className={styles.arrowIcon} />
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <button className={styles.copyButton} type='button' onClick={handleCopyEmail}>
                            {emailCopied ? 'Email copied!' : 'Copy email address'}
                        </button>
                    </div>

                    <div className={styles.formPanel}>
                        <p className={styles.sectionEyebrow}>Message</p>
                        <h2>Send a message</h2>

                        <form className={styles.contactForm} onSubmit={handleContactSubmit}>
                            <label>
                                Name <span>(optional)</span>
                                <input type='text' name='senderName' autoComplete='name' maxLength='100' />
                            </label>
                            <label>
                                Reply email <span>(optional)</span>
                                <input type='email' name='replyEmail' autoComplete='email' maxLength='254' />
                            </label>
                            <label>
                                Subject
                                <input type='text' name='subject' required maxLength='500' />
                            </label>
                            <label>
                                Message
                                <textarea name='message' required rows='7' maxLength='10000' />
                            </label>
                            <button className={styles.submitButton} type='submit' disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Send message'}
                            </button>
                            {formStatus.text && (
                                <p className={`${styles.formStatus} ${formStatus.isError ? styles.formStatusError : ''}`} role='status' aria-live='polite'>
                                    {formStatus.text}
                                </p>
                            )}
                        </form>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
