import React from "react";
import styles from "./MdxComponents.module.css";

/* Small components available in every case-study .mdx file. */

// A note to yourself, highlighted in yellow: <Todo>Add how you handled this.</Todo>
export const Todo = ({ children }) => <mark className={styles.todo}>[{children}]</mark>;

/*
 * A photo with an optional caption:
 *   import cameraPhoto from './camera-setup.jpg'
 *   <Figure src={cameraPhoto} alt="The camera setup" caption="Our prototype on a test tray" />
 * Without a src it shows a dashed placeholder with your note:
 *   <Figure note="Photo: the camera setup" />
 */
export const Figure = ({ src, alt = "", caption, note }) =>
    src ? (
        <figure className={styles.figure}>
            <img src={src} alt={alt} loading="lazy" />
            {caption && <figcaption>{caption}</figcaption>}
        </figure>
    ) : (
        <figure className={`${styles.figure} ${styles.placeholder}`}>
            <span aria-hidden="true">📷</span>
            <p>{note || "Photo goes here"}</p>
        </figure>
    );

// Markdown tables (| a | b |) render through this, so they're styled and scroll on phones.
export const Table = (props) => (
    <div className={styles.tableWrap}>
        <table className={styles.table} {...props} />
    </div>
);