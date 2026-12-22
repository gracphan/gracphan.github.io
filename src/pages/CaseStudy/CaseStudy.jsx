import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";

import styles from "./CaseStudy.module.css";
import { SystemDiagram } from "../../components/CaseStudy/SystemDiagram";
import { Figure, Todo, Table } from "../../components/CaseStudy/MdxComponents";

/*
 * Every file in src/content/case-studies/*.mdx becomes a page at
 * /projects/<filename>. For example, stryker.mdx -> /projects/stryker.
 * The --- block at the top of each file provides title, date and author, plus an
 * optional backTo: the home page section the back link returns to.
 */
const modules = import.meta.glob("../../content/case-studies/*.mdx", { eager: true });

const caseStudies = Object.fromEntries(
    Object.entries(modules).map(([path, mod]) => [
        path.split("/").pop().replace(/\.mdx$/, ""),
        { Content: mod.default, ...mod.frontmatter },
    ])
);

// Components you can use inside any .mdx file without importing them.
const mdxComponents = { SystemDiagram, Figure, Todo, table: Table };

export const CaseStudy = () => {
    const { slug } = useParams();
    const study = caseStudies[slug];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!study) {
        return (
            <main className={styles.page}>
                <article className={styles.article}>
                    <Link to="/" className={styles.back}>← Back home</Link>
                    <h1 className={styles.title}>Project not found</h1>
                </article>
            </main>
        );
    }

    const { Content, title, date, author, backTo = "experience" } = study;

    return (
        <main className={styles.page}>
            <Helmet>
                <title>{`${title} | Grace Phan`}</title>
            </Helmet>

            <article className={styles.article}>
                <a href={`/#${backTo}`} className={styles.back}>← Back to {backTo}</a>

                <header className={styles.header}>
                    <h1 className={styles.title}>{title}</h1>
                    <p className={styles.byline}>
                        {[date, author].filter(Boolean).join(" · ")}
                    </p>
                </header>

                <div className={styles.body}>
                    <Content components={mdxComponents} />
                </div>
            </article>
        </main>
    );
};
