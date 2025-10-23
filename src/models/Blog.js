import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema(
  {
    authorName: { type: String, default: "Admin" },
    categoryId: { type: Number, default: 1 },
    title: { type: String, required: true },
    subheading: String,
    thumbnail: String,
    description: { type: String, required: true },
    image: String,
    // ✅ Tags ko ab array ke tor par save karenge
    tags: { type: [String] }, 
    focusKeyword: String,
    imageOptimization: { type: Boolean, default: false },
    outboundLink: String,
    internalLink: String,
    // ✅ Status ko enum bana diya hai taake ghalat value na aye
    status: { 
      type: String, 
      enum: ['draft', 'published'],
      default: "draft" 
    },
    publishedAt: { type: Date, default: Date.now },
    metaTitle: String,
    metaDescription: String,
  },
  { timestamps: true }
);

export default mongoose.models.Blog || mongoose.model("Blog", BlogSchema);