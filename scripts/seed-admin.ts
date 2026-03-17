/**
 * Admin Seed Script
 * 
 * This script creates the initial admin user for World Computer Institute.
 * 
 * Usage:
 * 1. Make sure MONGODB_URI is set in your environment
 * 2. Run: npx ts-node scripts/seed-admin.ts
 * 
 * Or with different credentials:
 * ADMIN_EMAIL=custom@email.com ADMIN_PASSWORD=CustomPass123 npx ts-node scripts/seed-admin.ts
 */

import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import 'dotenv/config'

// Default admin credentials
const DEFAULT_EMAIL = 'admin@worldcomputer.in'
const DEFAULT_PASSWORD = 'Admin@123'

// Admin schema (matching the model)
const AdminSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
})

async function seedAdmin() {
  const MONGODB_URI = process.env.MONGODB_URI

  if (!MONGODB_URI) {
    console.error('Error: MONGODB_URI environment variable is not set')
    console.log('\nPlease set your MongoDB connection string:')
    console.log('  export MONGODB_URI="mongodb+srv://..."')
    process.exit(1)
  }

  try {
    console.log('Connecting to MongoDB...')
    await mongoose.connect(MONGODB_URI)
    console.log('Connected successfully!\n')

    const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema)

    const email = process.env.ADMIN_EMAIL || DEFAULT_EMAIL
    const password = process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email })
    
    if (existingAdmin) {
      console.log(`Admin with email "${email}" already exists.`)
      console.log('No changes made.')
    } else {
      // Hash password
      const saltRounds = 12
      const hashedPassword = await bcrypt.hash(password, saltRounds)

      // Create admin
      await Admin.create({
        email,
        password: hashedPassword,
      })

      console.log('Admin user created successfully!')
      console.log('\n---------------------------------')
      console.log('Admin Credentials:')
      console.log(`  Email: ${email}`)
      console.log(`  Password: ${password}`)
      console.log('---------------------------------')
      console.log('\nIMPORTANT: Please change the password after first login!')
    }

  } catch (error) {
    console.error('Error seeding admin:', error)
    process.exit(1)
  } finally {
    await mongoose.disconnect()
    console.log('\nDisconnected from MongoDB.')
  }
}

seedAdmin()
