import dotenv from 'dotenv';
dotenv.config(); // load .env variables

export const config = {
  port: parseInt(process.env.PORT || '4000', 10),
  jwt: {
    secret: process.env.JWT_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    accessTtl: process.env.ACCESS_TOKEN_TTL || '1h',
    refreshTtlSeconds: process.env.REFRESH_TOKEN_TTL_SECONDS
      ? parseInt(process.env.REFRESH_TOKEN_TTL_SECONDS, 10)
      : 604800, // 7 days fallback
  },
  bcryptSaltRounds: process.env.BCRYPT_SALT_ROUNDS
    ? parseInt(process.env.BCRYPT_SALT_ROUNDS, 10)
    : 10,
  databaseUrl: process.env.DATABASE_URL,
  redisUrl: process.env.REDIS_URL,
};
