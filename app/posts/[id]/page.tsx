"use client";

import { useFetch } from "../../../hooks/useFetch";
import { Post } from "../../../types";
import { motion } from "framer-motion";
import React from "react";
import { FaLeftLong } from "react-icons/fa6";

type ParamsType = { id: string };

type Props = { params: Promise<ParamsType> };

export default function PostDetail({ params }: Props) {
const { id } = React.use(params as unknown as Promise<ParamsType>);

  const url = `https://jsonplaceholder.typicode.com/posts/${id}`;
  const { data, loading, error } = useFetch<Post>(url);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
      <button
        className="mb-3 px-4 py-2 flex items-center gap-2 rounded-md bg-orange-600 text-white shadow hover:bg-orange-700 transition-colors duration-200"
        onClick={() => history.back()}
      >
        <FaLeftLong className="text-white" /> <span>Back</span>
      </button>

      {loading && (
        <motion.div
          className="flex justify-center items-center text-slate-300 text-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.span
            className="mr-1"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            Loading
          </motion.span>
          <motion.span
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
          >
            .
          </motion.span>
          <motion.span
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
          >
            .
          </motion.span>
          <motion.span
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
          >
            .
          </motion.span>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-red-500 text-white p-4 rounded-lg text-lg text-center shadow-md"
        >
          Failed to load post: {error}
        </motion.div>
      )}

      {data && (
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6 sm:p-8
                     hover:shadow-2xl transition-shadow duration-300"
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4 leading-snug">
            {data.title}
          </h1>

          <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
            {data.body}
          </p>
        </motion.article>
      )}
    </div>
  );
}
