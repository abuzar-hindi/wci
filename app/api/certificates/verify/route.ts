import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Certificate from '@/models/Certificate'

// POST - Verify certificate (public)
export async function POST(request: NextRequest) {
  try {
    const { studentName, aadhaarNumber } = await request.json()

    if (!studentName || !aadhaarNumber) {
      return NextResponse.json(
        { error: 'Student name and Aadhaar number are required' },
        { status: 400 }
      )
    }

    await dbConnect()

    // Search with case-insensitive name match and exact Aadhaar
    const certificate = await Certificate.findOne({
      studentName: { $regex: new RegExp(`^${studentName.trim()}$`, 'i') },
      aadhaarNumber: aadhaarNumber.trim(),
    })

    if (!certificate) {
      return NextResponse.json(
        { found: false, message: 'No certificate found matching the provided details' },
        { status: 200 }
      )
    }

    // Return certificate with masked Aadhaar for privacy
    const maskedAadhaar = `XXXX-XXXX-${certificate.aadhaarNumber.slice(-4)}`

    return NextResponse.json({
      found: true,
      certificate: {
        studentName: certificate.studentName,
        maskedAadhaar,
        courseName: certificate.courseName,
        completionDate: certificate.completionDate,
        certificateFileURL: certificate.certificateFileURL,
      },
    })
  } catch (error) {
    console.error('Verify certificate error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
