"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiMenu,
  HiHome,
  HiX,
  HiUsers,
  HiNewspaper,
} from "react-icons/hi";

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setOpen(false); 
      } else {
        setOpen(true); 
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <aside className="flex h-screen flex-shrink-0">
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            key="sidebar"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 240, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            className="relative bg-slate-700 text-white h-screen shadow-xl flex flex-col"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 p-2 rounded-full hover:bg-slate-700 transition"
              aria-label="close sidebar"
            >
              <HiX size={22} />
            </button>

            
            <div className="px-5 pt-6 pb-4 text-xl font-semibold border-b border-slate-700">
              ZettaByte
            </div>

            
            <ul className="flex-1 overflow-y-auto p-4 space-y-2">
              <li>
                <Link
                  href="/"
                  className="flex items-center hover:bg-white hover:text-black transition duration-250 gap-3 px-3 py-2 rounded-md hover:bg-slate-700 transition"
                >
                  <HiHome size={20} /> Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/posts"
                  className="flex items-center hover:bg-white hover:text-black transition duration-250 gap-3 px-3 py-2 rounded-md hover:bg-slate-700 transition"
                >
                  <HiNewspaper size={20} /> Posts
                </Link>
              </li>
              <li>
                <Link
                  href="/users"
                  className="flex items-center hover:bg-white hover:text-black transition duration-250 gap-3 px-3 py-2 rounded-md hover:bg-slate-700 transition"
                >
                  <HiUsers size={20} /> Users
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
      {!open && (
        <div className="flex flex-col items-center bg-slate-700 h-screen w-16 shadow-xl">
          <button
            onClick={() => setOpen(true)}
            className="mt-3 p-2 rounded-full hover:bg-slate-700 transition text-white"
            aria-label="open sidebar"
          >
            <HiMenu size={22} />
          </button>

          {/* Optional: just icons in collapsed mode */}
          <nav className="mt-6 flex flex-col gap-6 text-white">
            <Link href="/" className="hover:text-slate-400">
              <HiHome size={22} />
            </Link>
            <Link href="/posts" className="hover:text-slate-400">
              <HiNewspaper size={22} />
            </Link>
            <Link href="/users" className="hover:text-slate-400">
              <HiUsers size={22} />
            </Link>
          </nav>
        </div>
      )}
    </aside>
  );
}
