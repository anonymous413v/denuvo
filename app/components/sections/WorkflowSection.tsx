"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Receipt, Package, TrendingUp } from "lucide-react";
import SectionLabel from "@/app/components/ui/SectionLabel";
import { WORKFLOW_STEPS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  ShoppingCart,
  Receipt,
  Package,
  TrendingUp,
};

export default function WorkflowSection() {
  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden" aria-labelledby="workflow-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <SectionLabel>How It Works</SectionLabel>
          <h2 id="workflow-heading" className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Simple{" "}
            <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              Restaurant Workflow
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            From order to insight — Denura connects every step of your restaurant operations.
          </p>
        </motion.div>

        {/* Workflow timeline */}
        <div className="relative">
          {/* Connecting line - desktop */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary-200 via-secondary-300 to-primary-200" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {WORKFLOW_STEPS.map((step, index) => {
              const Icon = iconMap[step.icon];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Mobile connector arrow */}
                  {index < WORKFLOW_STEPS.length - 1 && (
                    <div className="sm:hidden absolute -bottom-5 left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-primary-300 to-transparent" />
                  )}

                  {/* Step icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-glow-sm mb-4"
                  >
                    {Icon && <Icon className="w-7 h-7 text-white" />}

                    {/* Step number badge */}
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-primary-200 text-primary-600 text-xs font-bold flex items-center justify-center shadow-soft">
                      {index + 1}
                    </span>
                  </motion.div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
