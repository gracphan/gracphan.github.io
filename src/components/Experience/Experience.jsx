import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import experiences from "../../data/experience.json";
import styles from "./Experience.module.css";

// "May 2026 - August 2026" -> ["May 2026", "August 2026"]
const splitDate = (date) => date.split(/\s+[-–]\s+/);

export const Experience = ({ id }) => {
    const itemsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.visible);
                    }
                });
            },
            { threshold: 0.2 }
        );

        itemsRef.current.forEach((item) => {
            if (item) observer.observe(item);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className={styles.container} id={id}>
            <h2 className={styles.title}>Experience</h2>
            <ol className={styles.timeline}>
                {experiences.map((exp, idx) => {
                    const [start, end] = splitDate(exp.date);
                    const isCurrent = /present/i.test(exp.date);

                    return (
                        <li
                            key={exp.company + exp.position}
                            ref={(el) => (itemsRef.current[idx] = el)}
                            className={styles.item}
                        >
                            <div className={styles.date}>
                                <span>{start}</span>
                                {end && <span>– {end}</span>}
                            </div>

                            <div className={styles.rail} aria-hidden="true">
                                <span className={`${styles.dot} ${isCurrent ? styles.current : ""}`} />
                            </div>

                            <div className={styles.content}>
                                <h3 className={styles.company}>
                                    {exp.link ? (
                                        <a className={styles.companyLink} href={exp.link} target="_blank" rel="noopener noreferrer">
                                            {exp.company}
                                        </a>
                                    ) : (
                                        exp.company
                                    )}
                                </h3>
                                <p className={styles.meta}>
                                    <span className={styles.position}>{exp.position}</span>
                                    <span className={styles.location}>{exp.location}</span>
                                </p>
                                <p className={styles.summary}>{exp.description}</p>
                                {exp.caseStudy && (
                                    <Link to={`/projects/${exp.caseStudy}`} className={styles.deepDive}>
                                        Read the deep dive →
                                    </Link>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
};
