"use client";

import { motion } from "framer-motion";
import { Zap, BarChart3, Smile } from "lucide-react";
import SectionLabel from "@/app/components/ui/SectionLabel";

const cards = [
  {
    icon: Zap,
    title: "Faster Billing",
    description:
      "Reduce waiting time and improve customer satisfaction with lightning-fast POS billing that processes orders in seconds.",
    gradient: "from-primary-500 to-primary-600",
    bg: "bg-primary-50",
    iconColor: "text-primary-500",
  },
  {
    icon: BarChart3,
    title: "Smart Reporting",
    description:
      "Track sales, revenue, and business growth with intuitive dashboards and detailed reports that drive smart decisions.",
    gradient: "from-secondary-500 to-secondary-600",
    bg: "bg-secondary-50",
    iconColor: "text-secondary-500",
  },
  {
    icon: Smile,
    title: "Easy to Use",
    description:
      "Designed for restaurant owners and staff with zero technical knowledge required. Get started in hours, not weeks.",
    gradient: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    iconColor: "text-violet-500",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function WhyChooseSection() {
  return (
    <section id="benefits" className="py-20 lg:py-28 bg-white" aria-labelledby="why-choose-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <SectionLabel>Why Denura</SectionLabel>
          <h2 id="why-choose-heading" className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Why Restaurant Owners{" "}
            <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              Choose Denura
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            Everything you need to run a modern restaurant — in one platform.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={cardVariant}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative bg-white rounded-2xl p-8 border border-gray-100 shadow-soft hover:shadow-card transition-all duration-300 cursor-default"
            >
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl ${card.bg} mb-5`}>
                <card.icon className={`w-6 h-6 ${card.iconColor}`} />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.description}</p>

              {/* Bottom gradient bar on hover */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
