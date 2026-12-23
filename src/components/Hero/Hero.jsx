import React from "react";

import styles from "./Hero.module.css";
import { Sticker } from "../Sticker/Sticker";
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
            <div className={styles.photo}>
                <img
                    src={getAssetUrl("IMG_9158.JPG", "hero")}
                    alt="Grace Phan"
                    className={styles.heroImg}
                />
                <Sticker file="violin.png" x={9} y={85} width={37} />
                <Sticker file="butterfly.png" x={12} y={14} width={18} rotate={-12} />
                <Sticker file="daisy.png" x={94.3} y={31.4} width={19} rotate={10} />
            </div>
        </section>
    );
};
