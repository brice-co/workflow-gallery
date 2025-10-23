"use client"

import type React from "react"
import { useCallback, useRef } from "react"
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  type Connection,
  type Edge,
  Background,
  MiniMap,
  Controls,
  Handle,
  Position,
} from "reactflow"
import "reactflow/dist/style.css"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Trash2, X } from "lucide-react"

const categoryColors = {
  "User Management": { bg: "bg-blue-100", border: "border-blue-300", text: "text-blue-800", accent: "#3b82f6" },
  "Data Processing": { bg: "bg-green-100", border: "border-green-300", text: "text-green-800", accent: "#10b981" },
  Communication: { bg: "bg-purple-100", border: "border-purple-300", text: "text-purple-800", accent: "#8b5cf6" },
  "Business Intelligence": {
    bg: "bg-orange-100",
    border: "border-orange-300",
    text: "text-orange-800",
    accent: "#f59e0b",
  },
  "E-Commerce": { bg: "bg-pink-100", border: "border-pink-300", text: "text-pink-800", accent: "#ec4899" },
}

const categories = {
  "User Management": [
    { type: "userSignup", label: "User Signup" },
    { type: "onboarding", label: "Onboarding Flow" },
    { type: "userProfile", label: "User Profile" },
    { type: "permissions", label: "Role & Permissions" },
    { type: "userDeactivation", label: "Deactivate User" },
    { type: "passwordReset", label: "Password Reset" },
    { type: "twoFactorAuth", label: "2FA Setup" },
    { type: "userVerification", label: "Email Verification" },
    { type: "sessionManagement", label: "Session Management" },
    { type: "userAudit", label: "User Activity Audit" },
  ],
  "Data Processing": [
    { type: "dataUpload", label: "File Upload" },
    { type: "dataTransform", label: "Transform Data" },
    { type: "dataExport", label: "Export Results" },
    { type: "dataValidation", label: "Validate Dataset" },
    { type: "aiAnalysis", label: "AI Analysis" },
    { type: "dataCleanup", label: "Data Cleanup" },
    { type: "dataAggregation", label: "Data Aggregation" },
    { type: "dataBackup", label: "Backup Data" },
    { type: "dataSync", label: "Data Synchronization" },
    { type: "dataEncryption", label: "Encrypt Data" },
    { type: "csvParser", label: "CSV Parser" },
    { type: "jsonTransform", label: "JSON Transform" },
  ],
  Communication: [
    { type: "emailNotification", label: "Email Notification" },
    { type: "slackMessage", label: "Slack Message" },
    { type: "webhookTrigger", label: "Webhook Trigger" },
    { type: "smsAlert", label: "SMS Alert" },
    { type: "pushNotification", label: "Push Notification" },
    { type: "discordMessage", label: "Discord Message" },
    { type: "teamsNotification", label: "Teams Notification" },
    { type: "telegramBot", label: "Telegram Bot" },
    { type: "whatsappMessage", label: "WhatsApp Message" },
    { type: "inAppNotification", label: "In-App Notification" },
    { type: "emailTemplate", label: "Email Template" },
    { type: "chatbotResponse", label: "Chatbot Response" },
  ],
  "Business Intelligence": [
    { type: "marketAnalysis", label: "Market Analysis" },
    { type: "financialRisk", label: "Financial Risk" },
    { type: "salesPipeline", label: "Sales Pipeline" },
    { type: "leadQualification", label: "Lead Qualification" },
    { type: "kpiDashboard", label: "KPI Dashboard" },
    { type: "customerSegmentation", label: "Customer Segmentation" },
    { type: "churnPrediction", label: "Churn Prediction" },
    { type: "revenueForecasting", label: "Revenue Forecasting" },
    { type: "competitorAnalysis", label: "Competitor Analysis" },
    { type: "performanceMetrics", label: "Performance Metrics" },
    { type: "abTesting", label: "A/B Testing" },
    { type: "conversionTracking", label: "Conversion Tracking" },
  ],
  "E-Commerce": [
    { type: "cartRecovery", label: "Cart Recovery Email" },
    { type: "discountEngine", label: "Discount Engine" },
    { type: "recommendation", label: "Product Recommendation" },
    { type: "orderTracking", label: "Order Tracking" },
    { type: "returns", label: "Returns & Refunds" },
    { type: "inventoryAlert", label: "Inventory Alert" },
    { type: "priceMonitoring", label: "Price Monitoring" },
    { type: "reviewRequest", label: "Review Request" },
    { type: "loyaltyProgram", label: "Loyalty Program" },
    { type: "fraudDetection", label: "Fraud Detection" },
    { type: "wishlistReminder", label: "Wishlist Reminder" },
    { type: "crossSelling", label: "Cross-selling" },
    { type: "subscriptionManagement", label: "Subscription Management" },
  ],
}

