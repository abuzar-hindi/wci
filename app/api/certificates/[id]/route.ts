import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Certificate from '@/models/Certificate'
import { getCurrentAdmin } from '@/lib/auth'
import { deleteFromCloudinary } from '@/lib/cloudinary'

// DELETE certificate (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getCurrentAdmin()
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    await dbConnect()

    const certificate = await Certificate.findById(id)

    if (!certificate) {
      return NextResponse.json(
        { error: 'Certificate not found' },
        { status: 404 }
      )
    }

    // Delete from Cloudinary if publicId exists
    if (certificate.cloudinaryPublicId) {
      try {
        await deleteFromCloudinary(certificate.cloudinaryPublicId)
      } catch (cloudinaryError) {
        console.error('Cloudinary delete error:', cloudinaryError)
        // Continue with deletion even if Cloudinary fails
      }
    }

    await Certificate.findByIdAndDelete(id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete certificate error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
