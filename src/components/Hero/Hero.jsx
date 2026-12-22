import { useRef, useState } from "react";

import styles from "./Hero.module.css";
import { getAssetUrl, RESUME_URL } from "../../utils";
import { startActive, stickers } from "../../data/stickers.json";

// How far one arrow key press moves a sticker.
const KEY_STEP = 16;

const KEY_MOVES = {
    ArrowLeft: [-KEY_STEP, 0],
    ArrowRight: [KEY_STEP, 0],
    ArrowUp: [0, -KEY_STEP],
    ArrowDown: [0, KEY_STEP],
};

// CSS variables that place a sticker. Positions and sizes come from stickers.json;
// Hero.module.css turns them into desktop and phone layouts.
const stickerVars = ({ ratio, rotation, desktop, phone }) => {
    const angle = (Math.abs(rotation) * Math.PI) / 180;
    return {
        "--ratio": ratio,
        "--rot": `${rotation}deg`,
        // used to fit the detection box around the rotated sticker
        "--cos": Math.cos(angle),
        "--sin": Math.sin(angle),
        "--d-left": `${desktop.left}%`,
        "--d-top": `${desktop.top}%`,
        "--d-width": desktop.width,
        "--p-left": `${phone.left}%`,
        "--p-top": phone.top === undefined ? "auto" : `${phone.top}px`,
        "--p-bottom": phone.bottom === undefined ? "auto" : `${phone.bottom}px`,
        "--p-width": `${phone.width}px`,
    };
};

export const Hero = () => {
    const heroRef = useRef(null);
    const drag = useRef(null);

    // offsets[label] = [x, y] in px from the sticker's starting spot. Not saved anywhere,
    // so everything goes back to its place on reload.
    const [offsets, setOffsets] = useState({});
    const [active, setActive] = useState(startActive);
    const [dragging, setDragging] = useState(null);
    // stacking order, bottom to top; the sticker picked up last goes on top
    const [order, setOrder] = useState(() => stickers.map((s) => s.label));

    const bringToTop = (label) =>
        setOrder((prev) => (prev[prev.length - 1] === label ? prev : [...prev.filter((l) => l !== label), label]));

    // Keeps the sticker's centre inside the hero so it can't be lost off the edge.
    const clampOffset = (el, [x, y], [nextX, nextY]) => {
        const hero = heroRef.current.getBoundingClientRect();
        const rect = el.getBoundingClientRect();
        const baseX = rect.left + rect.width / 2 - x;
        const baseY = rect.top + rect.height / 2 - y;
        return [
            Math.min(Math.max(nextX, hero.left - baseX), hero.right - baseX),
            Math.min(Math.max(nextY, hero.top - baseY), hero.bottom - baseY),
        ];
    };

    const pickUp = (label) => {
        setActive(label);
        bringToTop(label);
    };

    const handlePointerDown = (label) => (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.preventDefault();
        const el = e.currentTarget;
        el.focus({ preventScroll: true });
        el.setPointerCapture(e.pointerId);
        pickUp(label);
        setDragging(label);
        drag.current = {
            label,
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            start: offsets[label] ?? [0, 0],
        };
    };

    const handlePointerMove = (label) => (e) => {
        const d = drag.current;
        if (!d || d.label !== label || d.pointerId !== e.pointerId) return;
        const next = [d.start[0] + e.clientX - d.startX, d.start[1] + e.clientY - d.startY];
        const current = offsets[label] ?? [0, 0];
        const clamped = clampOffset(e.currentTarget, current, next);
        setOffsets((prev) => ({ ...prev, [label]: clamped }));
    };

    const handlePointerUp = (e) => {
        if (drag.current?.pointerId !== e.pointerId) return;
        drag.current = null;
        setDragging(null);
    };

    const handleKeyDown = (label) => (e) => {
        const move = KEY_MOVES[e.key];
        if (!move) return;
        e.preventDefault();
        pickUp(label);
        const current = offsets[label] ?? [0, 0];
        const next = [current[0] + move[0], current[1] + move[1]];
        const clamped = clampOffset(e.currentTarget, current, next);
        setOffsets((prev) => ({ ...prev, [label]: clamped }));
    };

    return (
        <section className={styles.container} id="top" ref={heroRef}>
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
                <p className={styles.hint} id="sticker-hint">
                    Go ahead, move the stickers around.
                </p>
            </div>

            {stickers.map((sticker) => {
                const { label, alt, file, shape, ratio } = sticker;
                const [x, y] = offsets[label] ?? [0, 0];
                const isActive = active === label;
                const isDragging = dragging === label;
                const art = (
                    <img
                        src={getAssetUrl(file)}
                        alt=""
                        draggable={false}
                        style={{ aspectRatio: `1 / ${ratio}` }}
                    />
                );

                return (
                    <div
                        key={label}
                        className={`${styles.sticker} ${isDragging ? styles.dragging : ""}`}
                        style={{
                            ...stickerVars(sticker),
                            zIndex: order.indexOf(label) + 1,
                            transform: `translate(${x}px, ${y}px)`,
                        }}
                        tabIndex={0}
                        role="button"
                        aria-roledescription="sticker"
                        aria-label={alt ?? label}
                        aria-describedby="sticker-hint"
                        onPointerDown={handlePointerDown(label)}
                        onPointerMove={handlePointerMove(label)}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        onKeyDown={handleKeyDown(label)}
                        onFocus={() => setActive(label)}
                    >
                        {shape === "circle" ? (
                            <div className={`${styles.art} ${styles.circle}`}>{art}</div>
                        ) : (
                            <div className={`${styles.art} ${styles.cutout}`}>{art}</div>
                        )}
                        {isActive && (
                            <div className={styles.detection} aria-hidden="true">
                                <span className={styles.detectionLabel}>{label}</span>
                            </div>
                        )}
                    </div>
                );
            })}
        </section>
    );
};
