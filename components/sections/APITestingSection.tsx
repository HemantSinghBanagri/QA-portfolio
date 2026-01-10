"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Clock, Activity } from "lucide-react"

const apiCollections = [
  {
    id: "1",
    name: "Authentication APIs",
    endpoints: 12,
    status: "Validated",
    coverage: "95%",
    description: "Login, logout, password reset, token refresh endpoints"
  },
  {
    id: "2",
    name: "Wallet Management APIs",
    endpoints: 18,
    status: "Validated",
    coverage: "98%",
    description: "Create wallet, balance, transaction history, fund transfer"
  },
  {
    id: "3",
    name: "Payment Gateway APIs",
    endpoints: 10,
    status: "Validated",
    coverage: "100%",
    description: "Payment processing, transaction status, refund handling"
  },
  {
    id: "4",
    name: "Web3 APIs",
    endpoints: 15,
    status: "In Progress",
    coverage: "85%",
    description: "NFT minting, smart contract interactions, blockchain queries"
  },
  {
    id: "5",
    name: "Admin Panel APIs",
    endpoints: 22,
    status: "Validated",
    coverage: "92%",
    description: "User management, content management, system configuration"
  }
]

const apiStatusExamples = [
  { endpoint: "POST /api/auth/login", status: 200, responseTime: "120ms", statusText: "Success" },
  { endpoint: "GET /api/wallet/balance", status: 200, responseTime: "85ms", statusText: "Success" },
  { endpoint: "POST /api/payment/process", status: 200, responseTime: "250ms", statusText: "Success" },
  { endpoint: "GET /api/user/profile", status: 401, responseTime: "45ms", statusText: "Unauthorized" },
  { endpoint: "POST /api/nft/mint", status: 500, responseTime: "1200ms", statusText: "Server Error" },
]

const performanceMetrics = [
  { metric: "Average Response Time", value: "150ms", target: "<200ms", status: "Pass" },
  { metric: "Peak Load Capacity", value: "5000 req/s", target: ">4000 req/s", status: "Pass" },
  { metric: "Error Rate", value: "0.2%", target: "<1%", status: "Pass" },
  { metric: "95th Percentile", value: "350ms", target: "<500ms", status: "Pass" },
  { metric: "Throughput", value: "4500 req/s", target: ">4000 req/s", status: "Pass" },
]

export function APITestingSection() {
  return (
    <section id="api-testing" className="relative py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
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
            API Testing & Performance
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Comprehensive API validation and performance testing using Postman and JMeter
          </p>
        </motion.div>

        {/* Postman Collections */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            Postman Collections
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apiCollections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="h-full card-hover glass border-primary/10 group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-purple-500/0 to-pink-500/0 group-hover:from-primary/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500" />
                  <CardHeader className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">{collection.name}</CardTitle>
                      <Badge variant={collection.status === "Validated" ? "success" : "warning"}>
                        {collection.status}
                      </Badge>
                    </div>
                    <CardDescription>{collection.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Endpoints:</span>
                        <span className="font-semibold">{collection.endpoints}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Coverage:</span>
                        <span className="font-semibold text-primary">{collection.coverage}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* API Status Validation */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-primary" />
            API Status Validation Examples
          </h3>
          <Card>
            <CardHeader>
              <CardTitle>Endpoint Status Monitoring</CardTitle>
              <CardDescription>Real-time API endpoint validation and response tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Endpoint</th>
                      <th className="text-left p-3 font-semibold">Status Code</th>
                      <th className="text-left p-3 font-semibold">Response Time</th>
                      <th className="text-left p-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {apiStatusExamples.map((api, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="border-b hover:bg-muted/50 transition-colors"
                      >
                        <td className="p-3 text-sm font-mono">{api.endpoint}</td>
                        <td className="p-3">
                          <Badge variant={api.status === 200 ? "success" : api.status >= 500 ? "destructive" : "warning"}>
                            {api.status}
                          </Badge>
                        </td>
                        <td className="p-3 text-sm">{api.responseTime}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            {api.status === 200 ? (
                              <CheckCircle2 className="h-4 w-4 text-green-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-red-500" />
                            )}
                            <span className="text-sm">{api.statusText}</span>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Testing */}
        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            JMeter Performance Test Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {performanceMetrics.map((metric, index) => (
              <motion.div
                key={metric.metric}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="text-base">{metric.metric}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-3xl font-bold text-primary">{metric.value}</div>
                      <div className="text-sm text-muted-foreground">Target: {metric.target}</div>
                      <div className="flex items-center gap-2">
                        <Badge variant={metric.status === "Pass" ? "success" : "destructive"}>
                          {metric.status}
                        </Badge>
                        {metric.status === "Pass" ? (
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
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

