"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  TrendingUp,
  ShoppingCart,
  Receipt,
  BarChart3,
  Wifi,
} from "lucide-react";
import Button from "@/app/components/ui/Button";
import Badge from "@/app/components/ui/Badge";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

function POSDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      className="relative w-full max-w-xl mx-auto"
    >
      {/* Floating glow blobs */}
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary-400/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main dashboard card */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden"
        role="img"
        aria-label="Denura POS Dashboard mockup"
      >
        {/* Dashboard header */}
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 px-5 py-4 flex items-center justify-between">
          <div>
            <p className="text-white/70 text-xs font-medium">Dashboard Overview</p>
            <p className="text-white font-bold text-base">Spice Garden Restaurant</p>
          </div>
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5 text-white/80" />
            <span className="text-white/80 text-xs">Live</span>
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 p-4">
          {[
            { label: "Today's Sales", value: "₹24,580", trend: "+12%", color: "text-primary-600" },
            { label: "Orders", value: "143", trend: "+8%", color: "text-secondary-600" },
            { label: "Avg. Bill", value: "₹172", trend: "+5%", color: "text-green-600" },
          ].map((stat) => (
            <div key={stat.label} className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
              <p className={`text-base font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-green-500 font-medium flex items-center gap-0.5 mt-0.5">
                <TrendingUp className="w-3 h-3" /> {stat.trend}
              </p>
            </div>
          ))}
        </div>

        {/* Recent orders */}
        <div className="px-4 pb-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Recent Orders</p>
          <div className="space-y-2">
            {[
              { table: "Table 4", items: "Butter Chicken, Naan ×2", amount: "₹480", status: "Served", color: "bg-green-100 text-green-700" },
              { table: "Table 7", items: "Paneer Tikka, Biryani", amount: "₹620", status: "Billing", color: "bg-primary-100 text-primary-700" },
              { table: "Takeaway", items: "Veg Combo, Cold Coffee", amount: "₹290", status: "Ready", color: "bg-amber-100 text-amber-700" },
            ].map((order) => (
              <div key={order.table} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Receipt className="w-3.5 h-3.5 text-primary-500" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">{order.table}</p>
                    <p className="text-xs text-gray-400 truncate max-w-[130px]">{order.items}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-gray-800">{order.amount}</p>
                  <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${order.color}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom nav mockup */}
        <div className="border-t border-gray-100 px-4 py-3 flex justify-around">
          {[
            { icon: ShoppingCart, label: "Orders" },
            { icon: Receipt, label: "Billing" },
            { icon: BarChart3, label: "Reports" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
                label === "Billing" ? "text-primary-600 bg-primary-50" : "text-gray-400"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Floating notification card */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute -right-4 top-16 bg-white rounded-xl shadow-card border border-gray-100 px-4 py-3 flex items-center gap-3 max-w-[180px]"
      >
        <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-4 h-4 text-green-600" />
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-800">Bill Generated</p>
          <p className="text-xs text-gray-400">Table 4 — ₹480</p>
        </div>
      </motion.div>

      {/* Floating rating card */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute -left-4 bottom-12 bg-white rounded-xl shadow-card border border-gray-100 px-4 py-3"
      >
        <div className="flex items-center gap-2 mb-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
          ))}
        </div>
        <p className="text-xs font-semibold text-gray-800">4.9 Rating</p>
        <p className="text-xs text-gray-400">From 200+ restaurants</p>
      </motion.div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/60 via-background to-secondary-50/40 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent" />

      {/* Decorative circles */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-secondary-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <Badge>
                <CheckCircle2 className="w-3.5 h-3.5" />
                Helping restaurants streamline operations
              </Badge>
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight"
            >
              Restaurant Billing{" "}
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                Made Simple
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg"
            >
              Manage billing, orders, sales, inventory, and customer experience
              from one powerful platform. Built for Indian restaurants.
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <Button href="/contact" variant="primary" size="lg">
                Book a Demo <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Contact Us
              </Button>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-6 text-sm text-gray-500"
            >
              {[
                "200+ Restaurants",
                "GST Compliant",
                "24/7 Support",
              ].map((trust) => (
                <div key={trust} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary-500" />
                  <span>{trust}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Dashboard mockup */}
          <div className="flex items-center justify-center lg:justify-end">
            <POSDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}
