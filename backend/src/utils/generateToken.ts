import jwt, { SignOptions } from 'jsonwebtoken';

export const generateAccessToken = (id: string): string => {
  const options: SignOptions = { expiresIn: process.env.JWT_EXPIRES_IN as any || '15m' };
  return jwt.sign({ id }, process.env.JWT_SECRET!, options);
};

export const generateRefreshToken = (id: string): string => {
  const options: SignOptions = { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN as any || '7d' };
  return jwt.sign({ id }, process.env.JWT_REFRESH_SECRET!, options);
};

export const verifyRefreshToken = (token: string): { id: string } => {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET!) as { id: string };
};
