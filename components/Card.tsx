"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaRegArrowAltCircleRight } from "react-icons/fa";

type Props = {
  title: string;
  children?: React.ReactNode;
  href?: string;
  onClick?: () => void;
};

export default function Card({ title, children, href, onClick }: Props) {
  return (
    <motion.div
  layout
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ y: -6, boxShadow: "0 12px 30px rgba(0,0,0,0.25)" }}
  transition={{ type: "spring", stiffness: 150, damping: 15 }}
  onClick={onClick}
  className="relative w-full max-w-sm rounded-2xl p-6
             bg-gradient-to-br from-violet-100 via-pink-100 to-rose-100
             shadow-lg cursor-pointer text-gray-800 overflow-hidden"
>
  
  <div className="absolute inset-0 rounded-2xl bg-white/30 backdrop-blur-sm"></div>

  <div className="relative z-10 space-y-4">
    
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
      className="flex items-center gap-2 text-2xl font-bold text-gray-700"
    >
      <FaRegArrowAltCircleRight className="w-7 h-7 text-purple-400" />
      {title}
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="text-sm leading-relaxed text-gray-600"
    >
      {children}
    </motion.div>

    
    {href && (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="inline-flex items-center gap-1 mt-4 px-4 py-2
                   bg-purple-200/60 hover:bg-purple-200/80
                   text-purple-700 font-semibold
                   rounded-full shadow-md backdrop-blur-sm
                   transition-colors duration-200"
      >
        Read More
        <FaRegArrowAltCircleRight className="w-5 h-5" />
      </motion.button>
    )}
  </div>
</motion.div>

  );
}
