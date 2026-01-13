"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { profile } from "@/lib/data/profile"
import { Mail, Phone, Linkedin, MapPin, Send, CheckCircle2 } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="relative py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-7xl mx-auto z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 gradient-text"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Get In Touch
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Available for QA opportunities and collaborations
          </p>
          {profile.available && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Badge variant="default" className="mt-4 flex items-center gap-2 w-fit mx-auto bg-green-500 hover:bg-green-600 shadow-lg glow-effect-hover">
                <CheckCircle2 className="h-4 w-4 animate-pulse" />
                Available for QA opportunities
              </Badge>
            </motion.div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card className="text-center card-hover glass border-primary/10 group cursor-pointer h-full">
              <CardHeader>
                <motion.div 
                  className="flex justify-center mb-2"
                  whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="p-4 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full group-hover:from-primary/30 group-hover:to-purple-500/30 transition-all">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                </motion.div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">Email</CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm text-primary hover:underline break-all font-medium transition-all"
                >
                  {profile.email}
                </a>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{ y: -5 }}
          >
            <Card className="text-center card-hover glass border-primary/10 group cursor-pointer h-full">
              <CardHeader>
                <motion.div 
                  className="flex justify-center mb-2"
                  whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="p-4 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full group-hover:from-primary/30 group-hover:to-purple-500/30 transition-all">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                </motion.div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">Phone</CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="text-sm text-primary hover:underline font-medium transition-all"
                >
                  {profile.phone}
                </a>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            whileHover={{ y: -5 }}
          >
            <Card className="text-center card-hover glass border-primary/10 group cursor-pointer h-full">
              <CardHeader>
                <motion.div 
                  className="flex justify-center mb-2"
                  whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="p-4 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full group-hover:from-primary/30 group-hover:to-purple-500/30 transition-all">
                    <Linkedin className="h-6 w-6 text-primary" />
                  </div>
                </motion.div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">LinkedIn</CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  href={`https://${profile.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline font-medium transition-all inline-flex items-center gap-1"
                >
                  View Profile
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </a>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ y: -5 }}
          >
            <Card className="text-center card-hover glass border-primary/10 group h-full">
              <CardHeader>
                <motion.div 
                  className="flex justify-center mb-2"
                  whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="p-4 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full group-hover:from-primary/30 group-hover:to-purple-500/30 transition-all">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                </motion.div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">Location</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground font-medium">{profile.location}</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <Card className="max-w-2xl mx-auto glass border-primary/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-purple-500/0 group-hover:from-primary/10 group-hover:via-primary/10 group-hover:to-purple-500/10 transition-all duration-500" />
            <CardHeader className="relative z-10">
              <CardTitle className="text-2xl group-hover:text-primary transition-colors">Send a Message</CardTitle>
              <CardDescription className="text-base">
                Interested in discussing QA opportunities or have questions? Feel free to reach out!
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex justify-center"
              >
                <Button size="lg" className="w-full sm:w-auto glow-effect-hover shadow-lg group/btn flex items-center justify-center gap-2" asChild>
                  <a href={`mailto:${profile.email}?subject=QA Opportunity Inquiry`} className="relative overflow-hidden flex items-center gap-2">
                    <Send className="h-5 w-5 flex-shrink-0 group-hover/btn:animate-pulse transition-transform" />
                    <span>Send Email</span>
                    <motion.div
                      className="absolute inset-0 shimmer opacity-0 group-hover/btn:opacity-100"
                      transition={{ duration: 0.3 }}
                    />
                  </a>
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

