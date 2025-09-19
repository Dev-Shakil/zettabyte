"use client";
import React from "react";
import { useFetch } from "../../hooks/useFetch";
import { User } from "../../types";
import Modal from "../../components/Modal";
import { motion, AnimatePresence } from "framer-motion";
import { HiSearch } from "react-icons/hi";

export default function UsersPage() {
  const { data, loading, error, refetch } = useFetch<User[]>(
    "https://jsonplaceholder.typicode.com/users"
  );
  const [selected, setSelected] = React.useState<User | null>(null);
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    if (!data) return [];
    return data.filter(
      (u) =>
        u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.email.toLowerCase().includes(query.toLowerCase())
    );
  }, [data, query]);

  const rowVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
        <h2 className="text-2xl font-bold text-white">Users</h2>
        <div className="flex gap-3">
          <button
            onClick={refetch}
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg shadow transition"
          >
            Refetch
          </button>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative mb-2 max-w-md"
      >
        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 bg-white pr-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
        />
      </motion.div>
      {error && (
        <div className="mb-4 text-white rounded-lg p-2 bg-red-600 text-lg font-medium">
          ⚠ Failed to load users: {error}
        </div>
      )}
      {loading && (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Company</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="p-3">
                    <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                  </td>
                  <td className="p-3">
                    <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                  </td>
                  <td className="p-3">
                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !error && (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Company</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.map((u) => (
                  <motion.tr
                    key={u.id}
                    variants={rowVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    onClick={() => setSelected(u)}
                    className="cursor-pointer hover:bg-slate-100 border-b border-gray-700 transition"
                  >
                    <td className="p-3">{u.name}</td>
                    <td className="p-3">{u.email}</td>
                    <td className="p-3">{u.company?.name}</td>
                  </motion.tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={3} className="p-4 text-center text-slate-500">
                      No users found.
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)}>
  {selected && (
    <div className="space-y-2 py-3">
      <h3 className="text-2xl font-bold text-slate-800">{selected.name}</h3>
      <p className="text-slate-700"><strong>Email:</strong> {selected.email}</p>
      <p className="text-slate-700"><strong>Phone:</strong> {selected.phone}</p>
      <p className="text-slate-700"><strong>Company:</strong> {selected.company?.name}</p>
      <p className="mt-3 text-sm text-slate-500">
        Click the red button or outside the modal to close.
      </p>
    </div>
  )}
</Modal>
    </div>
  );
}
