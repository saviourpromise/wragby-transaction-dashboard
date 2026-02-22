"use client";

import { useEffect, useMemo, useState } from "react";

type Transaction = {
  id: number;
  amount: number;
  type: "credit" | "debit";
  status: "success" | "failed";
  date: string;
};

const mockTransactions: Transaction[] = [
  { id: 1, amount: 5000, type: "credit", status: "success", date: "2026-02-15" },
  { id: 2, amount: 2000, type: "debit", status: "failed", date: "2026-02-16" },
  { id: 3, amount: 12000, type: "credit", status: "success", date: "2026-02-17" },
];

function useTransactions() {
  const [data, setData] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockTransactions);
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return { data, loading };
}

const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);


export default function Home() {
  const { data: transactions, loading } = useTransactions();

  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("desc");

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (typeFilter !== "all") {
      result = result.filter((t) => t.type === typeFilter);
    }

    if (statusFilter !== "all") {
      result = result.filter((t) => t.status === statusFilter);
    }

    result.sort((a, b) => {
      const d1 = new Date(a.date).getTime();
      const d2 = new Date(b.date).getTime();
      return sortOrder === "asc" ? d1 - d2 : d2 - d1;
    });

    return result;
  }, [transactions, typeFilter, statusFilter, sortOrder]);


  const summary = useMemo(() => {
    const credits = transactions
      .filter((t) => t.type === "credit" && t.status === "success")
      .reduce((sum, t) => sum + t.amount, 0);

    const debits = transactions
      .filter((t) => t.type === "debit" && t.status === "failed")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      credits,
      debits,
      balance: credits - debits,
    };
  }, [transactions]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-700 h-20 flex items-center px-6">
        <h1 className="text-2xl text-white font-semibold">
          Wragby Transaction Dashboard
        </h1>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl shadow p-4">
            <p className="text-sm text-gray-500">Total Credits</p>
            <p className="text-xl font-bold text-green-600">
              {formatCurrency(summary.credits)}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-4">
            <p className="text-sm text-gray-500">Total Debits</p>
            <p className="text-xl font-bold text-red-600">
              {formatCurrency(summary.debits)}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-4">
            <p className="text-sm text-gray-500">Net Balance</p>
            <p className="text-xl font-bold">
              {formatCurrency(summary.balance)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-6">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="all">All Types</option>
            <option value="credit">Credit</option>
            <option value="debit">Debit</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="all">All Status</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>
        </div>

        <div className="bg-white rounded-2xl shadow overflow-hidden">
          {loading ? (
            <div className="p-8 text-center animate-pulse">Loading transactions...</div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Date</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((t) => (
                  <tr key={t.id} className="border-t">
                    <td className="p-3">{t.id}</td>
                    <td className="p-3">{formatCurrency(t.amount)}</td>
                    <td className="p-3 capitalize">{t.type}</td>
                    <td className="p-3 capitalize">{t.status}</td>
                    <td className="p-3">{t.date}</td>
                  </tr>
                ))}

                {filteredTransactions.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-gray-500">
                      No transactions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
