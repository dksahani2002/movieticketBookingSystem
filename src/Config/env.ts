import "dotenv/config";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Environment variable ${name} is required but not set.`);
  }
  return value;
}

function numberEnv(name: string, defaultValue?: number): number {
  const raw = process.env[name];
  if (raw === undefined) {
    if (defaultValue !== undefined) return defaultValue;
    throw new Error(`Environment variable ${name} is required`);
  }
  const value = Number(raw);
  if (Number.isNaN(value)) {
    throw new Error(`Environment variable ${name} must be a number`);
  }
  return value;
}

export const env = {
  port: numberEnv("PORT", 3000),
  nodeEnv: process.env.NODE_ENV || "development",

  mongo: {
    mongoUri: requireEnv("MONGO_URI"),
  },
  redis: {  
    host: process.env.REDIS_HOST || "localhost",
    port: numberEnv("REDIS_PORT", 6379),
    password: process.env.REDIS_PASSWORD || undefined
  }
};
