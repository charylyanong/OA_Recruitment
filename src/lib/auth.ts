import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { findVaById, findVaByUsername, toPublicProfile } from "@/lib/data/vas";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";
import type { PublicVaProfile } from "@/types";

export interface LoginResult {
  ok: boolean;
  error?: string;
  va?: ReturnType<typeof toPublicProfile>;
}

export async function verifyCredentials(
  username: string,
  password: string
): Promise<LoginResult> {
  if (!username || !password) {
    return { ok: false, error: "Angel ID username and password are required." };
  }

  const va = findVaByUsername(username.trim());
  if (!va) {
    return { ok: false, error: "Invalid username or password." };
  }

  const matches = await bcrypt.compare(password, va.passwordHash);
  if (!matches) {
    return { ok: false, error: "Invalid username or password." };
  }

  if (va.status === "inactive") {
    return { ok: false, error: "This account is no longer active. Contact your Client Success lead." };
  }

  return { ok: true, va: toPublicProfile(va) };
}

/** Server-side helper: read + verify the current session from cookies(). */
export async function getCurrentVa(): Promise<PublicVaProfile | null> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);
  if (!session) return null;

  const va = findVaById(session.vaId);
  if (!va) return null;

  return toPublicProfile(va);
}
