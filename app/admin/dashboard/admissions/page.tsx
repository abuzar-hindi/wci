'use client'

import { useState } from 'react'
import useSWR, { mutate } from 'swr'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Loader2, Trash2, Search, CheckCircle, Phone, Mail } from 'lucide-react'
import { toast } from 'sonner'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

interface Admission {
  _id: string
  name: string
  phone: string
  course: string
  message?: string
  isRead: boolean
  createdAt: string
}

export default function AdmissionsPage() {
  const { data, error, isLoading } = useSWR<{ admissions: Admission[] }>('/api/admissions', fetcher)
  const [searchTerm, setSearchTerm] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function handleMarkAsRead(id: string, isRead: boolean) {
    try {
      const response = await fetch(`/api/admissions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isRead: !isRead }),
      })

      if (!response.ok) throw new Error('Failed to update')

      mutate('/api/admissions')
      mutate('/api/stats')
      toast.success(isRead ? 'Marked as unread' : 'Marked as read')
    } catch {
      toast.error('Failed to update admission')
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id)
    try {
      const response = await fetch(`/api/admissions/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete')

      toast.success('Admission request deleted')
      mutate('/api/admissions')
      mutate('/api/stats')
    } catch {
      toast.error('Failed to delete admission')
    } finally {
      setDeletingId(null)
    }
  }

  const admissions = data?.admissions || []
  const filteredAdmissions = admissions.filter(
    (adm) =>
      adm.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      adm.phone.includes(searchTerm) ||
      adm.course.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const unreadCount = admissions.filter((a) => !a.isRead).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admission Requests</h1>
        <p className="text-muted-foreground">
          {unreadCount > 0 ? `${unreadCount} new requests` : 'Manage admission requests'}
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name, phone, or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : error ? (
            <div className="flex h-64 items-center justify-center text-destructive">
              Failed to load admissions
            </div>
          ) : filteredAdmissions.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center text-muted-foreground">
              <p className="mb-2">No admission requests found</p>
              {searchTerm && <p className="text-sm">Try adjusting your search</p>}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Status</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAdmissions.map((adm) => (
                  <TableRow key={adm._id} className={!adm.isRead ? 'bg-primary/5' : ''}>
                    <TableCell>
                      {adm.isRead ? (
                        <Badge variant="secondary">Read</Badge>
                      ) : (
                        <Badge variant="default">New</Badge>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{adm.name}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <a
                          href={`tel:${adm.phone}`}
                          className="flex items-center gap-1 text-sm hover:text-primary"
                        >
                          <Phone className="h-3 w-3" />
                          {adm.phone}
                        </a>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{adm.course}</Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate text-sm text-muted-foreground">
                      {adm.message || '-'}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(adm.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleMarkAsRead(adm._id, adm.isRead)}
                          title={adm.isRead ? 'Mark as unread' : 'Mark as read'}
                        >
                          <CheckCircle className={`h-4 w-4 ${adm.isRead ? 'text-muted-foreground' : 'text-primary'}`} />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Admission Request</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete the admission request from {adm.name}?
                                This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(adm._id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                disabled={deletingId === adm._id}
                              >
                                {deletingId === adm._id ? 'Deleting...' : 'Delete'}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
