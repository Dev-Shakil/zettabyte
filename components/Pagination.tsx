"use client";
import React from "react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}

export default function Pagination({
  page,
  totalPages,
  onPrev,
  onNext,
  className = "",
}: PaginationProps) {
  return (
    <div className={`flex justify-center items-center gap-4 mt-8 ${className}`}>
      <button
        onClick={onPrev}
        disabled={page === 1}
        className="px-4 py-2 bg-gray-700 text-white rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Prev
      </button>

      <span className="text-white">
        Page {page} of {totalPages}
      </span>

      <button
        onClick={onNext}
        disabled={page === totalPages}
        className="px-4 py-2 bg-gray-700 text-white rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  );
}
