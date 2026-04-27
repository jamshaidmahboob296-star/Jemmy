"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const GAME_LINKS = [
  { href: "/games/slots", label: "Slots", icon: "🎰" },
  { href: "/games/roulette", label: "Roulette", icon: "🎡" },
  { href: "/games/blackjack", label: "Blackjack", icon: "🃏" },
  { href: "/games/dice", label: "Dice", icon: "🎲" },
];

const OTHER_LINKS = [
  { href: "/promotions", label: "Promotions", icon: "🎁" },
  { href: "/wallet", label: "Wallet", icon: "💳" },
  { href: "/profile", label: "Profile", icon: "👤" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:block w-56 bg-gray-900/50 border-r border-gray-800 min-h-[calc(100vh-64px)]">
      <div className="p-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Games</h3>
        <nav className="space-y-1">
          {GAME_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                pathname === link.href
                  ? "bg-yellow-600/20 text-yellow-400 border border-yellow-600/30"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <span className="text-lg">{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 mt-6">Account</h3>
        <nav className="space-y-1">
          {OTHER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                pathname === link.href
                  ? "bg-yellow-600/20 text-yellow-400 border border-yellow-600/30"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <span className="text-lg">{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-8 p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-xl border border-yellow-600/30">
          <p className="text-yellow-400 text-sm font-semibold mb-1">Welcome Bonus</p>
          <p className="text-gray-400 text-xs">Get $1000 free credits when you sign up!</p>
        </div>
      </div>
    </aside>
  );
}
