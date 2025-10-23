// src/app/admin/blogs/page.js  (CORRECTED CODE)

import { getBlogs } from "@/lib/actions/blogActions"; // ✅ CHANGE: Sahi function import karein
import AdminBlogsClient from "./AdminBlogsClient";

export default async function AdminBlogsPage() {
  // ✅ CHANGE: Sahi function ko call karein
  const result = await getBlogs();

  if (!result.success) {
    return <div className="p-6 text-red-500">{result.error}</div>;
  }

  return <AdminBlogsClient initialData={result.data} />;
}