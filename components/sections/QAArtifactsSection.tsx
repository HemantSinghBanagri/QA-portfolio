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
    <section id="artifacts" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">QA Artifacts</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive testing documentation and deliverables
          </p>
        </motion.div>

        <Tabs defaultValue="test-cases" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8">
            <TabsTrigger value="test-cases">Test Cases</TabsTrigger>
            <TabsTrigger value="bug-reports">Bug Reports</TabsTrigger>
            <TabsTrigger value="test-plan">Test Plan</TabsTrigger>
            <TabsTrigger value="rtm">RTM</TabsTrigger>
            <TabsTrigger value="sign-off">Release Sign-off</TabsTrigger>
          </TabsList>

          <TabsContent value="test-cases" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Test Cases</CardTitle>
                <CardDescription>Executed test cases with status tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-semibold">Test Case ID</th>
                        <th className="text-left p-3 font-semibold">Title</th>
                        <th className="text-left p-3 font-semibold">Module</th>
                        <th className="text-left p-3 font-semibold">Priority</th>
                        <th className="text-left p-3 font-semibold">Status</th>
                        <th className="text-left p-3 font-semibold">Last Executed</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testCases.map((tc) => (
                        <motion.tr
                          key={tc.id}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3 }}
                          className="border-b hover:bg-muted/50 transition-colors"
                        >
                          <td className="p-3 text-sm font-mono">{tc.testCaseId}</td>
                          <td className="p-3 text-sm">{tc.title}</td>
                          <td className="p-3 text-sm">{tc.module}</td>
                          <td className="p-3">
                            <Badge variant={getPriorityVariant(tc.priority)}>{tc.priority}</Badge>
                          </td>
                          <td className="p-3">
                            <Badge variant={getStatusVariant(tc.status)}>{tc.status}</Badge>
                          </td>
                          <td className="p-3 text-sm text-muted-foreground">{tc.lastExecuted}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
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
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <CardTitle className="text-lg">{plan.planId}</CardTitle>
                      <CardDescription className="font-semibold">{plan.project}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Scope</p>
                        <p className="text-sm">{plan.scope}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Test Types</p>
                        <div className="flex flex-wrap gap-2">
                          {plan.testTypes.map((type) => (
                            <Badge key={type} variant="outline" className="text-xs">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Duration:</span>
                        <span>{plan.startDate} - {plan.endDate}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Test Cases:</span>
                        <span className="font-semibold">{plan.testCasesCount}</span>
                      </div>
                      <Badge variant={getStatusVariant(plan.status)} className="w-full justify-center">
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
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>{release.releaseVersion}</CardTitle>
                        <Badge variant={getStatusVariant(release.status)}>{release.status}</Badge>
                      </div>
                      <CardDescription>Release Date: {release.releaseDate}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm font-semibold mb-2">Test Execution Summary</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Total:</span>
                            <span className="font-semibold">{release.testExecutionSummary.total}</span>
                          </div>
                          <div className="flex justify-between text-green-600">
                            <span>Passed:</span>
                            <span className="font-semibold">{release.testExecutionSummary.passed}</span>
                          </div>
                          <div className="flex justify-between text-red-600">
                            <span>Failed:</span>
                            <span className="font-semibold">{release.testExecutionSummary.failed}</span>
                          </div>
                          <div className="flex justify-between text-yellow-600">
                            <span>Blocked:</span>
                            <span className="font-semibold">{release.testExecutionSummary.blocked}</span>
                          </div>
                        </div>
                      </div>
                      <div className="pt-2 border-t">
                        <p className="text-xs text-muted-foreground mb-1">Signed off by:</p>
                        <p className="text-sm font-semibold">{release.signedOffBy}</p>
                      </div>
                      <div className="pt-2 border-t">
                        <p className="text-xs text-muted-foreground mb-1">Notes:</p>
                        <p className="text-sm">{release.notes}</p>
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

