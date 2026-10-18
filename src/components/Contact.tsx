import React, { useState, useEffect } from "react";
import { Mail, Phone, Send, MessageSquare, CheckCircle, AlertCircle, X, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { sendCustomerAutoReply, sendInternalLead } from "../lib/emailjs";
import type { LeadFormData } from "../lib/emailjs";

interface ContactProps {
  selectedService: string;
  selectedPackage: string;
}

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  serviceType: "",
  packageType: "",
  message: "",
  website: "",
};

export default function Contact({ selectedService, selectedPackage }: ContactProps) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; msg: string; type: "success" | "error" }>({
    show: false,
    msg: "",
    type: "success",
  });

  useEffect(() => {
    if (toast.show) {
      const timer = window.setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 5000);
      return () => window.clearTimeout(timer);
    }
  }, [toast.show]);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, serviceType: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (selectedPackage) {
      setFormData((prev) => ({ ...prev, packageType: selectedPackage }));
    }
  }, [selectedPackage]);

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Full name is required.";
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = "Please enter at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      nextErrors.email = "Business email is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else if (phoneDigits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (!formData.serviceType.trim()) {
      nextErrors.serviceType = "Please tell us the service or requirement.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Project details are required.";
    } else if (formData.message.trim().length < 15) {
      nextErrors.message = "Please add a few more details about your requirement.";
    }

    if (formData.website.trim()) {
      nextErrors.website = "Unexpected form submission.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    if (formData.website.trim()) {
      return;
    }

    if (!validateForm()) {
      setToast({
        show: true,
        msg: "Please correct the highlighted fields before submitting your request.",
        type: "error",
      });
      return;
    }

    setLoading(true);
    setSubmitted(false);

    const lead: LeadFormData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      serviceType: formData.serviceType.trim(),
      packageType: formData.packageType.trim() || "Not specified",
      message: formData.message.trim(),
    };

    try {
      await sendInternalLead(lead);

      let successMessage = "Thank you! Your enquiry has been submitted successfully. Our team will get back to you shortly.";
      try {
        await sendCustomerAutoReply(lead);
      } catch (error) {
        const emailError = error as { status?: unknown; text?: unknown; message?: unknown };
        console.error("EmailJS customer auto-reply failed:", {
          status: emailError.status,
          text: emailError.text,
          message: emailError.message,
          error,
        });
        successMessage = "Your enquiry was received successfully. We could not deliver the confirmation email, but our team will get back to you shortly.";
      }

      setToast({
        show: true,
        msg: successMessage,
        type: "success",
      });
      setFormData({ ...emptyForm });
      setErrors({});
      setSubmitted(true);
    } catch (error) {
      const emailError = error as { status?: unknown; text?: unknown; message?: unknown };
      console.error("EmailJS internal lead notification failed:", {
        status: emailError.status,
        text: emailError.text,
        message: emailError.message,
        error,
      });
      setToast({
        show: true,
        msg: "Sorry, we couldn't submit your enquiry right now. Please try again or contact us directly.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ ...emptyForm });
    setErrors({});
    setSubmitted(false);
    setToast({ show: false, msg: "", type: "success" });
  };

  return (
    <section id="contact" className="border-t border-slate-200/80 bg-white py-24 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-sky-600">
            Request a free consultation
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Tell us about your project
          </h2>
          <div className="mx-auto mt-5 h-1.5 w-16 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500" />
          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            We would love to understand your business goals, current challenges, and the type of digital solution that would help most.
          </p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Business contact</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Connect with the OKB INFOTECH team for a practical discussion about your website, automation, CRM, or custom digital requirement.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Email</p>
                  <a href="mailto:admin@okbit.in" className="text-sm font-semibold text-slate-800 transition hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300">
                    admin@okbit.in
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Phone</p>
                  <a href="tel:+919063523880" className="text-sm font-semibold text-slate-800 transition hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300">
                    +91 9063523880
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">WhatsApp</p>
                  <a href="https://wa.me/919063523880" target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-800 transition hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-300">
                    Connect on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
              <AnimatePresence>
                {toast.show && (
                  <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className={`mb-6 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                      toast.type === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200"
                        : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200"
                    }`}
                  >
                    {toast.type === "success" ? <CheckCircle className="mt-0.5 h-5 w-5" /> : <ShieldAlert className="mt-0.5 h-5 w-5" />}
                    <div className="flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em]">
                        {toast.type === "success" ? "Success" : "Validation required"}
                      </p>
                      <p className="mt-1">{toast.msg}</p>
                    </div>
                    <button type="button" onClick={() => setToast((prev) => ({ ...prev, show: false }))} className="rounded-lg p-1 text-slate-500 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/5">
                      <X className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <input type="text" name="website" value={formData.website} onChange={(e) => setFormData((prev) => ({ ...prev, website: e.target.value }))} className="hidden" aria-hidden="true" tabIndex={-1} autoComplete="off" />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                          }}
                          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 dark:bg-slate-950 dark:text-white ${errors.name ? "border-rose-400" : "border-slate-200 dark:border-slate-700"}`}
                          placeholder="Your name"
                        />
                        {errors.name && <p className="mt-2 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-300"><AlertCircle className="h-3.5 w-3.5" /> {errors.name}</p>}
                      </div>

                      <div>
                        <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                          Email *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                          }}
                          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 dark:bg-slate-950 dark:text-white ${errors.email ? "border-rose-400" : "border-slate-200 dark:border-slate-700"}`}
                          placeholder="name@company.com"
                        />
                        {errors.email && <p className="mt-2 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-300"><AlertCircle className="h-3.5 w-3.5" /> {errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                          }}
                          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 dark:bg-slate-950 dark:text-white ${errors.phone ? "border-rose-400" : "border-slate-200 dark:border-slate-700"}`}
                          placeholder="+91 9063523880"
                        />
                        {errors.phone && <p className="mt-2 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-300"><AlertCircle className="h-3.5 w-3.5" /> {errors.phone}</p>}
                      </div>

                      <div>
                        <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                          Package (optional)
                        </label>
                        <select
                          value={formData.packageType}
                          onChange={(e) => setFormData((prev) => ({ ...prev, packageType: e.target.value }))}
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                        >
                          <option value="">Select a package</option>
                          <option value="Starter Package">Starter Package</option>
                          <option value="Business Package">Business Package</option>
                          <option value="Premium Automation Pack">Premium Automation Pack</option>
                          <option value="Custom solution">Custom solution</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                        Service / Requirement *
                      </label>
                      <input
                        type="text"
                        value={formData.serviceType}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, serviceType: e.target.value }));
                          if (errors.serviceType) setErrors((prev) => ({ ...prev, serviceType: "" }));
                        }}
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 dark:bg-slate-950 dark:text-white ${errors.serviceType ? "border-rose-400" : "border-slate-200 dark:border-slate-700"}`}
                        placeholder="Website, e-commerce, CRM, automation, etc."
                      />
                      {errors.serviceType && <p className="mt-2 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-300"><AlertCircle className="h-3.5 w-3.5" /> {errors.serviceType}</p>}
                    </div>

                    <div>
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                        Project description / message *
                      </label>
                      <textarea
                        rows={5}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: "" }));
                        }}
                        className={`w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 dark:bg-slate-950 dark:text-white ${errors.message ? "border-rose-400" : "border-slate-200 dark:border-slate-700"}`}
                        placeholder="Tell us about your business, goals, timeline, and what you would like to improve."
                      />
                      {errors.message && <p className="mt-2 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-300"><AlertCircle className="h-3.5 w-3.5" /> {errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Sending request...
                        </>
                      ) : (
                        <>
                          Send enquiry
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-state"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-200">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Thank you for your enquiry</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Your consultation request has been sent successfully. The OKB team will review it and get back to you as soon as possible.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 rounded-xl border border-slate-200 bg-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      Send another enquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
