import { prisma } from "@/lib/db";
import { getAnySession } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const session = await getAnySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { amount, method } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    if (amount > 10000) {
      return NextResponse.json({ error: "Maximum deposit is $10,000" }, { status: 400 });
    }

    const transaction = await prisma.transaction.create({
      data: {
        userId: session.userId,
        type: "deposit",
        amount,
        status: "completed",
        description: `Deposit via ${method || "card"}`,
      },
    });

    const user = await prisma.user.update({
      where: { id: session.userId },
      data: { balance: { increment: amount } },
    });

    return NextResponse.json({
      transaction: { id: transaction.id, amount, status: "completed" },
      balance: user.balance,
    });
  } catch (error) {
    console.error("Deposit error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
