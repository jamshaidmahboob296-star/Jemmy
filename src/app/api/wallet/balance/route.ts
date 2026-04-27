import { prisma } from "@/lib/db";
import { getAnySession } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await getAnySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { balance: true, currency: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ balance: user.balance, currency: user.currency });
  } catch (error) {
    console.error("Balance error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
