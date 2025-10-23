// src/app/admin/contact/AdminContactClient.js (CLIENT COMPONENT)

"use client";

import { useState } from "react";
import { Mail, User, Trash2, X } from "lucide-react";
import { deleteContactSubmission } from "@/lib/actions/contactActions";

export default function AdminContactClient({ initialData }) {
  const [submissions, setSubmissions] = useState(initialData);
  const [deleteId, setDeleteId] = useState(null);

  // Delete function
  const handleDelete = async () => {
    if (!deleteId) return;
    const result = await deleteContactSubmission(deleteId);

    if (result.success) {
      setSubmissions((prev) => prev.filter((item) => item._id !== deleteId));
      setDeleteId(null);
    } else {
      alert(result.error);
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
        Contact Submissions
      </h1>
      <p className="text-gray-600 mb-6 sm:mb-8">
        Messages received from the contact form.
      </p>

      <div className="bg-white p-5 sm:p-6 rounded-lg shadow-md">
        {submissions.length === 0 ? (
          <p className="text-gray-500 text-center py-10">
            No messages received yet.
          </p>
        ) : (
          <div className="space-y-4">
            {submissions.map((item) => (
              <div
                key={item._id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <User size={14} />
                      <span className="font-semibold text-gray-800">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Mail size={14} />
                      <a
                        href={`mailto:${item.email}`}
                        className="text-blue-600 hover:underline"
                      >
                        {item.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-gray-400">
                      {new Date(item.createdAt).toLocaleString()}
                    </span>
                    <button
                      onClick={() => setDeleteId(item._id)}
                      className="text-red-500 hover:text-red-700"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t">
                  <p className="text-gray-700">{item.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Delete Message?
            </h2>
            <p className="text-gray-600 mb-5">
              Are you sure? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeleteId(null)}
                className="px-5 py-2 rounded-md border"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-5 py-2 rounded-md bg-red-500 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}