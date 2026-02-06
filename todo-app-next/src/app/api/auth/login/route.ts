import { NextResponse } from "next/server";
import { authenticateUser } from "@/features/auth/application/auth.service";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const user = await authenticateUser(email, password);

    const response = NextResponse.json({ ok: true });

    response.cookies.set("auth-token", user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return response;
  } catch {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 },
    );
  }
}
