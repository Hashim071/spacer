import mongoose from 'mongoose';

const SeoSchema = new mongoose.Schema({
  page: {
    type: String,
    required: true,
    unique: true, // Har page ka naam unique hoga (e.g., 'home', 'about')
  },
  metaTitle: String,
  metaDescription: String,
  metaKeywords: String,
  canonicalUrl: String,
  ogTitle: String,
  ogDescription: String,
  ogImage: String,
  twitterTitle: String,
  twitterDescription: String,
  twitterImage: String,
  footerScripts: String,
  bodyScripts: String,
}, { timestamps: true });

export default mongoose.models.Seo || mongoose.model('Seo', SeoSchema);