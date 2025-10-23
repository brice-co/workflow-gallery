"use client"

import type React from "react"
import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  DollarSign,
  TrendingUp,
  ShoppingCart,
  Headphones,
  FileText,
  CheckCircle,
  ArrowRight,
  Search,
  Filter,
  Star,
  Building,
  Zap,
  Target,
  Clock,
  Settings,
  Workflow,
  Play,
} from "lucide-react"
import ReactFlow, { type Node, type Edge, Controls, Background, BackgroundVariant, MarkerType } from "reactflow"
import "reactflow/dist/style.css"

interface UseCase {
  id: string
  title: string
  description: string
  category: string
  complexity: "Simple" | "Medium" | "Complex"
  duration: string
  steps: number
  benefits: string[]
  tags: string[]
  icon: React.ReactNode
  color: string
}

const useCases: UseCase[] = [
  {
    id: "employee-onboarding",
    title: "Employee Onboarding Automation",
    description: "Streamline new hire processes from offer acceptance to first day setup",
    category: "HR",
    complexity: "Medium",
    duration: "2-3 weeks",
    steps: 12,
    benefits: [
      "Reduce onboarding time by 60%",
      "Ensure consistent experience",
      "Automate document collection",
      "Track progress in real-time",
    ],
    tags: ["HR", "Automation", "Document Management", "Compliance"],
    icon: <Users className="w-6 h-6" />,
    color: "bg-blue-500",
  },
  {
    id: "invoice-processing",
    title: "Automated Invoice Processing",
    description: "End-to-end invoice handling from receipt to payment approval",
    category: "Finance",
    complexity: "Complex",
    duration: "1-2 hours",
    steps: 8,
    benefits: ["95% accuracy", "70% time savings", "Reduced manual errors"],
    tags: ["Finance", "AP", "OCR", "Approval Workflow"],
    icon: <DollarSign className="w-6 h-6" />,
    color: "bg-green-500",
  },
  {
    id: "lead-nurturing",
    title: "Lead Nurturing Campaign",
    description: "Multi-channel lead nurturing with personalized content delivery",
    category: "Marketing",
    complexity: "Medium",
    duration: "Ongoing",
    steps: 15,
    benefits: ["40% higher conversion", "Personalized engagement", "Automated scoring"],
    tags: ["Marketing", "Email", "Lead Scoring", "CRM Integration"],
    icon: <TrendingUp className="w-6 h-6" />,
    color: "bg-purple-500",
  },
  {
    id: "order-fulfillment",
    title: "E-commerce Order Fulfillment",
    description: "Complete order processing from payment to delivery tracking",
    category: "E-commerce",
    complexity: "Complex",
    duration: "1-5 days",
    steps: 18,
    benefits: ["99.5% order accuracy", "Real-time tracking", "Inventory sync"],
    tags: ["E-commerce", "Inventory", "Shipping", "Customer Updates"],
    icon: <ShoppingCart className="w-6 h-6" />,
    color: "bg-orange-500",
  },
  {
    id: "customer-support",
    title: "Customer Support Ticket Routing",
    description: "Intelligent ticket classification and routing to appropriate teams",
    category: "Customer Service",
    complexity: "Medium",
    duration: "Minutes",
    steps: 6,
    benefits: ["60% faster resolution", "Better agent matching", "Priority handling"],
    tags: ["Support", "AI Classification", "SLA Management", "Escalation"],
    icon: <Headphones className="w-6 h-6" />,
    color: "bg-teal-500",
  },
  {
    id: "contract-approval",
    title: "Contract Approval Workflow",
    description: "Multi-stage contract review and approval with legal compliance",
    category: "Legal",
    complexity: "Complex",
    duration: "1-2 weeks",
    steps: 10,
    benefits: ["Legal compliance", "Audit trail", "Faster approvals"],
    tags: ["Legal", "Compliance", "Document Management", "Approval Chain"],
    icon: <FileText className="w-6 h-6" />,
    color: "bg-indigo-500",
  },
  {
    id: "inventory-reorder",
    title: "Smart Inventory Reordering",
    description: "Automated inventory monitoring and purchase order generation",
    category: "Operations",
    complexity: "Medium",
    duration: "Daily",
    steps: 7,
    benefits: ["Zero stockouts", "Optimized inventory", "Cost reduction"],
    tags: ["Inventory", "Procurement", "Forecasting", "Supplier Integration"],
    icon: <Building className="w-6 h-6" />,
    color: "bg-cyan-500",
  },
  {
    id: "performance-review",
    title: "Performance Review Automation",
    description: "360-degree performance reviews with automated scheduling and reminders",
    category: "Human Resources",
    complexity: "Medium",
    duration: "Monthly/Quarterly",
    steps: 9,
    benefits: ["100% completion rate", "Consistent process", "Data-driven insights"],
    tags: ["HR", "Performance", "Feedback", "Analytics"],
    icon: <Target className="w-6 h-6" />,
    color: "bg-blue-500",
  },
  {
    id: "expense-approval",
    title: "Expense Report Processing",
    description: "Automated expense validation, approval routing, and reimbursement",
    category: "Finance",
    complexity: "Simple",
    duration: "1-3 days",
    steps: 5,
    benefits: ["Policy compliance", "Faster reimbursement", "Audit ready"],
    tags: ["Finance", "Expenses", "Policy Enforcement", "Mobile App"],
    icon: <DollarSign className="w-6 h-6" />,
    color: "bg-green-500",
  },
  {
    id: "social-media",
    title: "Social Media Campaign Management",
    description: "Multi-platform content scheduling and performance tracking",
    category: "Marketing",
    complexity: "Simple",
    duration: "Ongoing",
    steps: 8,
    benefits: ["Consistent posting", "Cross-platform sync", "Performance analytics"],
    tags: ["Social Media", "Content", "Scheduling", "Analytics"],
    icon: <Zap className="w-6 h-6" />,
    color: "bg-purple-500",
  },
  {
    id: "quality-assurance",
    title: "Product Quality Assurance",
    description: "Automated quality checks and defect tracking throughout production",
    category: "Operations",
    complexity: "Complex",
    duration: "Continuous",
    steps: 14,
    benefits: ["99.9% quality rate", "Early defect detection", "Compliance tracking"],
    tags: ["Quality", "Manufacturing", "Compliance", "Reporting"],
    icon: <CheckCircle className="w-6 h-6" />,
    color: "bg-cyan-500",
  },
  {
    id: "customer-onboarding",
    title: "Customer Onboarding Journey",
    description: "Guided customer setup with personalized welcome sequences",
    category: "Customer Success",
    complexity: "Medium",
    duration: "1-2 weeks",
    steps: 11,
    benefits: ["85% activation rate", "Reduced churn", "Faster time-to-value"],
    tags: ["Customer Success", "Onboarding", "Engagement", "Retention"],
    icon: <Star className="w-6 h-6" />,
    color: "bg-yellow-500",
  },
]

