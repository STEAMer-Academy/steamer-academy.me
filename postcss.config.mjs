//@ts-check

import preset from "cssnano/presets/default";

/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "postcss-flexbugs-fixes": {},
    "postcss-preset-env": {},
    "@tailwindcss/postcss": {},
    cssnano: { preset: preset },
  },
};

export default config;
