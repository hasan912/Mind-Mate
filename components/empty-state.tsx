"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface EmptyStateProps {
  title: string
  description: string
  actionLabel: string
  actionHref: string
}

export default function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <Card className="border-color-neutral-200 bg-color-neutral-50">
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h2 className="text-2xl font-semibold text-color-neutral-900 mb-2">{title}</h2>
        <p className="text-color-neutral-700 mb-8 max-w-md">{description}</p>
        <Link href={actionHref}>
          <Button className="bg-color-primary hover:bg-color-primary-dark text-white">{actionLabel}</Button>
        </Link>
      </div>
    </Card>
  )
}
