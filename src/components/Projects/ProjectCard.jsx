import React, { useRef } from "react";
import { Link } from "react-router-dom";
import styles from "./ProjectCard.module.css";
import { getAssetUrl } from "../../utils";

export const ProjectCard = ({ project: { title, imageSrc, description, skills, link, code, demoVideo, caseStudy } }) => {
    const videoRef = useRef();
    const hasVideo = Boolean(demoVideo);

    const handleMouseEnter = () => {
        if (hasVideo) videoRef.current?.play();
    };

    const handleMouseLeave = () => {
        if (hasVideo && videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    return (
        <div
            className={`${styles.container} ${hasVideo ? styles.hasVideo : ""}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className={styles.mediaWrapper}>
                {imageSrc ? (
                    <img
                        src={getAssetUrl(imageSrc, "projects")}
                        alt={`Screenshot of ${title}`}
                        className={styles.image}
                    />
                ) : (
                    <div className={styles.placeholder}>{title}</div>
                )}

                {hasVideo && (
                    <video
                        ref={videoRef}
                        src={getAssetUrl(demoVideo, "projects")}
                        className={styles.video}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                    />
                )}
            </div>

            <h3 className={styles.title}>
                {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer">{title}</a>
                ) : (
                    title
                )}
            </h3>

            <p className={styles.description}>{description}</p>

            <ul className={styles.skills}>
                {skills.map((skill) => (
                    <li key={skill} className={styles.skill}>
                        {skill}
                    </li>
                ))}
            </ul>

            {(link || code || caseStudy) && (
                <div className={styles.links}>
                    {caseStudy && <Link to={`/projects/${caseStudy}`}>Read the deep dive →</Link>}
                    {link && (
                        <a href={link} target="_blank" rel="noopener noreferrer">Demo ↗</a>
                    )}
                    {code && (
                        <a href={code} target="_blank" rel="noopener noreferrer">Code ↗</a>
                    )}
                </div>
            )}
        </div>
    );
};
