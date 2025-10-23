import { getDocuments } from "../../../lib/actions/genericActions";
import AdminFaqsClient from "./AdminFaqsClient"; // Naya client component

export default async function AdminFaqsPage() {
  const result = await getDocuments("Faq");

  if (!result.success) {
    return <div className="p-6 text-red-500">{result.error}</div>;
  }

  return (
    <AdminFaqsClient initialData={result.data} />
  );
}