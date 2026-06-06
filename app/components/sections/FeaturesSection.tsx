"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  ClipboardList,
  Package,
  BarChart3,
  FileText,
  Users,
  UserCheck,
  Cloud,
} from "lucide-react";
import SectionLabel from "@/app/components/ui/SectionLabel";
import { FEATURES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Monitor,
  ClipboardList,
  Package,
  BarChart3,
  FileText,
  Users,
  UserCheck,
  Cloud,
};

const iconColors = [
  { bg: "bg-primary-50", text: "text-primary-500" },
  { bg: "bg-secondary-50", text: "text-secondary-500" },
  { bg: "bg-violet-50", text: "text-violet-500" },
  { bg: "bg-blue-50", text: "text-blue-500" },
  { bg: "bg-emerald-50", text: "text-emerald-500" },
  { bg: "bg-amber-50", text: "text-amber-500" },
  { bg: "bg-rose-50", text: "text-rose-500" },
  { bg: "bg-cyan-50", text: "text-cyan-500" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.0, 0.0, 0.2, 1] as [number, number, number, number] },
  },
};

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 lg:py-28 bg-background"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <SectionLabel>Product Features</SectionLabel>
          <h2 id="features-heading" className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Everything Your Restaurant{" "}
            <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              Needs
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            A complete restaurant management platform packed with powerful features designed for modern food businesses.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            const color = iconColors[index % iconColors.length];

            return (
              <motion.div
                key={feature.title}
                variants={item}
                whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
                className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-soft hover:shadow-card transition-all duration-300 cursor-default"
              >
                <div className={`inline-flex p-3 rounded-xl ${color.bg} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {Icon && <Icon className={`w-5 h-5 ${color.text}`} />}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
