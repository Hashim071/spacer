// src/app/admin/contact/page.js (SERVER COMPONENT)

import { getContactSubmissions } from "@/lib/actions/contactActions";
import AdminContactClient from "./AdminContactClient";

export default async function AdminContactPage() {
  const result = await getContactSubmissions();

  // Agar data fetch na ho to error dikhayein
  if (!result.success) {
    return <div className="p-6 text-red-500">{result.error}</div>;
  }

  // Data ko client component mein pass karein
  return <AdminContactClient initialData={result.data} />;
}