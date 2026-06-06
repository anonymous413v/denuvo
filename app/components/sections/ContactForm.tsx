"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import Button from "@/app/components/ui/Button";
import type { ContactForm as ContactFormType } from "@/types";

const initialForm: ContactFormType = {
  name: "",
  restaurantName: "",
  phone: "",
  email: "",
  message: "",
};

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder-gray-400 transition-all duration-200 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 hover:border-gray-300";

const errorClass = "text-xs text-red-500 mt-1";

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormType>(initialForm);
  const [errors, setErrors] = useState<Partial<ContactFormType>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormType> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.restaurantName.trim()) newErrors.restaurantName = "Restaurant name is required";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    } else if (form.message.trim().length < 20) {
      newErrors.message = "Message must be at least 20 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormType]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="bg-white rounded-2xl p-10 shadow-card border border-gray-100 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
          Message Sent!
        </h3>
        <p className="text-gray-500 mb-6">
          Thank you for reaching out. Our team will contact you within 24 hours.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setForm(initialForm);
            setIsSuccess(false);
          }}
        >
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl p-7 sm:p-10 shadow-card border border-gray-100"
      aria-label="Contact form"
    >
      <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Get in Touch</h2>
      <p className="text-gray-500 text-sm mb-7">
        Fill in your details and we&apos;ll get back to you within 24 hours.
      </p>

      <div className="grid sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Your Name <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Rajesh Kumar"
            className={`${inputClass} ${errors.name ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={!!errors.name}
            autoComplete="name"
          />
          {errors.name && <p id="name-error" className={errorClass} role="alert">{errors.name}</p>}
        </div>

        {/* Restaurant Name */}
        <div>
          <label htmlFor="restaurantName" className="block text-sm font-medium text-gray-700 mb-1.5">
            Restaurant Name <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            id="restaurantName"
            name="restaurantName"
            type="text"
            value={form.restaurantName}
            onChange={handleChange}
            placeholder="Spice Garden"
            className={`${inputClass} ${errors.restaurantName ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
            aria-describedby={errors.restaurantName ? "restaurant-error" : undefined}
            aria-invalid={!!errors.restaurantName}
            autoComplete="organization"
          />
          {errors.restaurantName && <p id="restaurant-error" className={errorClass} role="alert">{errors.restaurantName}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            Phone Number <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="9876543210"
            className={`${inputClass} ${errors.phone ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            aria-invalid={!!errors.phone}
            autoComplete="tel"
          />
          {errors.phone && <p id="phone-error" className={errorClass} role="alert">{errors.phone}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@restaurant.com"
            className={`${inputClass} ${errors.email ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={!!errors.email}
            autoComplete="email"
          />
          {errors.email && <p id="email-error" className={errorClass} role="alert">{errors.email}</p>}
        </div>

        {/* Message — full width */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
            Message <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your restaurant and what you're looking for..."
            className={`${inputClass} resize-none ${errors.message ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
            aria-describedby={errors.message ? "message-error" : undefined}
            aria-invalid={!!errors.message}
          />
          {errors.message && <p id="message-error" className={errorClass} role="alert">{errors.message}</p>}
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        className="mt-6"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send Message <Send className="w-4 h-4" />
          </>
        )}
      </Button>
    </motion.form>
  );
}
