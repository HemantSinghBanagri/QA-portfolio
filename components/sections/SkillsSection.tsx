"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { skills, skillCategories } from "@/lib/data/skills"
import { TestTube, Code, Zap, Gauge, Wrench } from "lucide-react"
import { useMemo } from "react"

const categoryIcons: Record<string, React.ReactNode> = {
  "Manual Testing": <TestTube className="h-6 w-6" />,
  "API Testing": <Code className="h-6 w-6" />,
  "Automation": <Zap className="h-6 w-6" />,
  "Performance Testing": <Gauge className="h-6 w-6" />,
  "Tools": <Wrench className="h-6 w-6" />,
}

export function SkillsSection() {
  const skillsByCategory = useMemo(() => {
    return skillCategories.map(category => ({
      category,
      skills: skills.filter(skill => skill.category === category),
      icon: categoryIcons[category],
    }))
  }, [])

  return (
    <section id="skills" className="relative py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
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
            Skills Dashboard
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Comprehensive testing expertise across manual, automation, API, and performance testing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsByCategory.map(({ category, skills: categorySkills, icon }, categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="h-full card-hover glass border-primary/10 group relative overflow-hidden">
                {/* Shine effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 shimmer" />
                </div>
                
                <CardHeader className="relative z-10">
                  <div className="flex items-center gap-3 mb-2">
                    <motion.div 
                      className="p-3 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl text-primary group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      {icon}
                    </motion.div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{category}</CardTitle>
                  </div>
                  <CardDescription className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    {categorySkills.length} skills
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 relative z-10">
                  {categorySkills.map((skill, index) => (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="space-y-2 group/skill"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium group-hover/skill:text-primary transition-colors">{skill.name}</span>
                        <motion.span 
                          className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.05 + 0.3 }}
                        >
                          {skill.proficiency}%
                        </motion.span>
                      </div>
                      <div className="relative overflow-hidden rounded-full bg-muted h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.2, ease: "easeOut" }}
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full shadow-lg glow-effect-hover"
                          style={{ boxShadow: `0 0 10px rgba(59, 130, 246, ${skill.proficiency / 100})` }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

