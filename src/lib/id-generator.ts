import { customAlphabet } from "nanoid";

const ALPHABET =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

const generate = customAlphabet(ALPHABET, 12);

export function generateRoomId(): string {
  return generate();
}
