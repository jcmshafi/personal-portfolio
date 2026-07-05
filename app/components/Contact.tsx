"use client";

import React, { useState } from "react";
import * as Icons from "./Icons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; msg: string }>({
    type: null,
    msg: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: "error", msg: "Please fill in all required fields." });
      return;
    }

    setLoading(true);
    setStatus({ type: null, msg: "" });

    // Mock API submission delay
    setTimeout(() => {
      setLoading(false);
      setStatus({
        type: "success",
        msg: "Thank you! Your message has been received. I'll get back to you shortly.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const contactDetails = [
    {
      title: "Email Me",
      value: "jcmshafi96@gmail.com",
      link: "mailto:jcmshafi96@gmail.com",
      icon: <Icons.Mail size={20} className="text-violet-400" />,
      actionText: "Send email",
    },
    {
      title: "Call Me",
      value: "+880 1680-697757",
      link: "tel:+8801680697757",
      icon: <Icons.Phone size={20} className="text-cyan-400" />,
      actionText: "Call directly",
    },
    {
      title: "WhatsApp",
      value: "+880 1680-697757",
      link: "https://wa.me/8801680697757",
      icon: <Icons.WhatsApp size={20} className="text-emerald-400" />,
      actionText: "Chat on WhatsApp",
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Contact
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Get In Touch
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details (Left Column) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white">
              Let's build something amazing together!
            </h3>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Have a project in mind, want to discuss collaboration, or just want to say hi? Feel free to contact me via any of the platforms below or fill out the contact form.
            </p>

            <div className="space-y-4 pt-4">
              {contactDetails.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/10 hover:bg-zinc-900/50 transition-all duration-300 group"
                >
                  <div className="p-3.5 rounded-xl bg-zinc-950 border border-white/5 flex items-center justify-center shrink-0 h-fit group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      {item.title}
                    </span>
                    <p className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {item.value}
                    </p>
                    <span className="text-[11px] text-zinc-400 flex items-center gap-1 font-semibold">
                      {item.actionText}
                      <Icons.ExternalLink size={10} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form (Right Column) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 md:p-8 rounded-3xl bg-zinc-900/20 border border-white/5 backdrop-blur-sm space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write your message details..."
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                  required
                />
              </div>

              {/* Toast Messages */}
              {status.type && (
                <div
                  className={`p-4 rounded-xl text-xs sm:text-sm border ${
                    status.type === "success"
                      ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                      : "bg-red-500/10 border-red-500/20 text-red-400"
                  }`}
                >
                  {status.msg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/25 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Icons.Mail size={16} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
