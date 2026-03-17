'use client'

import useSWR from 'swr'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Award, UserPlus, MessageSquare, Loader2 } from 'lucide-react'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function StatsCards() {
  const { data, error, isLoading } = useSWR('/api/stats', fetcher, {
    refreshInterval: 30000, // Refresh every 30 seconds
  })

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="flex h-32 items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
        Failed to load statistics
      </div>
    )
  }

  const stats = data?.stats || {}

  const cards = [
    {
      title: 'Total Certificates',
      value: stats.totalCertificates || 0,
      icon: Award,
      description: 'Issued certificates',
    },
    {
      title: 'Admission Requests',
      value: stats.totalAdmissions || 0,
      icon: UserPlus,
      description: `${stats.unreadAdmissions || 0} unread`,
      highlight: stats.unreadAdmissions > 0,
    },
    {
      title: 'Messages',
      value: stats.totalMessages || 0,
      icon: MessageSquare,
      description: `${stats.unreadMessages || 0} unread`,
      highlight: stats.unreadMessages > 0,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{card.value}</div>
            <p className={`text-xs ${card.highlight ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
