"use client";

import { useState } from "react";
import { useAuth } from "@/components/AuthContext";
import Link from "next/link";

export default function DicePage() {
  const { user, updateBalance } = useAuth();
  const [betAmount, setBetAmount] = useState(10);
  const [target, setTarget] = useState<"over" | "under">("over");
  const [threshold, setThreshold] = useState(50);
  const [rolling, setRolling] = useState(false);
  const [result, setResult] = useState<{ roll: number; won: boolean; payout: number; multiplier: number } | null>(null);

  const winChance = target === "over" ? 100 - threshold : threshold - 1;
  const potentialMultiplier = winChance > 0 ? (96 / winChance).toFixed(4) : "0";

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">🎲</span>
          <h2 className="text-2xl font-bold text-white mt-4">Login to Play Dice</h2>
          <Link href="/login" className="mt-4 inline-block px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const roll = async () => {
    if (rolling || betAmount > user.balance) return;
    setRolling(true);
    setResult(null);

    try {
      const res = await fetch("/api/games/play", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ game: "dice", betAmount, options: { target, threshold } }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setTimeout(() => {
        setResult({
          roll: data.details.roll,
          won: data.result === "win",
          payout: data.payout,
          multiplier: data.multiplier,
        });
        updateBalance(data.balance);
        setRolling(false);
      }, 1000);
    } catch {
      setRolling(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-slide-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white">🎲 Lucky Dice</h1>
        <p className="text-gray-400 mt-2">Predict the outcome and win!</p>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8 mb-6">
        <div className="flex justify-center mb-8">
          <div
            className={`w-32 h-32 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-yellow-600/30 flex items-center justify-center ${
              rolling ? "animate-bounce" : ""
            }`}
          >
            {result ? (
              <span
                className={`text-5xl font-bold ${
                  result.won ? "text-green-400" : "text-red-400"
                }`}
              >
                {result.roll}
              </span>
            ) : (
              <span className="text-5xl">🎲</span>
            )}
          </div>
        </div>

        {result && (
          <div
            className={`mb-6 p-4 rounded-xl text-center animate-bounce-in ${
              result.won ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30"
            }`}
          >
            {result.won ? (
              <p className="text-green-400 text-lg font-bold">
                WIN! Roll: {result.roll} | Payout: ${result.payout.toFixed(2)} ({result.multiplier}x)
              </p>
            ) : (
              <p className="text-red-400 text-lg font-bold">
                Rolled {result.roll} - needed {target} {threshold}
              </p>
            )}
          </div>
        )}

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Predict</label>
            <div className="flex gap-2">
              <button
                onClick={() => setTarget("over")}
                className={`flex-1 py-3 rounded-lg font-bold transition-all ${
                  target === "over" ? "bg-green-600 text-white" : "bg-gray-800 text-gray-400"
                }`}
              >
                Roll Over
              </button>
              <button
                onClick={() => setTarget("under")}
                className={`flex-1 py-3 rounded-lg font-bold transition-all ${
                  target === "under" ? "bg-red-600 text-white" : "bg-gray-800 text-gray-400"
                }`}
              >
                Roll Under
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Threshold: {threshold}</span>
              <span className="text-yellow-400">Win chance: {winChance}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="95"
              value={threshold}
              onChange={(e) => setThreshold(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>5</span>
              <span>50</span>
              <span>95</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 bg-gray-800 rounded-xl">
            <div>
              <p className="text-gray-400 text-sm">Multiplier</p>
              <p className="text-yellow-400 text-xl font-bold">{potentialMultiplier}x</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Win Chance</p>
              <p className="text-white text-xl font-bold">{winChance}%</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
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
              onClick={roll}
              disabled={rolling || betAmount > user.balance}
              className="px-12 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold text-lg rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all disabled:opacity-50"
            >
              {rolling ? "Rolling..." : "ROLL"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
