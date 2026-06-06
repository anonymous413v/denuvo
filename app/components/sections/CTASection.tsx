"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/app/components/ui/Button";

export default function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-labelledby="cta-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600 p-10 sm:p-16 text-center shadow-glow"
        >
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          {/* Sparkles icon */}
          <motion.div
            animate={{ rotate: [0, 20, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex p-3 bg-white/15 rounded-2xl mb-5"
          >
            <Sparkles className="w-7 h-7 text-white" />
          </motion.div>

          <h2
            id="cta-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight"
          >
            Ready to Modernize Your Restaurant?
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
            Join 200+ restaurants already using Denura to save time, reduce errors, and grow faster.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="!bg-white !text-primary-600 hover:!bg-gray-50 !shadow-soft"
            >
              Book a Demo <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="!border-white/40 !text-white hover:!bg-white/10 hover:!border-white/60"
            >
              Contact Us
            </Button>
          </div>

          {/* Trust note */}
          <p className="mt-8 text-white/60 text-sm">
            Free demo · No credit card required · Setup in minutes
          </p>
        </motion.div>
      </div>
    </section>
  );
}
