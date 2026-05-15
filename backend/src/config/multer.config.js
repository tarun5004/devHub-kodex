const MULTER_TEMP_DIR = "./public/temp";
const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/gif"];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_FILE_COUNT = 1;
const MULTER_EXPIRATION_TIME = 30 * 60 * 1000; // 30 minutes

export {
  MULTER_TEMP_DIR,
  ALLOWED_FILE_TYPES,
  MAX_FILE_SIZE,
  MAX_FILE_COUNT,
  MULTER_EXPIRATION_TIME,
};
