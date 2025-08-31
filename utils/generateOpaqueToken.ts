import crypto from "crypto";
export function generateOpaqueToken(): string {
  return crypto.randomBytes(32).toString("hex");
}
