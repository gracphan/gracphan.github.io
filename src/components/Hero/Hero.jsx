import React from "react";

import styles from "./Hero.module.css";
import { Sticker } from "../Sticker/Sticker";
import { getAssetUrl, RESUME_URL } from "../../utils";

export const Hero = () => {
    return (
        <section className={styles.container} id="top">
            <div className={styles.introContainer}>
                <h1 className={styles.title}>Hi, I'm Grace!</h1>
                <div className={styles.bio}>
                    <p>
                        I'm a computer science student at the University of Michigan, graduating in 2027. I love taking ideas and bringing them to life through code.
                    </p>
                    <p>
                        I've worked on surgical instrument tracking software at <a href="https://www.stryker.com/us/en/index.html" target="_blank" rel="noopener noreferrer">Stryker</a>,
                        full-stack applications at <a href="https://www.gethush.ai/" target="_blank" rel="noopener noreferrer">Hush</a>,
                        and am building Fetch, an app that tracks hard-to-find products and alerts users upon new matches.
                    </p>
                    <p>
                        Outside of code, I play violin in the <a href="https://www.michiganpops.org/" target="_blank" rel="noopener noreferrer">Michigan Pops Orchestra</a>, bake, read, and run!
                    </p>
                </div>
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
