import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import { RESUME_URL } from "../../utils";

const SECTIONS = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
];

export const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeId, setActiveId] = useState(null);
    const { pathname } = useLocation();
    const onHome = pathname === "/";

    // Add a border/shadow once the page has scrolled.
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Highlight the section currently in view (home page only).
    useEffect(() => {
        if (!onHome) return;
        // "top" is the hero: when it's in view, no link is highlighted
        const ids = ["top", ...SECTIONS.map((s) => s.id), "contact"];
        const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveId(entry.target.id);
                });
            },
            // a section counts as "current" when it crosses the upper-middle of the screen
            { rootMargin: "-40% 0px -55% 0px" }
        );
        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [onHome]);

    // Close the mobile menu on Escape. (Clicking any link also closes it.)
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    // Section highlighting only applies on the home page.
    const currentId = onHome ? activeId : null;

    const linkClass = (active) => `${styles.link} ${active ? styles.active : ""}`;

    return (
        <header className={`${styles.navbar} ${scrolled || menuOpen ? styles.scrolled : ""}`}>
            <nav className={styles.inner} aria-label="Main">
                <a className={styles.logo} href="/" aria-label="Grace Phan, home">
                    GP
                </a>

                <button
                    type="button"
                    className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnOpen : ""}`}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="nav-menu"
                    onClick={() => setMenuOpen((o) => !o)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <ul
                    id="nav-menu"
                    className={`${styles.menuItems} ${menuOpen ? styles.menuOpen : ""}`}
                    onClick={() => setMenuOpen(false)}
                >
                    {SECTIONS.map(({ id, label }) => (
                        <li key={id}>
                            <a href={`/#${id}`} className={linkClass(currentId === id)}>
                                {label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <Link to="/photography" className={linkClass(pathname === "/photography")}>
                            Photography
                        </Link>
                    </li>
                    <li>
                        <a href="/#contact" className={linkClass(currentId === "contact")}>
                            Contact
                        </a>
                    </li>
                    <li>
                        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={styles.resume}>
                            Resume
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
};
