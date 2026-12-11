import type { ReactNode } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'

interface FormCardProps {
  title: string
  description?: ReactNode
  children: ReactNode
}

export const FormCard = ({ title, description, children }: FormCardProps) => (
  <Card className="mx-auto w-full max-w-md">
    <CardHeader>
      <CardTitle>
        <h1 className="text-lg">{title}</h1>
      </CardTitle>
      {description && <CardDescription>{description}</CardDescription>}
    </CardHeader>
    <CardContent>{children}</CardContent>
  </Card>
)
