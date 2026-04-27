"use client";

import GameCard from "@/components/GameCard";
import Link from "next/link";
import { useAuth } from "@/components/AuthContext";

const FEATURED_GAMES = [
  { title: "Mega Slots", description: "Spin to win big jackpots", icon: "🎰", href: "/games/slots", gradient: "from-purple-600 to-pink-600", tag: "HOT" },
  { title: "European Roulette", description: "Classic wheel of fortune", icon: "🎡", href: "/games/roulette", gradient: "from-red-600 to-orange-600", tag: "POPULAR" },
  { title: "Blackjack 21", description: "Beat the dealer", icon: "🃏", href: "/games/blackjack", gradient: "from-green-600 to-emerald-600" },
  { title: "Lucky Dice", description: "Roll and predict", icon: "🎲", href: "/games/dice", gradient: "from-blue-600 to-cyan-600", tag: "NEW" },
];

const LIVE_STATS = [
  { label: "Online Players", value: "12,847" },
  { label: "Games Today", value: "284,592" },
  { label: "Total Jackpot", value: "$2.4M" },
  { label: "Biggest Win", value: "$142,500" },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="animate-slide-in">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-b border-gray-800">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIj48Y2lyY2xlIGN4PSIxMCIgY3k9IjEwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCBmaWxsPSJ1cmwoI2EpIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIvPjwvc3ZnPg==')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-yellow-600/20 text-yellow-400 px-4 py-1.5 rounded-full text-sm mb-6 border border-yellow-600/30">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Live Now
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              The Ultimate<br />
              <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 bg-clip-text text-transparent">
                Casino Experience
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 max-w-xl mx-auto">
              Play premium casino games with instant payouts. Slots, Roulette, Blackjack, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!user ? (
                <>
                  <Link
                    href="/register"
                    className="px-8 py-3.5 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-xl text-lg hover:from-yellow-400 hover:to-yellow-500 transition-all animate-pulse-glow"
                  >
                    Start Playing - Get $1000 Free
                  </Link>
                  <Link
                    href="/login"
                    className="px-8 py-3.5 border border-gray-600 text-white font-medium rounded-xl text-lg hover:bg-gray-800 transition-colors"
                  >
                    Sign In
                  </Link>
                </>
              ) : (
                <Link
                  href="/games/slots"
                  className="px-8 py-3.5 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-xl text-lg hover:from-yellow-400 hover:to-yellow-500 transition-all animate-pulse-glow"
                >
                  Play Now
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900/50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {LIVE_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-yellow-400">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Featured Games</h2>
          <Link href="/games/slots" className="text-yellow-400 text-sm hover:text-yellow-300">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_GAMES.map((game) => (
            <GameCard key={game.title} {...game} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-yellow-600/10 via-orange-600/10 to-red-600/10 rounded-2xl border border-yellow-600/20 p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Welcome Bonus Package</h2>
              <p className="text-gray-400 mb-6">
                Sign up today and receive $1,000 in free credits to try all our games. No deposit required!
              </p>
              <ul className="space-y-3 mb-6">
                {["$1,000 Free Credits", "100% First Deposit Match", "Daily Free Spins", "VIP Cashback Rewards"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-300">
                    <span className="text-yellow-400">★</span>
                    {item}
                  </li>
                ))}
              </ul>
              {!user && (
                <Link
                  href="/register"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all"
                >
                  Claim Bonus
                </Link>
              )}
            </div>
            <div className="text-center">
              <div className="text-8xl mb-4">🎁</div>
              <p className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                $1,000
              </p>
              <p className="text-gray-400 mt-2">Free Credits</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Why Choose LUXBET?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: "⚡", title: "Instant Payouts", desc: "Withdraw your winnings instantly via multiple payment methods" },
            { icon: "🔒", title: "Secure & Fair", desc: "Provably fair gaming with industry-standard encryption" },
            { icon: "🎯", title: "24/7 Support", desc: "Our support team is available around the clock to help you" },
          ].map((feature) => (
            <div key={feature.title} className="text-center p-6 bg-gray-900/50 rounded-2xl border border-gray-800">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
