// components/Sidebar.tsx
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiHome } from "react-icons/hi";

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  return (
    <aside className="flex">
      <div className="z-20">
        <button
          onClick={() => setOpen((s) => !s)}
          className="p-2 m-2 rounded-md bg-white shadow"
          aria-label="toggle sidebar"
        >
          <HiMenu />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            key="sidebar"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 220, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-slate-50 h-screen p-4 shadow-inner"
          >
            <ul className="space-y-3">
              <li>
                <Link className="flex items-center gap-2 p-2 rounded hover:bg-white" href="/">
                  <HiHome /> <span>Dashboard</span>
                </Link>
              </li>
              <li><Link className="block p-2 rounded hover:bg-white" href="/posts">Posts</Link></li>
              <li><Link className="block p-2 rounded hover:bg-white" href="/users">Users</Link></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </aside>
  );
}
