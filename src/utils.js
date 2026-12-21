// Listing the files with import.meta.glob lets Vite include them in the production
// build. (A path assembled at runtime works in dev but is missing once deployed.)
const assets = import.meta.glob("./assets/**/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,svg,gif,mp4,webm}", {
    eager: true,
    query: "?url",
    import: "default",
});

export const getAssetUrl = (relativePath, baseFolder = "") => {
    const fullPath = baseFolder ? `./assets/${baseFolder}/${relativePath}` : `./assets/${relativePath}`;
    return assets[fullPath];
};

// Your resume lives at public/Phan_Grace_Resume.pdf. Replace that file to update it.
export const RESUME_URL = `${import.meta.env.BASE_URL}Phan_Grace_Resume.pdf`;
