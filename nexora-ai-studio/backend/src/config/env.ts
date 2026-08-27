import dotenv from "dotenv";

dotenv.config();

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    // eslint-disable-next-line no-console
    console.warn(
      `[config] Missing required env var "${name}". Using an insecure development fallback. ` +
        `Set this in your .env before deploying.`
    );
    return `dev-insecure-${name.toLowerCase()}`;
  }
  return value;
}

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT ?? 4000),
  DATABASE_URL: required("DATABASE_URL"),
  REDIS_URL: process.env.REDIS_URL ?? "redis://localhost:6379",

  JWT_SECRET: required("JWT_SECRET"),
  JWT_REFRESH_SECRET: required("JWT_REFRESH_SECRET"),
  JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN ?? "15m",
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN ?? "7d",
  JWT_REFRESH_EXPIRES_IN_MS: 7 * 24 * 60 * 60 * 1000,

  FRONTEND_URL: process.env.FRONTEND_URL ?? "http://localhost:3000",
  COOKIE_DOMAIN: process.env.COOKIE_DOMAIN ?? "localhost",

  // Phase 2-5 secrets — read here (backend only) but unused until later phases.
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID ?? "",
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET ?? "",
  OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? "",
  GEMINI_API_KEY: process.env.GEMINI_API_KEY ?? "",
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY ?? "",

  get isProduction() {
    return this.NODE_ENV === "production";
  },
};
