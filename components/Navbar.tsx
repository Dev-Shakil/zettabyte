"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { HiUserCircle, HiChevronDown } from "react-icons/hi";
import { useState } from "react";
import { GrGoogle } from "react-icons/gr";
import { DiGithub } from "react-icons/di";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <nav className="w-full sticky top-0 z-50 bg-slate-600 text-white px-6 py-3 flex justify-end items-center shadow-md relative">
      {status === "loading" ? (
        <span className="text-sm text-gray-300">Checking auth...</span>
      ) : session ? (
        <div className="flex items-center gap-3">
          <HiUserCircle size={24} />
          <span className="text-sm font-medium truncate max-w-xs">
            {session.user?.name || session.user?.email}
          </span>
          <button
            onClick={() => signOut()}
            className="px-3 py-1 bg-red-600 hover:bg-red-500 rounded transition text-sm"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="relative">
          <button
            onClick={() => setOpenMenu((prev) => !prev)}
            className="px-3 py-1 bg-orange-600 hover:bg-orange-500 rounded transition text-sm flex items-center gap-1"
          >
            Login <HiChevronDown />
          </button>
          {openMenu && (
            <div className="absolute right-0 mt-2 w-60 bg-white text-black rounded shadow-lg z-50">
              <button
                onClick={() => signIn("google")}
                className="w-full flex items-center gap-2 text-left px-4 py-2 hover:bg-gray-200 rounded-t"
              >
                <GrGoogle/> <span className="text-md">Sign in with Google</span>
              </button>
              <button
                onClick={() => signIn("github")}
                className="w-full flex items-center gap-2 text-left px-4 py-2 hover:bg-gray-200 rounded-b"
              >
                <DiGithub className="text-2xl" /> <span className="text-md">Sign in with GitHub</span>
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
