import { pbkdf2, randomBytes } from "node:crypto";
import { promisify } from "node:util";

const pbkdf2Async = promisify(pbkdf2);

// Stored passwords depend on these values; changing them locks existing users out.
const ITERATIONS = 1000;
const KEY_LENGTH = 64;
const DIGEST = "sha512";

export const generateRandomSalt = () => randomBytes(32).toString("base64");

export const hashPassword = async (password, salt) => {
  const key = await pbkdf2Async(password, salt, ITERATIONS, KEY_LENGTH, DIGEST);
  return key.toString("base64");
};

export const verifyPassword = async (password, passwordHashed, salt) =>
  passwordHashed === (await hashPassword(password, salt));
