"use client";

import { useState } from "react";
import { useAuth } from "@/components/AuthContext";
import Link from "next/link";

interface Card {
  suit: string;
  value: string;
}

const SUIT_EMOJI: Record<string, string> = {
  hearts: "♥️",
  diamonds: "♦️",
  clubs: "♣️",
  spades: "♠️",
};

function CardDisplay({ card, hidden }: { card: Card; hidden?: boolean }) {
  if (hidden) {
    return (
      <div className="w-20 h-28 bg-gradient-to-br from-blue-800 to-blue-900 rounded-lg border-2 border-blue-600 flex items-center justify-center">
        <span className="text-3xl">🂠</span>
      </div>
    );
  }
  const isRed = card.suit === "hearts" || card.suit === "diamonds";
  return (
    <div className="w-20 h-28 bg-white rounded-lg border-2 border-gray-300 flex flex-col items-center justify-center shadow-lg">
      <span className={`text-lg font-bold ${isRed ? "text-red-600" : "text-gray-900"}`}>{card.value}</span>
      <span className="text-xl">{SUIT_EMOJI[card.suit]}</span>
    </div>
  );
}

export default function BlackjackPage() {
  const { user, updateBalance } = useAuth();
  const [betAmount, setBetAmount] = useState(10);
  const [playing, setPlaying] = useState(false);
  const [gameResult, setGameResult] = useState<{
    playerHand: Card[];
    dealerHand: Card[];
    playerValue: number;
    dealerValue: number;
    result: string;
    payout: number;
  } | null>(null);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">🃏</span>
          <h2 className="text-2xl font-bold text-white mt-4">Login to Play Blackjack</h2>
          <Link href="/login" className="mt-4 inline-block px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const deal = async () => {
    if (playing || betAmount > user.balance) return;
    setPlaying(true);
    setGameResult(null);

    try {
      const res = await fetch("/api/games/play", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ game: "blackjack", betAmount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setGameResult({
        playerHand: data.details.playerHand,
        dealerHand: data.details.dealerHand,
        playerValue: data.details.playerValue,
        dealerValue: data.details.dealerValue,
        result: data.details.result,
        payout: data.payout,
      });
      updateBalance(data.balance);
    } catch {
      // error
    } finally {
      setPlaying(false);
    }
  };

  const resultColors: Record<string, string> = {
    win: "bg-green-500/10 border-green-500/30 text-green-400",
    blackjack: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
    lose: "bg-red-500/10 border-red-500/30 text-red-400",
    push: "bg-blue-500/10 border-blue-500/30 text-blue-400",
  };

  const resultMessages: Record<string, string> = {
    win: "You Win!",
    blackjack: "BLACKJACK!",
    lose: "Dealer Wins",
    push: "Push - Tie",
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-slide-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white">🃏 Blackjack 21</h1>
        <p className="text-gray-400 mt-2">Get as close to 21 as possible!</p>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8 mb-6">
        <div className="bg-gradient-to-b from-green-900/50 to-green-800/50 rounded-xl p-8 border border-green-700/30 min-h-[300px]">
          {gameResult ? (
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-gray-300 text-sm font-semibold">DEALER</h3>
                  <span className="text-yellow-400 text-sm">({gameResult.dealerValue})</span>
                </div>
                <div className="flex gap-3 flex-wrap">
                  {gameResult.dealerHand.map((card, i) => (
                    <CardDisplay key={i} card={card} />
                  ))}
                </div>
              </div>

              <div className={`p-4 rounded-xl text-center border animate-bounce-in ${resultColors[gameResult.result]}`}>
                <p className="text-lg font-bold">
                  {resultMessages[gameResult.result]}
                  {gameResult.payout > 0 && ` - $${gameResult.payout.toFixed(2)}`}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-gray-300 text-sm font-semibold">YOUR HAND</h3>
                  <span className="text-yellow-400 text-sm">({gameResult.playerValue})</span>
                </div>
                <div className="flex gap-3 flex-wrap">
                  {gameResult.playerHand.map((card, i) => (
                    <CardDisplay key={i} card={card} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[200px]">
              <div className="text-center">
                <span className="text-6xl">🃏</span>
                <p className="text-gray-400 mt-4">Place your bet and deal!</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center gap-4 justify-center">
          <div className="flex items-center gap-2">
            <label className="text-gray-400 text-sm">Bet:</label>
            <div className="flex items-center gap-1">
              {[5, 10, 25, 50, 100].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setBetAmount(amt)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    betAmount === amt ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={deal}
            disabled={playing || betAmount > user.balance}
            className="px-12 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold text-lg rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all disabled:opacity-50"
          >
            {playing ? "Dealing..." : "DEAL"}
          </button>
        </div>
      </div>
    </div>
  );
}
