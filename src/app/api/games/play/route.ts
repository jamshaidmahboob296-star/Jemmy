import { prisma } from "@/lib/db";
import { getAnySession } from "@/lib/auth";
import { spinSlots, spinRoulette, playBlackjack, rollDice } from "@/lib/games";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const session = await getAnySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { game, betAmount, options } = await request.json();

    if (!game || !betAmount || betAmount <= 0) {
      return NextResponse.json({ error: "Invalid game or bet amount" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { id: session.userId } });
    if (!user || user.balance < betAmount) {
      return NextResponse.json({ error: "Insufficient balance" }, { status: 400 });
    }

    let gameResult: { multiplier: number; details: Record<string, unknown> };

    switch (game) {
      case "slots": {
        const result = spinSlots();
        gameResult = { multiplier: result.multiplier, details: { reels: result.reels } };
        break;
      }
      case "roulette": {
        const result = spinRoulette(options?.bet || { type: "color", value: "red" });
        gameResult = { multiplier: result.multiplier, details: { number: result.number, color: result.color } };
        break;
      }
      case "blackjack": {
        const result = playBlackjack();
        gameResult = {
          multiplier: result.multiplier,
          details: {
            playerHand: result.playerHand,
            dealerHand: result.dealerHand,
            playerValue: result.playerValue,
            dealerValue: result.dealerValue,
            result: result.result,
          },
        };
        break;
      }
      case "dice": {
        const result = rollDice(options?.target || "over", options?.threshold || 50);
        gameResult = { multiplier: result.multiplier, details: { roll: result.roll } };
        break;
      }
      default:
        return NextResponse.json({ error: "Unknown game" }, { status: 400 });
    }

    const payout = betAmount * gameResult.multiplier;
    const balanceChange = payout - betAmount;
    const resultType = gameResult.multiplier > 0 ? "win" : "lose";

    await prisma.user.update({
      where: { id: session.userId },
      data: { balance: { increment: balanceChange } },
    });

    if (betAmount > 0) {
      await prisma.transaction.create({
        data: {
          userId: session.userId,
          type: "bet",
          amount: -betAmount,
          status: "completed",
          description: `${game} bet`,
        },
      });
    }

    if (payout > 0) {
      await prisma.transaction.create({
        data: {
          userId: session.userId,
          type: "win",
          amount: payout,
          status: "completed",
          description: `${game} win`,
        },
      });
    }

    await prisma.gameSession.create({
      data: {
        userId: session.userId,
        game,
        betAmount,
        result: resultType,
        payout,
        details: JSON.stringify(gameResult.details),
      },
    });

    const updatedUser = await prisma.user.findUnique({ where: { id: session.userId } });

    return NextResponse.json({
      result: resultType,
      multiplier: gameResult.multiplier,
      payout,
      balance: updatedUser?.balance ?? 0,
      details: gameResult.details,
    });
  } catch (error) {
    console.error("Game play error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
