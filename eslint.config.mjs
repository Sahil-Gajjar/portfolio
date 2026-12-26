import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "out/**", "next-env.d.ts", ".agents/**", ".claude/**"] },
  ...coreWebVitals,
  ...typescript,
];

export default config;
