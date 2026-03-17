import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatsCards } from '@/components/admin/stats-cards'
import { Award, UserPlus, MessageSquare, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Admin Dashboard - World Computer Institute',
}

const quickActions = [
  {
    title: 'Upload Certificate',
    description: 'Add a new student certificate',
    href: '/admin/dashboard/certificates',
    icon: Award,
  },
  {
    title: 'View Admissions',
    description: 'Check new admission requests',
    href: '/admin/dashboard/admissions',
    icon: UserPlus,
  },
  {
    title: 'View Messages',
    description: 'Read contact messages',
    href: '/admin/dashboard/messages',
    icon: MessageSquare,
  },
]

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to World Computer Institute Admin Panel
        </p>
      </div>

      {/* Stats */}
      <StatsCards />

      {/* Quick Actions */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {quickActions.map((action) => (
            <Card key={action.title} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <action.icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" asChild className="w-full">
                  <Link href={action.href}>
                    Go to {action.title.split(' ')[1]}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>Quick guide to manage your institute</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <div>
            <h4 className="font-medium text-foreground">1. Upload Certificates</h4>
            <p>Add student certificates with their details. Students can verify their certificates on the public website.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground">2. Manage Admissions</h4>
            <p>View and respond to admission requests submitted through the website.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground">3. Read Messages</h4>
            <p>Check contact messages from prospective students and respond accordingly.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
