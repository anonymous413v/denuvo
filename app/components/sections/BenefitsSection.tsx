"use client";

import { motion } from "framer-motion";
import { Clock, ShieldCheck, Zap, LineChart, Rocket, CheckCircle2 } from "lucide-react";
import SectionLabel from "@/app/components/ui/SectionLabel";
import { BENEFITS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Clock,
  ShieldCheck,
  Zap,
  LineChart,
  Rocket,
};

function DashboardIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative"
    >
      {/* Glow */}
      <div className="absolute -inset-4 bg-gradient-to-r from-primary-100/50 to-secondary-100/50 rounded-3xl blur-2xl" />

      <div className="relative bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-gray-500 font-medium">Revenue Overview</p>
            <p className="text-2xl font-extrabold text-gray-900">₹1,24,580</p>
            <p className="text-xs text-green-500 font-medium flex items-center gap-1 mt-0.5">
              <CheckCircle2 className="w-3 h-3" /> +18% this month
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
            <LineChart className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Bar chart mockup */}
        <div className="flex items-end gap-2 h-28 mb-4">
          {[55, 72, 48, 90, 65, 82, 100].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              className="flex-1 rounded-t-lg"
              style={{
                background:
                  i === 6
                    ? "linear-gradient(180deg, #5B4BFF, #8B5CF6)"
                    : "linear-gradient(180deg, #e0e7ff, #ede9fe)",
              }}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-400">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>

        {/* Bottom metrics */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          {[
            { label: "Total Orders", value: "1,043", color: "text-primary-600" },
            { label: "Avg. Table Time", value: "32 min", color: "text-secondary-600" },
            { label: "Top Item", value: "Butter Chicken", color: "text-green-600" },
            { label: "Customer Return", value: "64%", color: "text-amber-600" },
          ].map((m) => (
            <div key={m.label} className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 mb-1">{m.label}</p>
              <p className={`text-sm font-bold ${m.color}`}>{m.value}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28 bg-background" aria-labelledby="benefits-main-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Illustration */}
          <DashboardIllustration />

          {/* Right — Benefits */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel>Business Benefits</SectionLabel>
              <h2 id="benefits-main-heading" className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
                Run a Smarter,{" "}
                <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                  More Profitable Restaurant
                </span>
              </h2>
              <p className="text-gray-600 text-lg mb-10">
                Denura gives restaurant owners and managers the tools to work smarter, serve faster, and grow with confidence.
              </p>
            </motion.div>

            <div className="space-y-5">
              {BENEFITS.map((benefit, index) => {
                const Icon = iconMap[benefit.icon];
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors duration-200">
                      {Icon && <Icon className="w-5 h-5 text-primary-500" />}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{benefit.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
