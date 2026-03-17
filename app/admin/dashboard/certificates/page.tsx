'use client'

import { useState } from 'react'
import useSWR, { mutate } from 'swr'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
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
import { Badge } from '@/components/ui/badge'
import { Plus, Loader2, Trash2, ExternalLink, Upload, Search } from 'lucide-react'
import { courses } from '@/lib/courses'
import { toast } from 'sonner'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

interface Certificate {
  _id: string
  studentName: string
  aadhaarNumber: string
  courseName: string
  completionDate: string
  certificateFileURL: string
  createdAt: string
}

export default function CertificatesPage() {
  const { data, error, isLoading } = useSWR<{ certificates: Certificate[] }>('/api/certificates', fetcher)
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<{ url: string; publicId: string } | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const result = await response.json()
      setUploadedFile(result)
      toast.success('File uploaded successfully')
    } catch {
      toast.error('Failed to upload file')
    } finally {
      setIsUploading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!uploadedFile) {
      toast.error('Please upload a certificate file first')
      return
    }

    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      studentName: formData.get('studentName') as string,
      aadhaarNumber: formData.get('aadhaarNumber') as string,
      courseName: formData.get('courseName') as string,
      completionDate: formData.get('completionDate') as string,
      certificateFileURL: uploadedFile.url,
      cloudinaryPublicId: uploadedFile.publicId,
    }

    try {
      const response = await fetch('/api/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to create certificate')
      }

      toast.success('Certificate added successfully')
      setShowForm(false)
      setUploadedFile(null)
      mutate('/api/certificates')
      mutate('/api/stats')
    } catch {
      toast.error('Failed to add certificate')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id)
    try {
      const response = await fetch(`/api/certificates/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete')
      }

      toast.success('Certificate deleted')
      mutate('/api/certificates')
      mutate('/api/stats')
    } catch {
      toast.error('Failed to delete certificate')
    } finally {
      setDeletingId(null)
    }
  }

  const certificates = data?.certificates || []
  const filteredCertificates = certificates.filter(
    (cert) =>
      cert.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.aadhaarNumber.includes(searchTerm) ||
      cert.courseName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const maskAadhaar = (aadhaar: string) => `XXXX-XXXX-${aadhaar.slice(-4)}`

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Certificates</h1>
          <p className="text-muted-foreground">Manage student certificates</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Certificate
        </Button>
      </div>

      {/* Upload Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Certificate</CardTitle>
            <CardDescription>
              Enter student details and upload the certificate file.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="studentName">Student Name *</Label>
                  <Input id="studentName" name="studentName" placeholder="Enter student name" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="aadhaarNumber">Aadhaar Number *</Label>
                  <Input
                    id="aadhaarNumber"
                    name="aadhaarNumber"
                    placeholder="12-digit Aadhaar number"
                    maxLength={12}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="courseName">Course *</Label>
                  <Select name="courseName" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select course" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.name}>
                          {course.name} - {course.fullName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="completionDate">Completion Date *</Label>
                  <Input id="completionDate" name="completionDate" type="date" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Certificate File (PDF/Image) *</Label>
                <div className="flex items-center gap-4">
                  <Input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    disabled={isUploading}
                    className="flex-1"
                  />
                  {isUploading && <Loader2 className="h-5 w-5 animate-spin" />}
                </div>
                {uploadedFile && (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <Upload className="h-4 w-4" />
                    File uploaded successfully
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={isSubmitting || !uploadedFile}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Certificate'
                  )}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name, Aadhaar, or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Certificates Table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : error ? (
            <div className="flex h-64 items-center justify-center text-destructive">
              Failed to load certificates
            </div>
          ) : filteredCertificates.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center text-muted-foreground">
              <p className="mb-2">No certificates found</p>
              {searchTerm && <p className="text-sm">Try adjusting your search</p>}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Aadhaar</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Completion Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCertificates.map((cert) => (
                  <TableRow key={cert._id}>
                    <TableCell className="font-medium">{cert.studentName}</TableCell>
                    <TableCell>{maskAadhaar(cert.aadhaarNumber)}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{cert.courseName}</Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(cert.completionDate).toLocaleDateString('en-IN')}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" asChild>
                          <a href={cert.certificateFileURL} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Certificate</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete the certificate for {cert.studentName}? 
                                This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(cert._id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                disabled={deletingId === cert._id}
                              >
                                {deletingId === cert._id ? 'Deleting...' : 'Delete'}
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
