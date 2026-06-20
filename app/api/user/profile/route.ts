import { NextResponse } from "next/server";
import { getAuthUser, unauthorizedResponse } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const user = await getAuthUser(req);

    if (!user) {
      return unauthorizedResponse();
    }

    return NextResponse.json({
      name: user.name || user.email.split("@")[0],
      email: user.email,
      role: user.role,
      profile: user.profile || "",
    });
  } catch (error) {
    console.error("Profile fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}
