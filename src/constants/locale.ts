const LOCALES = ["en", "tr"] as const;
const DEFAULT_LOCALE = LOCALES[0];

Object.freeze(LOCALES);

export { LOCALES, DEFAULT_LOCALE };
