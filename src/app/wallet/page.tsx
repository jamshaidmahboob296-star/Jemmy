"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthContext";
import Link from "next/link";

interface Transaction {
  id: string;
  type: string;
  amount: number;
  status: string;
  description: string;
  createdAt: string;
}

export default function WalletPage() {
  const { user, refreshBalance } = useAuth();
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("card");
  const [depositing, setDepositing] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (user) {
      fetch("/api/games/history")
        .then((r) => r.json())
        .then((data) => setTransactions(data.transactions || []))
        .catch(() => {});
    }
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">💳</span>
          <h2 className="text-2xl font-bold text-white mt-4">Login to Access Wallet</h2>
          <Link href="/login" className="mt-4 inline-block px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const handleDeposit = async () => {
    const depositAmount = parseFloat(amount);
    if (!depositAmount || depositAmount <= 0) {
      setError("Enter a valid amount");
      return;
    }
    setDepositing(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/wallet/deposit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: depositAmount, method }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSuccess(`Successfully deposited $${depositAmount.toFixed(2)}`);
      setAmount("");
      await refreshBalance();

      const historyRes = await fetch("/api/games/history");
      const historyData = await historyRes.json();
      setTransactions(historyData.transactions || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Deposit failed");
    } finally {
      setDepositing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-slide-in">
      <h1 className="text-3xl font-bold text-white mb-8">💳 Wallet</h1>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-2xl border border-yellow-600/30 p-6">
          <p className="text-gray-400 text-sm">Current Balance</p>
          <p className="text-4xl font-bold text-white mt-2">${user.balance.toFixed(2)}</p>
          <p className="text-yellow-400 text-sm mt-1">USD</p>
        </div>

        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
          <h3 className="text-white font-semibold mb-4">Quick Deposit</h3>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-3 py-2 rounded-lg mb-3 text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-3 py-2 rounded-lg mb-3 text-sm">
              {success}
            </div>
          )}

          <div className="space-y-3">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount in USD"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
            />
            <div className="grid grid-cols-4 gap-2">
              {["card", "crypto", "bank", "paypal"].map((m) => (
                <button
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`py-2 rounded-lg text-xs font-medium capitalize transition-all ${
                    method === m ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-400"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              onClick={handleDeposit}
              disabled={depositing}
              className="w-full py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition-all disabled:opacity-50"
            >
              {depositing ? "Processing..." : "Deposit"}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
        <h3 className="text-white font-semibold mb-4">Transaction History</h3>
        {transactions.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No transactions yet</p>
        ) : (
          <div className="space-y-2">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    {tx.type === "deposit" ? "💰" : tx.type === "bet" ? "🎮" : tx.type === "win" ? "🏆" : "💸"}
                  </span>
                  <div>
                    <p className="text-white text-sm">{tx.description}</p>
                    <p className="text-gray-500 text-xs">{new Date(tx.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <span className={`font-bold text-sm ${tx.amount >= 0 ? "text-green-400" : "text-red-400"}`}>
                  {tx.amount >= 0 ? "+" : ""}${tx.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
