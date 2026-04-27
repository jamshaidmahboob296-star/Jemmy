"use client";

import Link from "next/link";

const PROMOTIONS = [
  {
    title: "Welcome Bonus",
    description: "$1,000 free credits when you sign up! No deposit required.",
    icon: "🎁",
    gradient: "from-yellow-600/20 to-orange-600/20",
    border: "border-yellow-600/30",
    cta: "Claim Now",
    href: "/register",
  },
  {
    title: "100% Deposit Match",
    description: "Double your first deposit up to $5,000. Use code: FIRST100",
    icon: "💰",
    gradient: "from-green-600/20 to-emerald-600/20",
    border: "border-green-600/30",
    cta: "Deposit Now",
    href: "/wallet",
  },
  {
    title: "Daily Free Spins",
    description: "Get 50 free spins every day on our featured slot machines.",
    icon: "🎰",
    gradient: "from-purple-600/20 to-pink-600/20",
    border: "border-purple-600/30",
    cta: "Play Slots",
    href: "/games/slots",
  },
  {
    title: "Cashback Rewards",
    description: "Get 10% cashback on all losses every week. Automatically credited!",
    icon: "🔄",
    gradient: "from-blue-600/20 to-cyan-600/20",
    border: "border-blue-600/30",
    cta: "Learn More",
    href: "#",
  },
  {
    title: "VIP Program",
    description: "Exclusive rewards, higher limits, and personal account manager for VIP members.",
    icon: "👑",
    gradient: "from-amber-600/20 to-yellow-600/20",
    border: "border-amber-600/30",
    cta: "Join VIP",
    href: "#",
  },
  {
    title: "Refer a Friend",
    description: "Earn $100 for every friend who signs up and makes a deposit.",
    icon: "🤝",
    gradient: "from-red-600/20 to-rose-600/20",
    border: "border-red-600/30",
    cta: "Invite Friends",
    href: "#",
  },
];

export default function PromotionsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-slide-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white">🎁 Promotions & Bonuses</h1>
        <p className="text-gray-400 mt-2">Take advantage of our exclusive offers</p>
      </div>

      <div className="grid gap-6">
        {PROMOTIONS.map((promo) => (
          <div
            key={promo.title}
            className={`bg-gradient-to-r ${promo.gradient} rounded-2xl border ${promo.border} p-6 flex flex-col sm:flex-row items-center gap-6`}
          >
            <span className="text-5xl">{promo.icon}</span>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-xl font-bold text-white">{promo.title}</h3>
              <p className="text-gray-400 mt-1">{promo.description}</p>
            </div>
            <Link
              href={promo.href}
              className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all whitespace-nowrap"
            >
              {promo.cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
