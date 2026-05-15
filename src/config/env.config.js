import { config } from "dotenv";

config({
  path: process.env.NODE_ENV
    ? `.env.${process.env.NODE_ENV}`
    : `.env.development`,
  debug: process.env.NODE_ENV === "development",
  encoding: "utf8",
  override: false,
  quiet: false,
});

export const {
  NODE_ENV,
  PORT,

  // CORS
  ALLOWED_ORIGINS,

  // URL's
  BACKEND_URL,
  FRONTEND_URL,

  // Database
  DATABASE_URL,

  // JWT
  ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRY,
  REFRESH_TOKEN_SECRET,
  REFRESH_TOKEN_EXPIRY,
  REFRESH_TOKEN_EXPIRY_MS,

  // Google OAuth
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,

  // Cloudinary
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET,
} = process.env;
