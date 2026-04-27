"use client";

import Link from "next/link";

interface GameCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  gradient: string;
  tag?: string;
}

export default function GameCard({ title, description, icon, href, gradient, tag }: GameCardProps) {
  return (
    <Link href={href} className="group block">
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-6 h-48 flex flex-col justify-between transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-2xl group-hover:shadow-yellow-600/20`}
      >
        {tag && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
            {tag}
          </span>
        )}
        <div className="text-5xl">{icon}</div>
        <div>
          <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
          <p className="text-white/70 text-sm">{description}</p>
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
      </div>
    </Link>
  );
}
