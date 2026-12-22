// File ini dievaluasi sebelum ConfigModule membaca .env, jadi .env dimuat di sini.
import 'dotenv/config';

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET belum diset');
  return secret;
}

export const JWT_SECRET = getJwtSecret();
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d';
