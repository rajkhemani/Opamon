
import { NextResponse } from "next/server";
import { clearCookie, logout } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request) { await logout(request); return NextResponse.json({ ok: true }, { headers: { "set-cookie": clearCookie() } }); }
