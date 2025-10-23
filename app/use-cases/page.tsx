"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import BusinessUseCasesLibrary from "@/components/business-use-cases-library";

export default function UseCasesPage() {
  const router = useRouter();

  return (
    <div className="p-6 space-y-6">
      <div>
        <Button variant="outline" onClick={() => router.push("/")}>
          ← Back to Home
        </Button>
      </div>

      <BusinessUseCasesLibrary />
    </div>
  );
}
