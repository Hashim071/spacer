import mongoose from 'mongoose';

const FaqSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, "Question is required."],
  },
  answer: {
    type: String,
    required: [true, "Answer is required."],
  },
  // ✅ Naya 'type' field yahan add kiya hai
  type: {
    type: String,
    required: [true, "FAQ type is required."],
    // 'enum' sirf in do values ko allow karega
    enum: {
      values: ['shopper', 'traveller'],
      message: '{VALUE} is not a supported type. Please choose shopper or traveller.'
    }
  },
}, { timestamps: true });

export default mongoose.models.Faq || mongoose.model('Faq', FaqSchema);