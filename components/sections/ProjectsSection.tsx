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
    <section id="projects" className="py-20 px-4 bg-gradient-to-br from-background to-primary/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Quality assurance experience across Web3, FinTech, Wallet, and Admin Panel domains
          </p>

          {/* Domain Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {domains.map((domain) => (
              <Button
                key={domain}
                variant={selectedDomain === domain ? "default" : "outline"}
                onClick={() => setSelectedDomain(domain)}
                className="transition-all"
              >
                {domain}
              </Button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow duration-300 flex flex-col">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="text-2xl">{project.name}</CardTitle>
                          <Badge className={`${getDomainColor(project.domain)} text-white`}>
                            {project.domain}
                          </Badge>
                        </div>
                        <CardDescription className="text-base mt-2">
                          {project.description}
                        </CardDescription>
                        <p className="text-sm text-muted-foreground mt-2">{project.duration}</p>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="flex-1 flex flex-col">
                    <div className="space-y-4 flex-1">
                      <div>
                        <h4 className="font-semibold mb-2">Role</h4>
                        <p className="text-sm text-muted-foreground">{project.role}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Test Types</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.testTypes.map((type) => (
                            <Badge key={type} variant="secondary" className="text-xs">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Tools Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tools.map((tool) => (
                            <Badge key={tool} variant="outline" className="text-xs">
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <AnimatePresence>
                        {expandedProjects.has(project.id) && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-4 border-t space-y-3">
                              <div>
                                <h4 className="font-semibold mb-2">Key Responsibilities</h4>
                                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                                  {project.responsibilities.map((resp, idx) => (
                                    <li key={idx}>{resp}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <Button
                      variant="ghost"
                      className="w-full mt-4"
                      onClick={() => toggleProject(project.id)}
                    >
                      {expandedProjects.has(project.id) ? (
                        <>
                          <ChevronUp className="mr-2 h-4 w-4" />
                          Show Less
                        </>
                      ) : (
                        <>
                          <ChevronDown className="mr-2 h-4 w-4" />
                          View Details
                        </>
                      )}
                    </Button>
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

