import FlowGalleryPage from "@/components/flow-gallery-page"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Library } from "lucide-react"

export default function Page() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Workflow Studio</h1>
          <Link href="/use-cases">
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <Library className="w-4 h-4" />
              Business Use Cases Library
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      <FlowGalleryPage />
    </div>
  )
}
