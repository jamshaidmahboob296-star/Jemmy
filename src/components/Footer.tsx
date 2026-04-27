import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🎰</span>
              <span className="text-lg font-bold text-yellow-400">LUXBET</span>
            </div>
            <p className="text-gray-500 text-sm">
              Premium online casino experience with the best games and instant payouts.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Games</h4>
            <div className="space-y-2">
              <Link href="/games/slots" className="block text-sm text-gray-400 hover:text-yellow-400">Slots</Link>
              <Link href="/games/roulette" className="block text-sm text-gray-400 hover:text-yellow-400">Roulette</Link>
              <Link href="/games/blackjack" className="block text-sm text-gray-400 hover:text-yellow-400">Blackjack</Link>
              <Link href="/games/dice" className="block text-sm text-gray-400 hover:text-yellow-400">Dice</Link>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Support</h4>
            <div className="space-y-2">
              <Link href="#" className="block text-sm text-gray-400 hover:text-yellow-400">FAQ</Link>
              <Link href="#" className="block text-sm text-gray-400 hover:text-yellow-400">Contact Us</Link>
              <Link href="#" className="block text-sm text-gray-400 hover:text-yellow-400">Terms of Service</Link>
              <Link href="#" className="block text-sm text-gray-400 hover:text-yellow-400">Privacy Policy</Link>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Payment Methods</h4>
            <div className="flex flex-wrap gap-2">
              {["Visa", "Mastercard", "Bitcoin", "Stripe"].map((m) => (
                <span key={m} className="px-3 py-1 bg-gray-800 text-gray-400 text-xs rounded-md border border-gray-700">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            &copy; 2026 LUXBET Casino. For entertainment purposes only. Must be 18+ to play.
          </p>
          <p className="text-gray-600 text-xs mt-1">
            Gambling can be addictive. Play responsibly.
          </p>
        </div>
      </div>
    </footer>
  );
}
