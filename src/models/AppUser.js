// src/models/AppUser.js
import mongoose from 'mongoose';

const DeviceSchema = new mongoose.Schema({
  deviceName: { type: String },
  deviceType: { type: String, enum: ['android', 'ios', 'web'] },
  deviceUniqueId: { type: String },
  firebaseToken: { type: String }, // For push notifications
  lastLogin: { type: Date, default: Date.now }
});

const AppUserSchema = new mongoose.Schema({
  userID: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  fullName: {
    type: String,
    required: [true, "Please provide a full name."],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Please provide an email."],
    unique: true,
    lowercase: true,
    match: [/.+\@.+\..+/, "Please fill a valid email address"],
  },
  // ✅ NAYI CHANGE: Password field add ki gayi hai
  password: {
    type: String,
    required: [true, "Please provide a password."],
    select: false, // Yeh password ko queries mein default tor par return nahi karega
  },
  profilePictureURL: {
    type: String,
    default: 'https://i.ibb.co/cc4MBZG/Default-profile-picture-avatar-photo-placeholder-Vector-illustration.jpg',
  },
  phoneNumber: {
    type: String,
    trim: true,
  },
  countryCode: {
    type: String,
  },
  authType: {
    type: String,
    required: true,
    enum: ['apple', 'google', 'email', 'phone'],
    default: 'email',
  },
  socialId: {
    type: String,
    sparse: true, 
    unique: true,
  },
  devices: [DeviceSchema],

}, { 
  timestamps: true 
});

export default mongoose.models.AppUser || mongoose.model('AppUser', AppUserSchema);