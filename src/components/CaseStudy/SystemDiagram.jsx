import React from "react";
import styles from "./SystemDiagram.module.css";

/*
 * System diagram for case studies: a row of tiles joined by arrows.
 * Usage in an .mdx file:
 *   import diagram from './my-project.diagram.json'
 *   <SystemDiagram {...diagram} />
 * where the JSON has { nodes: [{ id, icon, label, sublabel, zone }] }.
 * zone is optional: "sterile", "boundary" or "nonsterile".
 */

const ZONES = {
    sterile: "Sterile field",
    boundary: "Crosses the boundary",
    nonsterile: "Outside the sterile field",
};

const Icon = ({ name }) => {
    const common = {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
        className: styles.nodeIcon,
    };
    switch (name) {
        case "camera":
            return (
                <svg {...common}>
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                </svg>
            );
        case "lock":
            return (
                <svg {...common}>
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
            );
        case "tablet":
            return (
                <svg {...common}>
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
            );
        case "scan":
            return (
                <svg {...common}>
                    <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                    <rect x="7" y="7" width="10" height="10" rx="1" />
                </svg>
            );
        case "upload":
            return (
                <svg {...common}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                </svg>
            );
        case "crop":
            return (
                <svg {...common}>
                    <path d="M6 1v15a2 2 0 0 0 2 2h15M1 6h15a2 2 0 0 1 2 2v15" />
                </svg>
            );
        case "search":
            return (
                <svg {...common}>
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                </svg>
            );
        case "mail":
            return (
                <svg {...common}>
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 6L2 7" />
                </svg>
            );
        default:
            return null;
    }
};

export const SystemDiagram = ({ nodes }) => {
    const usedZones = Object.keys(ZONES).filter((zone) => nodes.some((n) => n.zone === zone));

    return (
        <figure className={styles.wide}>
            <div className={styles.diagram}>
                {nodes.map((node, i) => (
                    <React.Fragment key={node.id}>
                        <div className={`${styles.node} ${styles[node.zone] || ""}`}>
                            <Icon name={node.icon} />
                            <span className={styles.nodeLabel}>{node.label}</span>
                            <span className={styles.nodeSub}>{node.sublabel}</span>
                            {node.zone && <span className={styles.srOnly}>({ZONES[node.zone]})</span>}
                        </div>
                        {i < nodes.length - 1 && (
                            <span className={styles.connector} aria-hidden="true">
                                <span className={styles.pulse} />
                            </span>
                        )}
                    </React.Fragment>
                ))}
            </div>

            {usedZones.length > 0 && (
                <figcaption className={styles.legend}>
                    {usedZones.map((zone) => (
                        <span key={zone} className={styles.legendItem}>
                            <span className={`${styles.swatch} ${styles[zone]}`} aria-hidden="true" />
                            {ZONES[zone]}
                        </span>
                    ))}
                </figcaption>
            )}
        </figure>
    );
};
