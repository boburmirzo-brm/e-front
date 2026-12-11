import type { ReactNode } from 'react'

interface PageMessageProps {
  title: string
  description?: string
  children?: ReactNode
}

export const PageMessage = ({ title, description, children }: PageMessageProps) => (
  <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed px-6 py-16 text-center">
    <h2 className="font-medium">{title}</h2>
    {description && <p className="text-sm text-muted-foreground">{description}</p>}
    {children}
  </div>
)
