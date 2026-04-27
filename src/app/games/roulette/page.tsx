"use client";

import { useState } from "react";
import { useAuth } from "@/components/AuthContext";
import Link from "next/link";

type BetType = "color" | "number" | "even_odd" | "half";

export default function RoulettePage() {
  const { user, updateBalance } = useAuth();
  const [betAmount, setBetAmount] = useState(10);
  const [betType, setBetType] = useState<BetType>("color");
  const [betValue, setBetValue] = useState("red");
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<{ number: number; color: string; payout: number; won: boolean } | null>(null);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">🎡</span>
          <h2 className="text-2xl font-bold text-white mt-4">Login to Play Roulette</h2>
          <Link href="/login" className="mt-4 inline-block px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const placeBet = async () => {
    if (spinning || betAmount > user.balance) return;
    setSpinning(true);
    setResult(null);

    try {
      const res = await fetch("/api/games/play", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          game: "roulette",
          betAmount,
          options: { bet: { type: betType, value: betValue } },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setTimeout(() => {
        setResult({
          number: data.details.number,
          color: data.details.color,
          payout: data.payout,
          won: data.result === "win",
        });
        updateBalance(data.balance);
        setSpinning(false);
      }, 2000);
    } catch {
      setSpinning(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-slide-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white">🎡 European Roulette</h1>
        <p className="text-gray-400 mt-2">Place your bets and spin the wheel!</p>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8 mb-6">
        <div className="flex justify-center mb-8">
          <div
            className={`w-48 h-48 rounded-full bg-gradient-to-br from-green-900 to-green-800 border-4 border-yellow-600 flex items-center justify-center ${
              spinning ? "animate-spin" : ""
            }`}
          >
            {result ? (
              <div className="text-center">
                <span
                  className={`text-5xl font-bold ${
                    result.color === "red" ? "text-red-500" : result.color === "black" ? "text-white" : "text-green-400"
                  }`}
                >
                  {result.number}
                </span>
                <p className="text-sm text-gray-300 capitalize mt-1">{result.color}</p>
              </div>
            ) : (
              <span className="text-6xl">🎡</span>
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
              <p className="text-green-400 text-lg font-bold">WIN! ${result.payout.toFixed(2)}</p>
            ) : (
              <p className="text-red-400 text-lg font-bold">
                No luck! Ball landed on {result.number} ({result.color})
              </p>
            )}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Bet Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(["color", "number", "even_odd", "half"] as BetType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setBetType(type);
                    if (type === "color") setBetValue("red");
                    if (type === "number") setBetValue("0");
                    if (type === "even_odd") setBetValue("even");
                    if (type === "half") setBetValue("1-18");
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                    betType === type ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  {type.replace("_", "/")}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Your Bet</label>
            {betType === "color" && (
              <div className="flex gap-2">
                <button
                  onClick={() => setBetValue("red")}
                  className={`flex-1 py-3 rounded-lg font-bold ${
                    betValue === "red" ? "bg-red-600 text-white" : "bg-gray-800 text-red-400"
                  }`}
                >
                  Red
                </button>
                <button
                  onClick={() => setBetValue("black")}
                  className={`flex-1 py-3 rounded-lg font-bold ${
                    betValue === "black" ? "bg-gray-700 text-white border-2 border-white" : "bg-gray-800 text-gray-400"
                  }`}
                >
                  Black
                </button>
              </div>
            )}
            {betType === "number" && (
              <input
                type="number"
                min="0"
                max="36"
                value={betValue}
                onChange={(e) => setBetValue(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-500"
              />
            )}
            {betType === "even_odd" && (
              <div className="flex gap-2">
                <button
                  onClick={() => setBetValue("even")}
                  className={`flex-1 py-3 rounded-lg font-bold ${
                    betValue === "even" ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-400"
                  }`}
                >
                  Even
                </button>
                <button
                  onClick={() => setBetValue("odd")}
                  className={`flex-1 py-3 rounded-lg font-bold ${
                    betValue === "odd" ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-400"
                  }`}
                >
                  Odd
                </button>
              </div>
            )}
            {betType === "half" && (
              <div className="flex gap-2">
                <button
                  onClick={() => setBetValue("1-18")}
                  className={`flex-1 py-3 rounded-lg font-bold ${
                    betValue === "1-18" ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-400"
                  }`}
                >
                  1-18
                </button>
                <button
                  onClick={() => setBetValue("19-36")}
                  className={`flex-1 py-3 rounded-lg font-bold ${
                    betValue === "19-36" ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-400"
                  }`}
                >
                  19-36
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center pt-4">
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
              onClick={placeBet}
              disabled={spinning || betAmount > user.balance}
              className="px-12 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold text-lg rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all disabled:opacity-50"
            >
              {spinning ? "Spinning..." : "SPIN"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
