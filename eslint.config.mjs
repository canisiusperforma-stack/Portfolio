import nextVitals from "eslint-config-next/core-web-vitals";

/** Configuration ESLint plate (native) fournie par eslint-config-next 16. */
const config = [
  ...nextVitals,
  {
    ignores: [".next/**", "node_modules/**", "out/**", "public/**", "*.config.mjs"],
  },
];

export default config;
