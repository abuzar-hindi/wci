import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Message from '@/models/Message'
import { getCurrentAdmin } from '@/lib/auth'

// GET all messages (admin only)
export async function GET() {
  try {
    const admin = await getCurrentAdmin()
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()
    const messages = await Message.find().sort({ createdAt: -1 })

    return NextResponse.json({ messages })
  } catch (error) {
    console.error('Get messages error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST new message (public)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, phone, subject, message } = body

    if (!name || !phone || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    await dbConnect()

    const newMessage = await Message.create({
      name,
      phone,
      subject,
      message,
    })

    return NextResponse.json(
      { success: true, message: newMessage },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create message error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