let id = 0
const getId = () => `node_${id++}`

const CustomNode = ({ data, id }: { data: any; id: string }) => {
  const categoryColor = categoryColors[data.category as keyof typeof categoryColors]

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 ${categoryColor?.bg} ${categoryColor?.border} shadow-sm min-w-[150px] relative group`}
      style={{ borderColor: categoryColor?.accent }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 !bg-gray-400 border-2 border-white shadow-sm hover:!bg-gray-600 transition-colors"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-gray-400 border-2 border-white shadow-sm hover:!bg-gray-600 transition-colors"
      />

      <div className={`font-medium text-sm ${categoryColor?.text}`}>{data.label}</div>
      <div className="text-xs text-gray-500 mt-1">{data.category}</div>
      <button
        onClick={() => data.onDelete(id)}
        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
        style={{ width: "20px", height: "20px" }}
      >
        <X size={12} />
      </button>
    </div>
  )
}

const nodeTypes = {
  custom: CustomNode,
}

const workflowTemplates = [
  {
    id: "user-onboarding",
    name: "User Onboarding Flow",
    description: "Complete user registration and onboarding process",
    color: "#3b82f6",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 50, y: 50 },
        data: { label: "User Signup", category: "User Management" },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 250, y: 50 },
        data: { label: "Email Verification", category: "User Management" },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 450, y: 50 },
        data: { label: "Onboarding Flow", category: "User Management" },
      },
      {
        id: "4",
        type: "custom",
        position: { x: 650, y: 50 },
        data: { label: "Email Notification", category: "Communication" },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", animated: true, type: "smoothstep" },
      { id: "e2-3", source: "2", target: "3", animated: true, type: "smoothstep" },
      { id: "e3-4", source: "3", target: "4", animated: true, type: "smoothstep" },
    ],
  },
  {
    id: "ecommerce-order",
    name: "E-commerce Order Processing",
    description: "Handle order placement to fulfillment",
    color: "#ec4899",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 50, y: 50 },
        data: { label: "Order Tracking", category: "E-Commerce" },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 250, y: 50 },
        data: { label: "Fraud Detection", category: "E-Commerce" },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 450, y: 50 },
        data: { label: "Inventory Alert", category: "E-Commerce" },
      },
      {
        id: "4",
        type: "custom",
        position: { x: 250, y: 150 },
        data: { label: "Email Notification", category: "Communication" },
      },
      {
        id: "5",
        type: "custom",
        position: { x: 450, y: 150 },
        data: { label: "SMS Alert", category: "Communication" },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", animated: true, type: "smoothstep" },
      { id: "e2-3", source: "2", target: "3", animated: true, type: "smoothstep" },
      { id: "e2-4", source: "2", target: "4", animated: true, type: "smoothstep" },
      { id: "e3-5", source: "3", target: "5", animated: true, type: "smoothstep" },
    ],
  },
  {
    id: "data-pipeline",
    name: "Data Processing Pipeline",
    description: "ETL workflow for data transformation",
    color: "#10b981",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 50, y: 50 },
        data: { label: "File Upload", category: "Data Processing" },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 250, y: 50 },
        data: { label: "Data Validation", category: "Data Processing" },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 450, y: 50 },
        data: { label: "Transform Data", category: "Data Processing" },
      },
      {
        id: "4",
        type: "custom",
        position: { x: 650, y: 50 },
        data: { label: "AI Analysis", category: "Data Processing" },
      },
      {
        id: "5",
        type: "custom",
        position: { x: 450, y: 150 },
        data: { label: "Export Results", category: "Data Processing" },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", animated: true, type: "smoothstep" },
      { id: "e2-3", source: "2", target: "3", animated: true, type: "smoothstep" },
      { id: "e3-4", source: "3", target: "4", animated: true, type: "smoothstep" },
      { id: "e4-5", source: "4", target: "5", animated: true, type: "smoothstep" },
    ],
  },
  {
    id: "customer-support",
    name: "Customer Support Workflow",
    description: "Automated customer service and escalation",
    color: "#8b5cf6",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 50, y: 50 },
        data: { label: "Chatbot Response", category: "Communication" },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 250, y: 50 },
        data: { label: "Lead Qualification", category: "Business Intelligence" },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 450, y: 50 },
        data: { label: "Slack Message", category: "Communication" },
      },
      {
        id: "4",
        type: "custom",
        position: { x: 250, y: 150 },
        data: { label: "Email Template", category: "Communication" },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", animated: true, type: "smoothstep" },
      { id: "e2-3", source: "2", target: "3", animated: true, type: "smoothstep" },
      { id: "e2-4", source: "2", target: "4", animated: true, type: "smoothstep" },
    ],
  },
  {
    id: "marketing-automation",
    name: "Marketing Automation",
    description: "Lead nurturing and conversion tracking",
    color: "#f59e0b",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 50, y: 50 },
        data: { label: "Customer Segmentation", category: "Business Intelligence" },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 250, y: 50 },
        data: { label: "A/B Testing", category: "Business Intelligence" },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 450, y: 50 },
        data: { label: "Email Template", category: "Communication" },
      },
      {
        id: "4",
        type: "custom",
        position: { x: 650, y: 50 },
        data: { label: "Conversion Tracking", category: "Business Intelligence" },
      },
      {
        id: "5",
        type: "custom",
        position: { x: 250, y: 150 },
        data: { label: "Push Notification", category: "Communication" },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", animated: true, type: "smoothstep" },
      { id: "e2-3", source: "2", target: "3", animated: true, type: "smoothstep" },
      { id: "e3-4", source: "3", target: "4", animated: true, type: "smoothstep" },
      { id: "e2-5", source: "2", target: "5", animated: true, type: "smoothstep" },
    ],
  },
]

const FlowGalleryPage = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  const onConnect = useCallback(
    (params: Edge | Connection) => {
      const sourceNode = nodes.find((node) => node.id === params.source)
      const categoryColor = sourceNode ? categoryColors[sourceNode.data.category as keyof typeof categoryColors] : null

      setEdges((eds) =>
        addEdge(
          {
            ...params,
            animated: true,
            style: { stroke: categoryColor?.accent || "#64748b", strokeWidth: 2 },
            type: "smoothstep",
          },
          eds,
        ),
      )
    },
    [setEdges, nodes],
  )

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect()
      const nodeData = event.dataTransfer.getData("application/reactflow")

      if (!nodeData || !reactFlowBounds) return

      const { label, category } = JSON.parse(nodeData)

      const position = {
        x: event.clientX - reactFlowBounds.left - 75,
        y: event.clientY - reactFlowBounds.top - 25,
      }

      const newNode = {
        id: getId(),
        type: "custom",
        position,
        data: {
          label,
          category,
          onDelete: deleteNode,
        },
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [setNodes],
  )

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = "move"
  }, [])

  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((node) => node.id !== nodeId))
      setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId))
    },
    [setNodes, setEdges],
  )

  const clearAllNodes = useCallback(() => {
    setNodes([])
    setEdges([])
  }, [setNodes, setEdges])

  const loadTemplate = useCallback(
    (template: (typeof workflowTemplates)[0]) => {
      // Clear existing nodes and edges
      setNodes([])
      setEdges([])

      // Add template nodes with delete functionality
      const templateNodes = template.nodes.map((node) => ({
        ...node,
        data: {
          ...node.data,
          onDelete: deleteNode,
        },
      }))

      // Add template edges with styling
      const templateEdges = template.edges.map((edge) => ({
        ...edge,
        style: { stroke: template.color, strokeWidth: 2 },
      }))

      // Set nodes and edges with a slight delay for better UX
      setTimeout(() => {
        setNodes(templateNodes)
        setEdges(templateEdges)
      }, 100)
    },
    [setNodes, setEdges, deleteNode],
  )

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Sidebar Node Library */}
      <motion.aside
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-72 border-r bg-white shadow-sm overflow-y-auto"
      >
        <div className="p-6 border-b bg-gradient-to-r from-blue-50 to-purple-50">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Workflow Builder</h2>
          <p className="text-sm text-gray-600">Templates and nodes for building workflows</p>
        </div>

        <div className="p-4">
          {/* Workflow Templates */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 p-2 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
              <h3 className="font-semibold text-sm text-indigo-800">Workflow Templates</h3>
            </div>

            <div className="flex flex-col gap-3 ml-2">
              {workflowTemplates.map((template) => (
                <motion.div
                  key={template.id}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 rounded-lg border-2 border-gray-200 hover:border-gray-300 hover:shadow-md cursor-pointer transition-all duration-200 bg-white"
                  onClick={() => loadTemplate(template)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: template.color }} />
                    <div className="font-medium text-sm text-gray-800">{template.name}</div>
                  </div>
                  <div className="text-xs text-gray-600">{template.description}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {template.nodes.length} nodes • {template.edges.length} connections
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Node Library */}
          <div className="border-t pt-6">
            <div className="flex items-center gap-2 mb-4 p-2 rounded-lg bg-gray-50">
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <h3 className="font-semibold text-sm text-gray-700">Node Library</h3>
            </div>

            {Object.entries(categories).map(([category, nodes]) => {
              const categoryColor = categoryColors[category as keyof typeof categoryColors]
              return (
                <div key={category} className="mb-6">
                  <div className={`flex items-center gap-2 mb-3 p-2 rounded-lg ${categoryColor.bg}`}>
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: categoryColor.accent }} />
                    <h3 className={`font-semibold text-sm ${categoryColor.text}`}>{category}</h3>
                  </div>

                  <div className="flex flex-col gap-2 ml-2">
                    {nodes.map((node) => (
                      <motion.div
                        key={node.type}
                        whileHover={{ scale: 1.02, x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`px-4 py-3 text-sm rounded-lg border-2 ${categoryColor.bg} ${categoryColor.border} hover:shadow-md cursor-grab transition-all duration-200`}
                        draggable
                        onDragStart={(event: React.DragEvent<HTMLDivElement>) =>
                          event.dataTransfer.setData(
                            "application/reactflow",
                            JSON.stringify({ label: node.label, category }),
                          )
                        }
                      >
                        <div className={`font-medium ${categoryColor.text}`}>{node.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </motion.aside>

      {/* Main Workflow Area */}
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Workflow Canvas</h1>
            <p className="text-sm text-gray-600">
              {nodes.length} nodes • {edges.length} connections
            </p>
          </div>
          <Button
            onClick={clearAllNodes}
            variant="outline"
            size="sm"
            className="flex items-center gap-2 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
            disabled={nodes.length === 0}
          >
            <Trash2 size={16} />
            Clear All
          </Button>
        </div>

        {/* Canvas */}
        <div className="flex-1" ref={reactFlowWrapper}>
          <ReactFlowProvider>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onDrop={onDrop}
              onDragOver={onDragOver}
              fitView
              className="bg-gray-50"
            >
              <Background gap={20} color="#e2e8f0" variant="dots" size={1} />

              <MiniMap
                nodeStrokeColor="#64748b"
                nodeColor="#f8fafc"
                nodeBorderRadius={8}
                className="bg-white border border-gray-200 rounded-lg shadow-sm"
              />

              {/* Controls */}
              <Controls className="bg-white border border-gray-200 rounded-lg shadow-sm" />
            </ReactFlow>
          </ReactFlowProvider>
        </div>
      </div>
    </div>
  )
}

export default FlowGalleryPage
