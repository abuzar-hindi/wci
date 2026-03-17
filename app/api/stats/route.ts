import { NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Certificate from '@/models/Certificate'
import Admission from '@/models/Admission'
import Message from '@/models/Message'
import { getCurrentAdmin } from '@/lib/auth'

export async function GET() {
  try {
    const admin = await getCurrentAdmin()
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()

    const [
      totalCertificates,
      totalAdmissions,
      unreadAdmissions,
      totalMessages,
      unreadMessages,
    ] = await Promise.all([
      Certificate.countDocuments(),
      Admission.countDocuments(),
      Admission.countDocuments({ isRead: false }),
      Message.countDocuments(),
      Message.countDocuments({ isRead: false }),
    ])

    return NextResponse.json({
      stats: {
        totalCertificates,
        totalAdmissions,
        unreadAdmissions,
        totalMessages,
        unreadMessages,
      },
    })
  } catch (error) {
    console.error('Get stats error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
