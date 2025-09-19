"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import Card from "../../components/Card";
import { useFetch } from "../../hooks/useFetch";
import { Post } from "../../types";
import Pagination from "@/components/Pagination";
import { usePagination } from "@/hooks/usePaginate";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeInOut" as const },
  },
};

const PAGE_SIZE = 9; 
const TOTAL_POSTS = 100;

export default function PostsPage() {
  const { page, totalPages, nextPage, prevPage } = usePagination({
    totalItems: TOTAL_POSTS,
    pageSize: PAGE_SIZE,
  });
  const [useBad, setUseBad] = useState(false);

  const GOOD_URL = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${PAGE_SIZE}`;
  const BAD_URL = `https://jsonplaceholder.typicode.com/invalid-posts?_page=${page}&_limit=${PAGE_SIZE}`;
  const url = useBad ? BAD_URL : GOOD_URL;

  const { data, loading, error, refetch } = useFetch<Post[]>(url);

  
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4"
      >
        <h2 className="text-3xl font-bold text-white tracking-tight">
          Latest Posts
        </h2>

        <div className="flex gap-3">
          <button
            onClick={() => setUseBad((s) => !s)}
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg shadow transition"
          >
            {useBad ? "Use Valid" : "Simulate Error"}
          </button>
          <button
            onClick={refetch}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow transition"
          >
            Refetch
          </button>
        </div>
      </motion.div>

      {error && (
        <div className="mb-4 text-white rounded-lg p-3 bg-red-500 text-lg font-medium">
          ⚠ Failed to load posts: {error}
        </div>
      )}
      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <div
              key={i}
              className="h-32 bg-gray-400 animate-pulse rounded-xl"
            />
          ))}
        </div>
      )}
      {!loading && !error && (
        <>
          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {data?.map((post) => (
              <motion.div
                key={post.id}
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  rotateZ: 0.5,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.3 }}
              >
                <Link href={`/posts/${post.id}`}>
                  <Card href={`/posts/${post.id}`} title={post.title.slice(0, 35)}>
                    {post.body.slice(0, 100)}…
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
           <Pagination
            page={page}
            totalPages={totalPages}
            onPrev={prevPage}
            onNext={nextPage}
          />
        </>
      )}
    </div>
  );
}
