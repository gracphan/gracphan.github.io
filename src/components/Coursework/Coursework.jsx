import React from "react";
import coursework from "../../data/coursework.json";
import styles from "./Coursework.module.css";
import { Sticker } from "../Sticker/Sticker";

export const Coursework = ({ id }) => {
    return (
        <section className={styles.container} id={id}>
            <h2 className={styles.title}>
                Course Projects
                <Sticker file="eecs.png" rotate={-7} className={styles.badge} />
            </h2>
            <p className={styles.subtitle}>Built for computer science classes at the University of Michigan</p>

            <ul className={styles.list}>
                {coursework.map(({ title, course, tools, description }) => (
                    <li key={title} className={styles.item}>
                        <div>
                            <h3 className={styles.name}>{title}</h3>
                            <p className={styles.course}>{course}</p>
                        </div>
                        <div>
                            <p className={styles.description}>{description}</p>
                            <ul className={styles.tools} aria-label="Tools">
                                {tools.split(",").map((tool) => (
                                    <li key={tool} className={styles.tool}>{tool.trim()}</li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};
