import React from "react";
import styles from "./About.module.css";

export const About = ({ id }) => {
    return (
        <section className={styles.container} id={id}>
            <h2 className={styles.title}>About Me</h2>
            <div className={styles.content}>
                <p className={styles.description}>
                    I'm a senior at the University of Michigan studying Computer Science with a minor in Business,
                    graduating in May 2027. What initially drew me to computer science was how I could
                    take an idea and bring it to life through code.
                </p>
                <p className={styles.description}>
                    Over the past few years, I've gotten to explore different areas of software engineering and research.
                    I've worked on computer vision for surgical instrument tracking at <a href="https://www.stryker.com/us/en/index.html" target="_blank" rel="noopener noreferrer">Stryker</a>,
                    built software across the stack at <a href="https://www.gethush.ai/" target="_blank" rel="noopener noreferrer">Hush</a>,
                    an AI cybersecurity startup, and collaborated with researchers at Michigan Medicine to improve emergency department workflows.
                    Through these experiences, I've especially enjoyed working on projects where there's a person on the other side of the technology.
                </p>
                <p className={styles.description}>
                    When I'm away from my computer, you'll find me playing violin in the <a href="https://www.michiganpops.org/" target="_blank" rel="noopener noreferrer">Michigan Pops Orchestra</a>,
                    baking, reading, dabbling on the guitar or piano, or running!
                </p>
            </div>
        </section>
    )
}