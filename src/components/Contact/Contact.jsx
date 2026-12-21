import React, { useState } from "react";

import styles from "./Contact.module.css";
import { getAssetUrl, RESUME_URL } from "../../utils";

const EMAIL = "gracphan@umich.edu";

const GitHubIcon = () => (
    <svg className={styles.icon} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
);

const ResumeIcon = () => (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
);

export const Contact = () => {
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard can be blocked (e.g. non-HTTPS); fall back to opening the mail app.
            window.location.href = `mailto:${EMAIL}`;
        }
    };

    return (
        <footer id="contact" className={styles.container}>
            <h2 className={styles.title}>Contact</h2>
            <p className={styles.subtitle}>Feel free to reach out!</p>

            <div className={styles.emailRow}>
                <a className={styles.email} href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <button type="button" className={styles.copyBtn} onClick={copyEmail}>
                    {copied ? "Copied!" : "Copy"}
                </button>
            </div>

            <ul className={styles.links}>
                <li>
                    <a className={styles.pill} href={`mailto:${EMAIL}`}>
                        <img src={getAssetUrl("contact/mail.png")} alt="" className={styles.icon} />
                        Email
                    </a>
                </li>
                <li>
                    <a className={styles.pill} href="https://www.linkedin.com/in/grace-phan/" target="_blank" rel="noopener noreferrer">
                        <img src={getAssetUrl("contact/linkedin.png")} alt="" className={styles.icon} />
                        LinkedIn
                    </a>
                </li>
                <li>
                    <a className={styles.pill} href="https://github.com/gracphan" target="_blank" rel="noopener noreferrer">
                        <GitHubIcon />
                        GitHub
                    </a>
                </li>
                <li>
                    <a className={styles.pill} href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                        <ResumeIcon />
                        Resume
                    </a>
                </li>
            </ul>

            <p className={styles.footnote}>© {new Date().getFullYear()} Grace Phan</p>
        </footer>
    );
};
