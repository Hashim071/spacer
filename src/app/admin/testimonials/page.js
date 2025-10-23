// src/app/admin/testimonials/page.js

import { getDocuments } from "../../../lib/actions/genericActions";
import AdminTestimonialsClient from "./AdminTestimonialsClient";

export default async function AdminTestimonialsPage() {
  // Yahan "Testimonial" model ka naam bhejein
  const result = await getDocuments("Testimonial");

  if (!result.success) {
    return <div className="p-6 text-red-500">{result.error}</div>;
  }

  return <AdminTestimonialsClient initialData={result.data} />;
}