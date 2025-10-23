// models/Testimonial.js (Updated Code)

import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required."],
  },
  subtitle: {
    type: String,
    required: [true, "Subtitle is required."],
  },
  image: {
    type: String, // Main image/thumbnail URL
  },
  videoUrl: {
    type: String, // YouTube embed URL
  },
  // ✅ YEH NAYA FIELD ADD KAREIN
  profileImage: {
    type: String,
    default: '/default-profile.png' // Ek default image set kar dein agar koi na ho
  },
}, { timestamps: true });

export default mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);