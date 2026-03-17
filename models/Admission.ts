import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IAdmission extends Document {
  _id: mongoose.Types.ObjectId
  name: string
  phone: string
  course: string
  message?: string
  isRead: boolean
  createdAt: Date
  updatedAt: Date
}

const AdmissionSchema = new Schema<IAdmission>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
    },
    message: {
      type: String,
      trim: true,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

const Admission: Model<IAdmission> =
  mongoose.models.Admission || mongoose.model<IAdmission>('Admission', AdmissionSchema)

export default Admission
