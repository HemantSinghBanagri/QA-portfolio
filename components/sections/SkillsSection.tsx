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
    <section id="skills" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills Dashboard</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive testing expertise across manual, automation, API, and performance testing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsByCategory.map(({ category, skills: categorySkills, icon }, categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      {icon}
                    </div>
                    <CardTitle className="text-xl">{category}</CardTitle>
                  </div>
                  <CardDescription>
                    {categorySkills.length} skills
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {categorySkills.map((skill, index) => (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.proficiency}%</span>
                      </div>
                      <div className="group">
                        <Progress value={skill.proficiency} className="h-2" />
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

