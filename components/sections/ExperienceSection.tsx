"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { experience, education } from "@/lib/data/profile"
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react"

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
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
            Experience & Education
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Professional journey and educational background
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="mb-16">
          <motion.h3 
            className="text-2xl font-bold mb-8 flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Briefcase className="h-6 w-6 text-primary" />
            </motion.div>
            Professional Experience
          </motion.h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-purple-500 to-primary/20 hidden md:block rounded-full"></div>
            
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{ x: 5 }}
                  className="relative md:pl-20"
                >
                  {/* Timeline dot */}
                  <motion.div 
                    className="absolute left-6 top-6 w-5 h-5 bg-gradient-to-br from-primary to-purple-500 rounded-full border-4 border-background shadow-lg hidden md:block"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.2, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.3 }}
                  />
                  
                  <Card className="card-hover glass border-primary/10 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-purple-500/0 group-hover:from-primary/10 group-hover:via-primary/10 group-hover:to-purple-500/10 transition-all duration-500" />
                    <CardHeader className="relative z-10">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <CardTitle className="text-2xl mb-1 group-hover:text-primary transition-colors">{exp.role}</CardTitle>
                          <CardDescription className="text-lg font-semibold text-foreground">
                            {exp.company}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant={exp.current ? "default" : "secondary"} className="flex items-center gap-1 shadow-md">
                            <Calendar className="h-3 w-3" />
                            {exp.startDate} - {exp.endDate}
                          </Badge>
                          {exp.current && (
                            <Badge variant="default" className="bg-green-500 hover:bg-green-600 glow-effect-hover">
                              Current
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <ul className="space-y-3">
                        {exp.description.map((desc, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.15 + idx * 0.05 }}
                            className="text-sm text-muted-foreground flex items-start gap-3 group/item"
                          >
                            <motion.span 
                              className="text-primary mt-1.5 font-bold"
                              whileHover={{ scale: 1.3, rotate: 90 }}
                            >
                              ▸
                            </motion.span>
                            <span className="group-hover/item:text-foreground transition-colors">{desc}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div>
          <motion.h3 
            className="text-2xl font-bold mb-8 flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              whileHover={{ rotate: [0, -15, 15, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <GraduationCap className="h-6 w-6 text-primary" />
            </motion.div>
            Education
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="h-full card-hover glass border-primary/10 group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-purple-500/0 to-pink-500/0 group-hover:from-primary/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500" />
                  <CardHeader className="relative z-10">
                    <div className="flex items-start gap-3 mb-2">
                      <motion.div 
                        className="p-3 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl group-hover:scale-110 transition-transform"
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                      >
                        <GraduationCap className="h-5 w-5 text-primary" />
                      </motion.div>
                      <div className="flex-1">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">{edu.degree}</CardTitle>
                        <CardDescription className="text-base font-semibold mt-1">
                          {edu.institution}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground font-medium">Graduated: <span className="text-foreground">{edu.year}</span></span>
                      </div>
                      {edu.description && (
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{edu.description}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

