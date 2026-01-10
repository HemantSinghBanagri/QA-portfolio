"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { projects, domains } from "@/lib/data/projects"
import { ChevronDown, ChevronUp } from "lucide-react"

export function ProjectsSection() {
  const [selectedDomain, setSelectedDomain] = useState<string>("All")
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set())

  const filteredProjects = useMemo(() => {
    if (selectedDomain === "All") return projects
    return projects.filter(p => p.domain === selectedDomain)
  }, [selectedDomain])

  const toggleProject = (projectId: string) => {
    setExpandedProjects(prev => {
      const next = new Set(prev)
      if (next.has(projectId)) {
        next.delete(projectId)
      } else {
        next.add(projectId)
      }
      return next
    })
  }

  const getDomainColor = (domain: string) => {
    const colors: Record<string, string> = {
      Web3: "bg-purple-500",
      FinTech: "bg-blue-500",
      Wallet: "bg-green-500",
      "Admin Panel": "bg-orange-500",
    }
    return colors[domain] || "bg-gray-500"
  }

  return (
    <section id="projects" className="relative py-20 px-4 bg-gradient-to-br from-background via-primary/5 to-background overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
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
            Projects
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 font-light">
            Quality assurance experience across Web3, FinTech, Wallet, and Admin Panel domains
          </p>

          {/* Domain Filter */}
          <div className="flex flex-wrap gap-3 justify-center">
            {domains.map((domain) => (
              <motion.div
                key={domain}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={selectedDomain === domain ? "default" : "outline"}
                  onClick={() => setSelectedDomain(domain)}
                  className={`transition-all duration-300 rounded-full ${
                    selectedDomain === domain 
                      ? "shadow-lg glow-effect-hover" 
                      : "hover:border-primary/50 hover:bg-primary/5"
                  }`}
                >
                  {domain}
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="h-full card-hover glass border-primary/10 group relative overflow-hidden flex flex-col">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-purple-500/0 group-hover:from-primary/5 group-hover:via-primary/5 group-hover:to-purple-500/5 transition-all duration-500 opacity-0 group-hover:opacity-100" />
                  
                  <CardHeader className="relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3 flex-wrap">
                          <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                            {project.name}
                          </CardTitle>
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Badge className={`${getDomainColor(project.domain)} text-white shadow-lg`}>
                              {project.domain}
                            </Badge>
                          </motion.div>
                        </div>
                        <CardDescription className="text-base mt-2 leading-relaxed">
                          {project.description}
                        </CardDescription>
                        <motion.p 
                          className="text-sm text-muted-foreground mt-3 flex items-center gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {project.duration}
                        </motion.p>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="flex-1 flex flex-col relative z-10">
                    <div className="space-y-5 flex-1">
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <span className="w-1 h-4 bg-primary rounded-full" />
                          Role
                        </h4>
                        <p className="text-sm text-muted-foreground pl-3">{project.role}</p>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 }}
                      >
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <span className="w-1 h-4 bg-primary rounded-full" />
                          Test Types
                        </h4>
                        <div className="flex flex-wrap gap-2 pl-3">
                          {project.testTypes.map((type, idx) => (
                            <motion.div
                              key={type}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.2 + idx * 0.05 }}
                              whileHover={{ scale: 1.1 }}
                            >
                              <Badge variant="secondary" className="text-xs hover:bg-primary/20 transition-colors cursor-default">
                                {type}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <span className="w-1 h-4 bg-primary rounded-full" />
                          Tools Used
                        </h4>
                        <div className="flex flex-wrap gap-2 pl-3">
                          {project.tools.map((tool, idx) => (
                            <motion.div
                              key={tool}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.25 + idx * 0.05 }}
                              whileHover={{ scale: 1.1 }}
                            >
                              <Badge variant="outline" className="text-xs hover:border-primary hover:text-primary transition-colors cursor-default">
                                {tool}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>

                      <AnimatePresence>
                        {expandedProjects.has(project.id) && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-4 border-t border-primary/20 space-y-3">
                              <div>
                                <h4 className="font-semibold mb-3 flex items-center gap-2">
                                  <span className="w-1 h-4 bg-primary rounded-full" />
                                  Key Responsibilities
                                </h4>
                                <ul className="text-sm text-muted-foreground space-y-2 pl-3">
                                  {project.responsibilities.map((resp, idx) => (
                                    <motion.li 
                                      key={idx}
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: idx * 0.1 }}
                                      className="flex items-start gap-2"
                                    >
                                      <span className="text-primary mt-1.5">▸</span>
                                      <span>{resp}</span>
                                    </motion.li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-6"
                    >
                      <Button
                        variant="ghost"
                        className="w-full group/btn hover:bg-primary/10 hover:text-primary transition-all rounded-lg flex items-center justify-center gap-2"
                        onClick={() => toggleProject(project.id)}
                      >
                        {expandedProjects.has(project.id) ? (
                          <>
                            <ChevronUp className="h-4 w-4 flex-shrink-0 group-hover/btn:animate-pulse transition-transform" />
                            <span>Show Less</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-4 w-4 flex-shrink-0 group-hover/btn:animate-bounce transition-transform" />
                            <span>View Details</span>
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

