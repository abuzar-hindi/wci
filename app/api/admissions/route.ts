import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Admission from '@/models/Admission'
import { getCurrentAdmin } from '@/lib/auth'

// GET all admissions (admin only)
export async function GET() {
  try {
    const admin = await getCurrentAdmin()
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()
    const admissions = await Admission.find().sort({ createdAt: -1 })

    return NextResponse.json({ admissions })
  } catch (error) {
    console.error('Get admissions error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST new admission request (public)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, phone, course, message } = body

    if (!name || !phone || !course) {
      return NextResponse.json(
        { error: 'Name, phone, and course are required' },
        { status: 400 }
      )
    }

    await dbConnect()

    const admission = await Admission.create({
      name,
      phone,
      course,
      message,
    })

    return NextResponse.json(
      { success: true, admission },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create admission error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
