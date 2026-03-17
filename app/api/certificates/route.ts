import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Certificate from '@/models/Certificate'
import { getCurrentAdmin } from '@/lib/auth'

// GET all certificates (admin only)
export async function GET() {
  try {
    const admin = await getCurrentAdmin()
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()
    const certificates = await Certificate.find().sort({ createdAt: -1 })

    return NextResponse.json({ certificates })
  } catch (error) {
    console.error('Get certificates error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST new certificate (admin only)
export async function POST(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin()
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { studentName, aadhaarNumber, courseName, completionDate, certificateFileURL, cloudinaryPublicId } = body

    if (!studentName || !aadhaarNumber || !courseName || !completionDate || !certificateFileURL) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    await dbConnect()

    const certificate = await Certificate.create({
      studentName,
      aadhaarNumber,
      courseName,
      completionDate: new Date(completionDate),
      certificateFileURL,
      cloudinaryPublicId,
    })

    return NextResponse.json({ certificate }, { status: 201 })
  } catch (error) {
    console.error('Create certificate error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
