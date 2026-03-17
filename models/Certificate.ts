import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ICertificate extends Document {
  _id: mongoose.Types.ObjectId
  studentName: string
  aadhaarNumber: string
  courseName: string
  completionDate: Date
  certificateFileURL: string
  cloudinaryPublicId?: string
  createdAt: Date
  updatedAt: Date
}

const CertificateSchema = new Schema<ICertificate>(
  {
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
    },
    aadhaarNumber: {
      type: String,
      required: [true, 'Aadhaar number is required'],
      index: true,
    },
    courseName: {
      type: String,
      required: [true, 'Course name is required'],
    },
    completionDate: {
      type: Date,
      required: [true, 'Completion date is required'],
    },
    certificateFileURL: {
      type: String,
      required: [true, 'Certificate file URL is required'],
    },
    cloudinaryPublicId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

// Create compound index for efficient searching
CertificateSchema.index({ studentName: 'text' })

const Certificate: Model<ICertificate> =
  mongoose.models.Certificate || mongoose.model<ICertificate>('Certificate', CertificateSchema)

export default Certificate
