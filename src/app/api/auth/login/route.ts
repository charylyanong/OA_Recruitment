import { NextRequest, NextResponse } from "next/server";
import { verifyCredentials } from "@/lib/auth";
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/session";

export async function POST(request: NextRequest) {
  let body: { username?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { username = "", password = "" } = body;
  const result = await verifyCredentials(username, password);

  if (!result.ok || !result.va) {
    return NextResponse.json({ error: result.error ?? "Login failed." }, { status: 401 });
  }

  const token = await createSessionToken({
    vaId: result.va.id,
    angelId: result.va.angelId,
    name: result.va.name,
  });

  const response = NextResponse.json({ ok: true, va: result.va });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  return response;
}
