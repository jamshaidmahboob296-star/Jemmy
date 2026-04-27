"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthContext";
import Link from "next/link";

interface GameSession {
  id: string;
  game: string;
  betAmount: number;
  result: string;
  payout: number;
  createdAt: string;
}

export default function ProfilePage() {
  const { user } = useAuth();
  const [gameSessions, setGameSessions] = useState<GameSession[]>([]);
  const [stats, setStats] = useState({ totalGames: 0, totalWon: 0, totalBet: 0, winRate: 0 });

  useEffect(() => {
    if (user) {
      fetch("/api/games/history")
        .then((r) => r.json())
        .then((data) => {
          const sessions: GameSession[] = data.sessions || [];
          setGameSessions(sessions);
          const totalGames = sessions.length;
          const totalWon = sessions.filter((s) => s.result === "win").length;
          const totalBet = sessions.reduce((sum, s) => sum + s.betAmount, 0);
          setStats({
            totalGames,
            totalWon,
            totalBet,
            winRate: totalGames > 0 ? (totalWon / totalGames) * 100 : 0,
          });
        })
        .catch(() => {});
    }
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">👤</span>
          <h2 className="text-2xl font-bold text-white mt-4">Login to View Profile</h2>
          <Link href="/login" className="mt-4 inline-block px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-slide-in">
      <h1 className="text-3xl font-bold text-white mb-8">👤 Profile</h1>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-black font-bold text-2xl">
            {user.username[0].toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{user.username}</h2>
            <p className="text-gray-400">{user.email}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Games", value: stats.totalGames.toString(), icon: "🎮" },
          { label: "Games Won", value: stats.totalWon.toString(), icon: "🏆" },
          { label: "Win Rate", value: `${stats.winRate.toFixed(1)}%`, icon: "📊" },
          { label: "Total Wagered", value: `$${stats.totalBet.toFixed(0)}`, icon: "💰" },
        ].map((stat) => (
          <div key={stat.label} className="bg-gray-900 rounded-xl border border-gray-800 p-4 text-center">
            <span className="text-2xl">{stat.icon}</span>
            <p className="text-xl font-bold text-white mt-2">{stat.value}</p>
            <p className="text-gray-400 text-xs mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
        <h3 className="text-white font-semibold mb-4">Recent Games</h3>
        {gameSessions.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No games played yet</p>
        ) : (
          <div className="space-y-2">
            {gameSessions.slice(0, 20).map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    {session.game === "slots" ? "🎰" : session.game === "roulette" ? "🎡" : session.game === "blackjack" ? "🃏" : "🎲"}
                  </span>
                  <div>
                    <p className="text-white text-sm capitalize">{session.game}</p>
                    <p className="text-gray-500 text-xs">{new Date(session.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`font-bold text-sm ${session.result === "win" ? "text-green-400" : "text-red-400"}`}>
                    {session.result === "win" ? `+$${session.payout.toFixed(2)}` : `-$${session.betAmount.toFixed(2)}`}
                  </span>
                  <p className="text-gray-500 text-xs">Bet: ${session.betAmount.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
