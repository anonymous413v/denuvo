"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ArrowRight,
  MessageCircle,
  CalendarCheck,
} from "lucide-react";
import ContactForm from "@/app/components/sections/ContactForm";
import Button from "@/app/components/ui/Button";
import SectionLabel from "@/app/components/ui/SectionLabel";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 98765 43210", "+91 87654 32109"],
    bg: "bg-primary-50",
    iconColor: "text-primary-500",
    href: "tel:+919876543210",
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@denura.in", "support@denura.in"],
    bg: "bg-secondary-50",
    iconColor: "text-secondary-500",
    href: "mailto:hello@denura.in",
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Mon – Sat: 9:00 AM – 7:00 PM", "Sunday: 10:00 AM – 4:00 PM"],
    bg: "bg-emerald-50",
    iconColor: "text-emerald-500",
    href: null,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function ContactPageContent() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section
        className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
        aria-labelledby="contact-hero-heading"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/60 via-background to-secondary-50/40 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent" />
        <div className="absolute -top-20 right-0 w-96 h-96 bg-primary-100/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <SectionLabel>Contact Us</SectionLabel>
          </motion.div>

          <motion.h1
            id="contact-hero-heading"
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight"
          >
            Let&apos;s Talk About{" "}
            <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              Your Restaurant
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-5 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto"
          >
            Get in touch and discover how Denura can simplify your restaurant operations. Our team is ready to help you get started.
          </motion.p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 pb-12" aria-label="Contact information">
        <div className="grid sm:grid-cols-3 gap-5">
          {contactCards.map((card, index) => (
            <motion.div
              key={card.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft hover:shadow-card transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-xl ${card.bg} mb-4`}>
                <card.icon className={`w-5 h-5 ${card.iconColor}`} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">{card.title}</h3>
              {card.lines.map((line) =>
                card.href ? (
                  <a
                    key={line}
                    href={card.href}
                    className="block text-sm text-gray-500 hover:text-primary-600 transition-colors"
                  >
                    {line}
                  </a>
                ) : (
                  <p key={line} className="text-sm text-gray-500">{line}</p>
                )
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main content: Form + Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20" aria-label="Contact form section">
        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Form — 3 cols */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          {/* Side info — 2 cols */}
          <div className="lg:col-span-2 space-y-6">
            {/* Why contact card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-7 border border-gray-100 shadow-soft"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-primary-500" />
                </div>
                <h3 className="text-base font-bold text-gray-900">What to Expect</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Response within 24 hours",
                  "Free personalized demo",
                  "Pricing tailored to your needs",
                  "No commitment required",
                  "Onboarding support included",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Book demo card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl p-7 text-white shadow-glow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-5">
                <CalendarCheck className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Need a Personalized Demo?</h3>
              <p className="text-white/80 text-sm mb-5 leading-relaxed">
                See Denura in action with your actual restaurant menu and workflows. Completely free, no strings attached.
              </p>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 bg-white text-primary-600 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-gray-50 transition-colors shadow-soft"
              >
                Book Demo Now <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Location card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-7 border border-gray-100 shadow-soft"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-rose-500" />
                </div>
                <h3 className="text-base font-bold text-gray-900">Our Location</h3>
              </div>
              {/* Map placeholder */}
              <div className="w-full h-32 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-6 h-6 text-gray-300 mx-auto mb-1" />
                  <p className="text-xs text-gray-400">Hyderabad, Telangana</p>
                  <p className="text-xs text-gray-300">Map integration coming soon</p>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-3">
                Hyderabad, Telangana, India — Serving restaurants across India
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20" aria-label="Call to action">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 to-gray-800 p-10 sm:p-14 text-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary-500/10 rounded-full blur-3xl pointer-events-none" />

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Not sure where to start?
          </h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Let us walk you through how Denura works for your specific type of restaurant. It takes just 20 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="tel:+919876543210"
              variant="primary"
              size="lg"
              external
            >
              Call Now <Phone className="w-4 h-4" />
            </Button>
            <Button
              href="mailto:hello@denura.in"
              variant="secondary"
              size="lg"
              className="!bg-white/10 !text-white !border-white/20 hover:!bg-white/20"
              external
            >
              Send Email <Mail className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
