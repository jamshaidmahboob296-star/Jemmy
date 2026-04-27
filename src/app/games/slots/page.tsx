"use client";

import { useState } from "react";
import { useAuth } from "@/components/AuthContext";
import Link from "next/link";

const SYMBOL_EMOJI: Record<string, string> = {
  cherry: "🍒",
  lemon: "🍋",
  orange: "🍊",
  plum: "🍑",
  bell: "🔔",
  bar: "📊",
  seven: "7️⃣",
  diamond: "💎",
};

export default function SlotsPage() {
  const { user, updateBalance } = useAuth();
  const [betAmount, setBetAmount] = useState(10);
  const [reels, setReels] = useState<string[][]>([
    ["cherry", "lemon", "orange"],
    ["bell", "seven", "plum"],
    ["diamond", "bar", "cherry"],
  ]);
  const [spinning, setSpinning] = useState(false);
  const [lastResult, setLastResult] = useState<{ result: string; payout: number; multiplier: number } | null>(null);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">🎰</span>
          <h2 className="text-2xl font-bold text-white mt-4">Login to Play Slots</h2>
          <Link href="/login" className="mt-4 inline-block px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const spin = async () => {
    if (spinning || betAmount > user.balance) return;
    setSpinning(true);
    setLastResult(null);

    try {
      const res = await fetch("/api/games/play", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ game: "slots", betAmount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setTimeout(() => {
        setReels(data.details.reels);
        setLastResult({ result: data.result, payout: data.payout, multiplier: data.multiplier });
        updateBalance(data.balance);
        setSpinning(false);
      }, 1500);
    } catch {
      setSpinning(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-slide-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white">🎰 Mega Slots</h1>
        <p className="text-gray-400 mt-2">Match symbols to win big!</p>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8 mb-6">
        <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-yellow-600/30">
          <div className="grid grid-cols-3 gap-4 mb-6">
            {reels.map((reel, i) => (
              <div key={i} className="space-y-3">
                {reel.map((symbol, j) => (
                  <div
                    key={j}
                    className={`h-20 flex items-center justify-center text-4xl bg-gray-800 rounded-xl border ${
                      j === 1 ? "border-yellow-500 shadow-lg shadow-yellow-500/20" : "border-gray-700"
                    } ${spinning ? "animate-pulse" : ""}`}
                  >
                    {SYMBOL_EMOJI[symbol] || symbol}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-4">
            <span className="w-16 h-0.5 bg-yellow-600" />
            <span className="text-yellow-400">PAYLINE</span>
            <span className="w-16 h-0.5 bg-yellow-600" />
          </div>
        </div>

        {lastResult && (
          <div
            className={`mt-4 p-4 rounded-xl text-center animate-bounce-in ${
              lastResult.result === "win"
                ? "bg-green-500/10 border border-green-500/30"
                : "bg-red-500/10 border border-red-500/30"
            }`}
          >
            {lastResult.result === "win" ? (
              <p className="text-green-400 text-lg font-bold">
                WIN! ${lastResult.payout.toFixed(2)} ({lastResult.multiplier}x)
              </p>
            ) : (
              <p className="text-red-400 text-lg font-bold">No match - Try again!</p>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row items-center gap-4 justify-center">
          <div className="flex items-center gap-2">
            <label className="text-gray-400 text-sm">Bet:</label>
            <div className="flex items-center gap-1">
              {[5, 10, 25, 50, 100].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setBetAmount(amt)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    betAmount === amt
                      ? "bg-yellow-500 text-black"
                      : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={spin}
            disabled={spinning || betAmount > user.balance}
            className="px-12 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold text-lg rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {spinning ? "Spinning..." : "SPIN"}
          </button>
        </div>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
        <h3 className="text-white font-semibold mb-4">Paytable</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(SYMBOL_EMOJI).map(([key, emoji]) => {
            const multipliers: Record<string, number> = { cherry: 2, lemon: 3, orange: 4, plum: 5, bell: 10, bar: 20, seven: 50, diamond: 100 };
            return (
              <div key={key} className="flex items-center gap-2 bg-gray-800 rounded-lg p-3">
                <span className="text-2xl">{emoji}</span>
                <div>
                  <p className="text-white text-sm capitalize">{key}</p>
                  <p className="text-yellow-400 text-xs">{multipliers[key]}x</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