const categories = [
  "All",
  "Human Resources",
  "Finance",
  "Marketing",
  "E-commerce",
  "Customer Service",
  "Legal",
  "Operations",
  "Customer Success",
]
const complexityLevels = ["All", "Simple", "Medium", "Complex"]

const generateWorkflowSteps = (useCase: UseCase) => {
  const stepTemplates = {
    "employee-onboarding": [
      { id: "1", label: "Offer Acceptance", type: "trigger" },
      { id: "2", label: "Create Employee Profile", type: "process" },
      { id: "3", label: "Generate Welcome Email", type: "communication" },
      { id: "4", label: "Setup IT Accounts", type: "process" },
      { id: "5", label: "Assign Buddy/Mentor", type: "process" },
      { id: "6", label: "Schedule Orientation", type: "process" },
      { id: "7", label: "Prepare Workspace", type: "process" },
      { id: "8", label: "Send Pre-boarding Materials", type: "communication" },
      { id: "9", label: "First Day Check-in", type: "milestone" },
      { id: "10", label: "Complete Paperwork", type: "process" },
      { id: "11", label: "Training Schedule", type: "process" },
      { id: "12", label: "30-Day Review", type: "milestone" },
    ],
    "invoice-processing": [
      { id: "1", label: "Invoice Received", type: "trigger" },
      { id: "2", label: "OCR Data Extraction", type: "process" },
      { id: "3", label: "Validate Against PO", type: "decision" },
      { id: "4", label: "Route for Approval", type: "process" },
      { id: "5", label: "Manager Review", type: "decision" },
      { id: "6", label: "Finance Approval", type: "decision" },
      { id: "7", label: "Payment Processing", type: "process" },
      { id: "8", label: "Update Accounting", type: "process" },
    ],
    "lead-nurturing": [
      { id: "1", label: "Lead Captured", type: "trigger" },
      { id: "2", label: "Lead Scoring", type: "process" },
      { id: "3", label: "Segment Assignment", type: "decision" },
      { id: "4", label: "Welcome Email Series", type: "communication" },
      { id: "5", label: "Content Personalization", type: "process" },
      { id: "6", label: "Engagement Tracking", type: "process" },
      { id: "7", label: "Behavior Analysis", type: "process" },
      { id: "8", label: "Score Threshold Check", type: "decision" },
      { id: "9", label: "Sales Qualified Lead", type: "milestone" },
      { id: "10", label: "CRM Integration", type: "process" },
      { id: "11", label: "Sales Handoff", type: "process" },
      { id: "12", label: "Follow-up Sequence", type: "communication" },
      { id: "13", label: "Opportunity Created", type: "milestone" },
      { id: "14", label: "Deal Tracking", type: "process" },
      { id: "15", label: "Conversion Analysis", type: "process" },
    ],
    "order-fulfillment": [
      { id: "1", label: "Order Placed", type: "trigger" },
      { id: "2", label: "Payment Verification", type: "decision" },
      { id: "3", label: "Inventory Check", type: "decision" },
      { id: "4", label: "Reserve Stock", type: "process" },
      { id: "5", label: "Generate Pick List", type: "process" },
      { id: "6", label: "Warehouse Picking", type: "process" },
      { id: "7", label: "Quality Control", type: "decision" },
      { id: "8", label: "Package Order", type: "process" },
      { id: "9", label: "Generate Shipping Label", type: "process" },
      { id: "10", label: "Carrier Pickup", type: "process" },
      { id: "11", label: "Tracking Number Created", type: "milestone" },
      { id: "12", label: "Customer Notification", type: "communication" },
      { id: "13", label: "Shipment Tracking", type: "process" },
      { id: "14", label: "Delivery Confirmation", type: "milestone" },
      { id: "15", label: "Customer Feedback Request", type: "communication" },
      { id: "16", label: "Inventory Update", type: "process" },
      { id: "17", label: "Analytics Recording", type: "process" },
      { id: "18", label: "Order Complete", type: "milestone" },
    ],
    "customer-support": [
      { id: "1", label: "Ticket Created", type: "trigger" },
      { id: "2", label: "AI Classification", type: "process" },
      { id: "3", label: "Priority Assessment", type: "decision" },
      { id: "4", label: "Agent Assignment", type: "process" },
      { id: "5", label: "Customer Acknowledgment", type: "communication" },
      { id: "6", label: "Issue Resolution", type: "milestone" },
    ],
    "contract-approval": [
      { id: "1", label: "Contract Submitted", type: "trigger" },
      { id: "2", label: "Document Validation", type: "process" },
      { id: "3", label: "Risk Assessment", type: "decision" },
      { id: "4", label: "Legal Review", type: "decision" },
      { id: "5", label: "Finance Approval", type: "decision" },
      { id: "6", label: "Executive Sign-off", type: "decision" },
      { id: "7", label: "Contract Execution", type: "process" },
      { id: "8", label: "Document Archive", type: "process" },
      { id: "9", label: "Stakeholder Notification", type: "communication" },
      { id: "10", label: "Contract Active", type: "milestone" },
    ],
    "inventory-reorder": [
      { id: "1", label: "Stock Level Monitor", type: "trigger" },
      { id: "2", label: "Reorder Point Check", type: "decision" },
      { id: "3", label: "Demand Forecasting", type: "process" },
      { id: "4", label: "Supplier Selection", type: "decision" },
      { id: "5", label: "PO Generation", type: "process" },
      { id: "6", label: "Supplier Notification", type: "communication" },
      { id: "7", label: "Order Confirmation", type: "milestone" },
    ],
    "performance-review": [
      { id: "1", label: "Review Period Start", type: "trigger" },
      { id: "2", label: "Self-Assessment Request", type: "communication" },
      { id: "3", label: "Peer Feedback Collection", type: "process" },
      { id: "4", label: "Manager Evaluation", type: "process" },
      { id: "5", label: "360 Feedback Compilation", type: "process" },
      { id: "6", label: "Performance Meeting", type: "milestone" },
      { id: "7", label: "Goal Setting", type: "process" },
      { id: "8", label: "Development Plan", type: "process" },
      { id: "9", label: "Review Complete", type: "milestone" },
    ],
    "expense-approval": [
      { id: "1", label: "Expense Submitted", type: "trigger" },
      { id: "2", label: "Receipt Validation", type: "process" },
      { id: "3", label: "Policy Check", type: "decision" },
      { id: "4", label: "Manager Approval", type: "decision" },
      { id: "5", label: "Reimbursement Processing", type: "milestone" },
    ],
    "social-media": [
      { id: "1", label: "Content Created", type: "trigger" },
      { id: "2", label: "Content Review", type: "decision" },
      { id: "3", label: "Schedule Optimization", type: "process" },
      { id: "4", label: "Multi-Platform Posting", type: "process" },
      { id: "5", label: "Engagement Monitoring", type: "process" },
      { id: "6", label: "Response Management", type: "process" },
      { id: "7", label: "Performance Analytics", type: "process" },
      { id: "8", label: "Campaign Report", type: "milestone" },
    ],
    "quality-assurance": [
      { id: "1", label: "Production Start", type: "trigger" },
      { id: "2", label: "Material Inspection", type: "decision" },
      { id: "3", label: "Process Monitoring", type: "process" },
      { id: "4", label: "Quality Testing", type: "decision" },
      { id: "5", label: "Defect Detection", type: "decision" },
      { id: "6", label: "Corrective Action", type: "process" },
      { id: "7", label: "Re-testing", type: "decision" },
      { id: "8", label: "Batch Approval", type: "decision" },
      { id: "9", label: "Documentation Update", type: "process" },
      { id: "10", label: "Compliance Check", type: "decision" },
      { id: "11", label: "Quality Report", type: "process" },
      { id: "12", label: "Continuous Improvement", type: "process" },
      { id: "13", label: "Audit Trail", type: "process" },
      { id: "14", label: "Quality Certified", type: "milestone" },
    ],
    "customer-onboarding": [
      { id: "1", label: "Account Created", type: "trigger" },
      { id: "2", label: "Welcome Email Sent", type: "communication" },
      { id: "3", label: "Profile Setup Guide", type: "process" },
      { id: "4", label: "Feature Introduction", type: "process" },
      { id: "5", label: "First Action Completed", type: "milestone" },
      { id: "6", label: "Progress Tracking", type: "process" },
      { id: "7", label: "Support Check-in", type: "communication" },
      { id: "8", label: "Advanced Features", type: "process" },
      { id: "9", label: "Success Metrics", type: "process" },
      { id: "10", label: "Feedback Collection", type: "communication" },
      { id: "11", label: "Onboarding Complete", type: "milestone" },
    ],
  }

  const defaultSteps = Array.from({ length: useCase.steps }, (_, i) => ({
    id: (i + 1).toString(),
    label: `Step ${i + 1}`,
    type: i === 0 ? "trigger" : i === useCase.steps - 1 ? "milestone" : "process",
  }))

  return stepTemplates[useCase.id as keyof typeof stepTemplates] || defaultSteps
}

