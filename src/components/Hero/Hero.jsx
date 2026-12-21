import React from "react";

import styles from "./Hero.module.css";
import { getAssetUrl, RESUME_URL } from "../../utils";

export const Hero = () => {
    return (
        <section className={styles.container} id="top">
            <div className={styles.introContainer}>
                <h1 className={styles.title}>Hi, I'm Grace!</h1>
                <p className={styles.description}>
                    CS student at the University of Michigan building full-stack and computer vision software. Fluent in C++ and treble clef.
                </p>
                <div className={styles.actions}>
                    <a className={`${styles.button} ${styles.primary}`} href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                        Resume
                    </a>
                    <a className={styles.button} href="https://github.com/gracphan" target="_blank" rel="noopener noreferrer">
                        GitHub
                    </a>
                    <a className={styles.button} href="https://www.linkedin.com/in/grace-phan/" target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>
                </div>
            </div>
            <img
                src={getAssetUrl("IMG_9158.JPG", "hero")}
                alt="Grace Phan"
                className={styles.heroImg}
            />
        </section>
    );
};
