"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { testCases, bugReports, testPlans, rtm, releaseSignOffs } from "@/lib/data/artifacts"

export function QAArtifactsSection() {
  const getPriorityVariant = (priority: string) => {
    const map: Record<string, "critical" | "high" | "medium" | "low"> = {
      Critical: "critical",
      High: "high",
      Medium: "medium",
      Low: "low",
    }
    return map[priority] || "medium"
  }

  const getStatusVariant = (status: string) => {
    if (status === "Pass" || status === "Fixed" || status === "Approved" || status === "Completed") return "success"
    if (status === "Fail" || status === "Open" || status === "Rejected") return "destructive"
    if (status === "In Progress") return "warning"
    return "secondary"
  }

  return (
    <section id="artifacts" className="relative py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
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
            QA Artifacts
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Comprehensive testing documentation and deliverables
          </p>
        </motion.div>

        <Tabs defaultValue="test-cases" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8 glass border-primary/10 rounded-full p-1">
            <TabsTrigger value="test-cases" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Test Cases</TabsTrigger>
            <TabsTrigger value="bug-reports" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Bug Reports</TabsTrigger>
            <TabsTrigger value="test-plan" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Test Plan</TabsTrigger>
            <TabsTrigger value="rtm" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">RTM</TabsTrigger>
            <TabsTrigger value="sign-off" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Release Sign-off</TabsTrigger>
          </TabsList>

          <TabsContent value="test-cases" className="mt-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="glass border-primary/10">
                <CardHeader>
                  <CardTitle className="text-2xl">Test Cases</CardTitle>
                  <CardDescription className="text-base">Executed test cases with status tracking</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto rounded-lg">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b border-primary/20 bg-primary/5">
                          <th className="text-left p-3 font-semibold">Test Case ID</th>
                          <th className="text-left p-3 font-semibold">Title</th>
                          <th className="text-left p-3 font-semibold">Module</th>
                          <th className="text-left p-3 font-semibold">Priority</th>
                          <th className="text-left p-3 font-semibold">Status</th>
                          <th className="text-left p-3 font-semibold">Last Executed</th>
                        </tr>
                      </thead>
                      <tbody>
                        {testCases.map((tc, idx) => (
                          <motion.tr
                            key={tc.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: idx * 0.05 }}
                            className="border-b hover:bg-primary/5 transition-colors group/row"
                          >
                            <td className="p-3 text-sm font-mono text-primary">{tc.testCaseId}</td>
                            <td className="p-3 text-sm group-hover/row:font-medium transition-all">{tc.title}</td>
                            <td className="p-3 text-sm">{tc.module}</td>
                            <td className="p-3">
                              <Badge variant={getPriorityVariant(tc.priority)} className="shadow-sm">{tc.priority}</Badge>
                            </td>
                            <td className="p-3">
                              <Badge variant={getStatusVariant(tc.status)} className="shadow-sm">{tc.status}</Badge>
                            </td>
                            <td className="p-3 text-sm text-muted-foreground">{tc.lastExecuted}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="bug-reports" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Bug Reports</CardTitle>
                <CardDescription>Defect tracking and resolution status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-semibold">Bug ID</th>
                        <th className="text-left p-3 font-semibold">Title</th>
                        <th className="text-left p-3 font-semibold">Severity</th>
                        <th className="text-left p-3 font-semibold">Status</th>
                        <th className="text-left p-3 font-semibold">Module</th>
                        <th className="text-left p-3 font-semibold">Reported Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bugReports.map((bug) => (
                        <motion.tr
                          key={bug.id}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3 }}
                          className="border-b hover:bg-muted/50 transition-colors"
                        >
                          <td className="p-3 text-sm font-mono">{bug.bugId}</td>
                          <td className="p-3 text-sm">{bug.title}</td>
                          <td className="p-3">
                            <Badge variant={getPriorityVariant(bug.severity)}>{bug.severity}</Badge>
                          </td>
                          <td className="p-3">
                            <Badge variant={getStatusVariant(bug.status)}>{bug.status}</Badge>
                          </td>
                          <td className="p-3 text-sm">{bug.module}</td>
                          <td className="p-3 text-sm text-muted-foreground">{bug.reportedDate}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="test-plan" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testPlans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="h-full card-hover glass border-primary/10 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-purple-500/0 to-pink-500/0 group-hover:from-primary/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500" />
                    <CardHeader className="relative z-10">
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">{plan.planId}</CardTitle>
                      <CardDescription className="font-semibold">{plan.project}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 relative z-10">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1 font-medium">Scope</p>
                        <p className="text-sm leading-relaxed">{plan.scope}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-2 font-medium">Test Types</p>
                        <div className="flex flex-wrap gap-2">
                          {plan.testTypes.map((type, idx) => (
                            <motion.div
                              key={type}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.05 }}
                              whileHover={{ scale: 1.1 }}
                            >
                              <Badge variant="outline" className="text-xs hover:border-primary hover:text-primary transition-colors cursor-default">
                                {type}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="font-medium">{plan.startDate} - {plan.endDate}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Test Cases:</span>
                        <span className="font-semibold text-primary">{plan.testCasesCount}</span>
                      </div>
                      <Badge variant={getStatusVariant(plan.status)} className="w-full justify-center shadow-sm">
                        {plan.status}
                      </Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="rtm" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Requirements Traceability Matrix</CardTitle>
                <CardDescription>Mapping between requirements and test cases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-semibold">Requirement ID</th>
                        <th className="text-left p-3 font-semibold">Requirement</th>
                        <th className="text-left p-3 font-semibold">Test Cases</th>
                        <th className="text-left p-3 font-semibold">Coverage</th>
                        <th className="text-left p-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rtm.map((item) => (
                        <motion.tr
                          key={item.id}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3 }}
                          className="border-b hover:bg-muted/50 transition-colors"
                        >
                          <td className="p-3 text-sm font-mono">{item.requirementId}</td>
                          <td className="p-3 text-sm">{item.requirement}</td>
                          <td className="p-3 text-sm font-mono">{item.testCaseIds.join(", ")}</td>
                          <td className="p-3">
                            <Badge variant={item.coverage === "Covered" ? "success" : item.coverage === "Partially Covered" ? "warning" : "destructive"}>
                              {item.coverage}
                            </Badge>
                          </td>
                          <td className="p-3 text-sm">{item.status}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sign-off" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {releaseSignOffs.map((release, index) => (
                <motion.div
                  key={release.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="h-full card-hover glass border-primary/10 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-purple-500/0 to-pink-500/0 group-hover:from-primary/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500" />
                    <CardHeader className="relative z-10">
                      <div className="flex items-center justify-between">
                        <CardTitle className="group-hover:text-primary transition-colors">{release.releaseVersion}</CardTitle>
                        <Badge variant={getStatusVariant(release.status)} className="shadow-sm">{release.status}</Badge>
                      </div>
                      <CardDescription className="font-medium">Release Date: {release.releaseDate}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 relative z-10">
                      <div>
                        <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                          <span className="w-1 h-4 bg-primary rounded-full" />
                          Test Execution Summary
                        </p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between p-2 rounded bg-muted/30">
                            <span className="text-muted-foreground font-medium">Total:</span>
                            <span className="font-semibold">{release.testExecutionSummary.total}</span>
                          </div>
                          <div className="flex justify-between p-2 rounded bg-green-500/10 text-green-600 dark:text-green-400">
                            <span>Passed:</span>
                            <span className="font-semibold">{release.testExecutionSummary.passed}</span>
                          </div>
                          <div className="flex justify-between p-2 rounded bg-red-500/10 text-red-600 dark:text-red-400">
                            <span>Failed:</span>
                            <span className="font-semibold">{release.testExecutionSummary.failed}</span>
                          </div>
                          <div className="flex justify-between p-2 rounded bg-yellow-500/10 text-yellow-600 dark:text-yellow-400">
                            <span>Blocked:</span>
                            <span className="font-semibold">{release.testExecutionSummary.blocked}</span>
                          </div>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-primary/20">
                        <p className="text-xs text-muted-foreground mb-1 font-medium">Signed off by:</p>
                        <p className="text-sm font-semibold">{release.signedOffBy}</p>
                      </div>
                      <div className="pt-2 border-t border-primary/20">
                        <p className="text-xs text-muted-foreground mb-1 font-medium">Notes:</p>
                        <p className="text-sm leading-relaxed">{release.notes}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}