const WorkflowDiagram = ({ useCase }: { useCase: UseCase }) => {
  const steps = generateWorkflowSteps(useCase)

  const getNodeColor = (type: string) => {
    switch (type) {
      case "trigger":
        return "bg-green-500"
      case "process":
        return "bg-blue-500"
      case "decision":
        return "bg-yellow-500"
      case "communication":
        return "bg-purple-500"
      case "milestone":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getNodeIcon = (type: string) => {
    switch (type) {
      case "trigger":
        return <Play className="w-4 h-4" />
      case "process":
        return <Settings className="w-4 h-4" />
      case "decision":
        return <Target className="w-4 h-4" />
      case "communication":
        return <Headphones className="w-4 h-4" />
      case "milestone":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Workflow className="w-4 h-4" />
    }
  }

  const nodes: Node[] = useMemo(() => {
    const cols = Math.ceil(Math.sqrt(steps.length))
    return steps.map((step, index) => ({
      id: step.id,
      type: "default",
      position: {
        x: (index % cols) * 200,
        y: Math.floor(index / cols) * 100,
      },
      data: {
        label: (
          <div className="flex items-center gap-2 p-2">
            <div className={`p-1 rounded ${getNodeColor(step.type)} text-white`}>{getNodeIcon(step.type)}</div>
            <span className="text-sm font-medium">{step.label}</span>
          </div>
        ),
      },
      style: {
        background: "white",
        border: "2px solid #e2e8f0",
        borderRadius: "8px",
        width: 180,
        fontSize: "12px",
      },
    }))
  }, [steps])

  const edges: Edge[] = useMemo(() => {
    return steps.slice(0, -1).map((_, index) => ({
      id: `e${index + 1}-${index + 2}`,
      source: (index + 1).toString(),
      target: (index + 2).toString(),
      type: "smoothstep",
      style: { stroke: "#64748b", strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: "#64748b" },
    }))
  }, [steps])

  return (
    <div className="h-[400px] border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        attributionPosition="bottom-left"
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        <Controls />
      </ReactFlow>
    </div>
  )
}

export default function BusinessUseCasesLibrary() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedComplexity, setSelectedComplexity] = useState("All")
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  const filteredUseCases = useCases.filter((useCase) => {
    const matchesSearch =
      useCase.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      useCase.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      useCase.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "All" || useCase.category === selectedCategory
    const matchesComplexity = selectedComplexity === "All" || useCase.complexity === selectedComplexity

    return matchesSearch && matchesCategory && matchesComplexity
  })

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "Simple":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "Complex":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const openDetailView = (useCase: UseCase) => {
    setSelectedUseCase(useCase)
    setIsDetailModalOpen(true)
  }

  const closeDetailView = () => {
    setIsDetailModalOpen(false)
    setSelectedUseCase(null)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Business Workflow Use Cases Library
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Discover proven workflow templates that transform business operations. From HR automation to customer
              success, find the perfect workflow for your needs.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search use cases, tags, or descriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="lg:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Complexity Filter */}
            <div className="lg:w-48">
              <select
                value={selectedComplexity}
                onChange={(e) => setSelectedComplexity(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {complexityLevels.map((level) => (
                  <option key={level} value={level}>
                    {level === "All" ? "All Complexity" : level}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
            <span>
              Showing {filteredUseCases.length} of {useCases.length} use cases
            </span>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              <span>Filter by category and complexity</span>
            </div>
          </div>
        </div>
      </div>

      {/* Use Cases Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUseCases.map((useCase) => (
            <Card
              key={useCase.id}
              className="group hover:shadow-lg transition-all duration-300 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-lg ${useCase.color} text-white mb-3`}>{useCase.icon}</div>
                </div>

                <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {useCase.title}
                </CardTitle>

                <CardDescription className="text-slate-600 dark:text-slate-300 line-clamp-2">
                  {useCase.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Category and Complexity */}
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {useCase.category}
                  </Badge>
                  <Badge className={`text-xs ${getComplexityColor(useCase.complexity)}`}>{useCase.complexity}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-semibold text-slate-900 dark:text-white">{useCase.steps}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Steps</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-900 dark:text-white">{useCase.duration}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Duration</div>
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <h4 className="text-sm font-medium text-slate-900 dark:text-white mb-2">Key Benefits</h4>
                  <ul className="space-y-1">
                    {useCase.benefits.slice(0, 2).map((benefit, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <CheckCircle className="w-3 h-3 text-green-500 shrink-0" />
                        <span className="line-clamp-1">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {useCase.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {useCase.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{useCase.tags.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Action Button */}
                <Button
                  className="w-full group-hover:bg-blue-600 transition-colors"
                  onClick={() => openDetailView(useCase)}
                >
                  View Details
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredUseCases.length === 0 && (
          <div className="text-center py-12">
            <div className="text-slate-400 dark:text-slate-500 mb-4">
              <Search className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No use cases found</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
          </div>
        )}
      </div>

      {/* Detailed View Modal */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
          {selectedUseCase && (
            <>
              <DialogHeader className="pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${selectedUseCase.color} text-white`}>{selectedUseCase.icon}</div>
                    <div>
                      <DialogTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                        {selectedUseCase.title}
                      </DialogTitle>
                      <DialogDescription className="text-lg text-slate-600 dark:text-slate-300 mt-2">
                        {selectedUseCase.description}
                      </DialogDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`${getComplexityColor(selectedUseCase.complexity)}`}>
                      {selectedUseCase.complexity}
                    </Badge>
                  </div>
                </div>
              </DialogHeader>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="overview" className="text-base py-3">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="workflow" className="text-base py-3">
                    Workflow
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6 mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardContent className="p-6 text-center">
                        <Clock className="w-10 h-10 mx-auto mb-3 text-blue-500" />
                        <div className="text-3xl font-bold">{selectedUseCase.duration}</div>
                        <div className="text-sm text-slate-500">Implementation Time</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6 text-center">
                        <Workflow className="w-10 h-10 mx-auto mb-3 text-green-500" />
                        <div className="text-3xl font-bold">{selectedUseCase.steps}</div>
                        <div className="text-sm text-slate-500">Process Steps</div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Key Benefits</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedUseCase.benefits.map((benefit, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg"
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedUseCase.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-sm py-1 px-3">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="workflow" className="mt-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Interactive Workflow Diagram</h3>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Workflow className="w-4 h-4" />
                        <span>{generateWorkflowSteps(selectedUseCase).length} steps</span>
                      </div>
                    </div>

                    <div className="border rounded-lg bg-slate-50 dark:bg-slate-900" style={{ height: "600px" }}>
                      <WorkflowDiagram useCase={selectedUseCase} />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
