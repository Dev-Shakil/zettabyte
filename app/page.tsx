"use client";
import React from "react";
import { motion } from "framer-motion";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import Card from "../components/Card";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function HomePage() {
  // Chart data
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Monthly Revenue",
        data: [10, 14, 12, 18, 20, 24],
        
        borderColor: "#6366f1",
        backgroundColor: "rgba(99,102,241,0.2)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    maintainAspectRatio: false,
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: "#e2e8f0" } },
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center sm:text-left"
      >
        <h1 className="text-3xl font-bold text-slate-200">
          Welcome to the Dashboard
        </h1>
        <p className="text-slate-200 mt-2">
          Have a Look of All around Your Business 
        </p>
      </motion.header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Active Users */}
        <Card title="Active Users">
          <div className="flex items-end gap-3">
            <div className="text-3xl font-semibold">1,234</div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2 }}
              className="origin-left bg-green-400 h-2 rounded w-20"
            />
          </div>
        </Card>

        {/* Monthly Revenue */}
        <Card title="Monthly Revenue">
          <div className="text-3xl font-semibold text-indigo-600">৳ 85,000</div>
        </Card>

        {/* Tasks */}
        <Card title="Tasks">
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
            }}
          >
            {["Design", "Development", "Testing"].map((t) => (
              <motion.li
                key={t}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="py-1 text-slate-700"
              >
                • {t}
              </motion.li>
            ))}
          </motion.ul>
        </Card>
      </div>
      <div className="bg-white p-5 w-full rounded-lg">
        <motion.h3>Revenue Growth (Last 6 Months) </motion.h3>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="h-96 w-full"
        >
          <Line data={data} options={options} />
        </motion.div>
      </div>
    </div>
  );
}
