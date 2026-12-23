import React from "react";
import styles from "./Sticker.module.css";
import { getAssetUrl } from "../../utils";

/*
 * A decorative sticker cut-out from src/assets/stickers. The white border is part of
 * the image; the shadow and the hover tilt come from Sticker.module.css.
 *
 * x and y are the sticker's centre and width is its width, all in % of the element it
 * sits in (which needs position: relative). Leave them out to place it with className.
 * Empty alt text on purpose: screen readers skip decoration.
 */
export const Sticker = ({ file, x, y, width, rotate = 0, className = "" }) => {
    const style = { "--rotate": `${rotate}deg` };
    if (x !== undefined) style.left = `${x}%`;
    if (y !== undefined) style.top = `${y}%`;
    if (width !== undefined) style.width = `${width}%`;

    return (
        <img
            src={getAssetUrl(file, "stickers")}
            alt=""
            draggable={false}
            className={`${styles.sticker} ${className}`}
            style={style}
        />
    );
};
