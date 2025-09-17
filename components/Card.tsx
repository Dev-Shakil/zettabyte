// components/Card.tsx
import React from "react";
import { motion } from "framer-motion";

type Props = {
  title: string;
  children?: React.ReactNode;
  href?: string;
  onClick?: () => void;
};

export default function Card({ title, children, href, onClick }: Props) {
  const root = href ? "a" : "div";
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="bg-white rounded-2xl shadow p-4"
      onClick={onClick}
    >
      <div className="text-lg font-semibold mb-2">{title}</div>
      <div className="text-sm text-slate-600">{children}</div>
    </motion.div>
  );
}
