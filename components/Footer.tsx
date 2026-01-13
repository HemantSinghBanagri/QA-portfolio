"use client"

import { motion } from "framer-motion"
import { profile } from "@/lib/data/profile"
import { Mail, Phone, Linkedin } from "lucide-react"
import Link from "next/link"
import { AnimatedBackground } from "@/components/AnimatedBackground"
import { KeyboardKeys } from "@/components/KeyboardKeys"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: "#hero", label: "Home" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <footer className="relative bg-gradient-to-b from-slate-50 via-slate-100/50 to-slate-50 dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950 border-t border-slate-200/80 dark:border-slate-800/80 py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>
      
      {/* Interactive animated background */}
      <AnimatedBackground />
      
      <div className="relative max-w-7xl mx-auto z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {/* Profile Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 dark:from-slate-100 dark:via-slate-300 dark:to-slate-100 bg-clip-text text-transparent tracking-tight">
                {profile.name}
              </h3>
              <div className="w-12 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full" />
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 font-semibold">
              {profile.title}
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
              <span>{profile.location}</span>
            </div>
          </motion.div>

          {/* Quick Links Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <div className="mb-6">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 tracking-wide uppercase">
                Quick Links
              </h4>
              <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-transparent rounded-full" />
            </div>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {quickLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 rounded-sm"
                    >
                      <span className="w-1.5 h-1.5 bg-primary/0 group-hover:bg-primary rounded-full transition-all duration-200" />
                      <span className="relative">
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-purple-500 group-hover:w-full transition-all duration-300 ease-out" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <div className="mb-6">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 tracking-wide uppercase">
                Connect
              </h4>
              <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-transparent rounded-full" />
            </div>
            <ul className="space-y-4" role="list">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 p-2 -ml-2 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2"
                  aria-label={`Send email to ${profile.email}`}
                >
                  <div className="p-1.5 rounded-md bg-slate-200/50 dark:bg-slate-800/50 group-hover:bg-primary/10 dark:group-hover:bg-primary/20 transition-colors duration-200">
                    <Mail className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary" />
                  </div>
                  <span className="break-all font-medium">{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="group flex items-center gap-3 p-2 -ml-2 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2"
                  aria-label={`Call ${profile.phone}`}
                >
                  <div className="p-1.5 rounded-md bg-slate-200/50 dark:bg-slate-800/50 group-hover:bg-primary/10 dark:group-hover:bg-primary/20 transition-colors duration-200">
                    <Phone className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary" />
                  </div>
                  <span className="font-medium">{profile.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://${profile.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 p-2 -ml-2 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2"
                  aria-label="Visit LinkedIn profile"
                >
                  <div className="p-1.5 rounded-md bg-slate-200/50 dark:bg-slate-800/50 group-hover:bg-primary/10 dark:group-hover:bg-primary/20 transition-colors duration-200">
                    <Linkedin className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary" />
                  </div>
                  <span className="font-medium">LinkedIn</span>
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Copyright Section with Keyboard */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-slate-200/60 dark:border-slate-800/60 pt-8 relative"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          
          {/* Keyboard Keys */}
          <KeyboardKeys />
          
          <p className="text-xs text-slate-500 dark:text-slate-500 text-center font-medium mt-6">
            © {currentYear} <span className="text-slate-700 dark:text-slate-300 font-semibold">{profile.name}</span>. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

