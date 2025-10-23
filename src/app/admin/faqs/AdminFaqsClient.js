"use client";

import { useState } from "react";
import { PlusCircle, Trash2, Edit2, X } from "lucide-react";
import {
  createDocument,
  updateDocument,
  deleteDocument,
} from "../../../lib/actions/genericActions";

export default function AdminFaqsClient({ initialData }) {
  const [data, setData] = useState(initialData);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const modelName = "Faq"; // ✅ Sirf yahan model ka naam batayein

  const handleAdd = async (formData) => {
    const result = await createDocument(modelName, formData);
    if (result.success) {
      setData(prev => [result.newDocument, ...prev]);
      document.getElementById('add-form').reset();
    } else {
      alert(result.error);
    }
  };
  
  const handleUpdate = async (formData) => {
    const result = await updateDocument(modelName, formData);
    if (result.success) {
      setData(prev => 
        prev.map(item => 
          item._id === result.updatedDocument._id ? { ...item, ...result.updatedDocument } : item
        )
      );
      setEditItem(null);
    } else {
      alert(result.error);
    }
  };

  const handleDelete = async () => {
    const result = await deleteDocument(modelName, deleteId);
    if (result.success) {
      setData(prev => prev.filter(item => item._id !== deleteId));
      setDeleteId(null);
    } else {
      alert(result.error);
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">FAQs</h1>
      <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">Manage frequently asked questions.</p>

      {/* Add New FAQ Form */}
      <form id="add-form" action={handleAdd} className="bg-white p-5 sm:p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-lg sm:text-xl font-semibold text-[#36478F] mb-4 flex items-center gap-2">
          <PlusCircle className="w-5 h-5" /> Add New FAQ
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input name="question" type="text" placeholder="Question" required className="border border-gray-300 rounded-md p-3 text-sm sm:text-base focus:ring-2 focus:ring-[#36478F]" />
          <input name="answer" type="text" placeholder="Answer" required className="border border-gray-300 rounded-md p-3 text-sm sm:text-base focus:ring-2 focus:ring-[#36478F]" />
          {/* ✅ Type selection dropdown add kiya hai */}
          <select name="type" required className="border border-gray-300 rounded-md p-3 text-sm sm:text-base focus:ring-2 focus:ring-[#36478F]">
            <option value="">Select Type</option>
            <option value="shopper">Shopper</option>
            <option value="traveller">Traveller</option>
          </select>
        </div>
        <button type="submit" className="mt-4 bg-[#36478F] text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-md text-sm sm:text-base hover:bg-[#4F57C4] transition">
          Add FAQ
        </button>
      </form>

      {/* FAQ List */}
      <div className="bg-white p-5 sm:p-6 rounded-lg shadow-md">
        <h2 className="text-lg sm:text-xl font-semibold text-[#36478F] mb-4">All FAQs</h2>
        {data.length === 0 ? (
          <p className="text-gray-500 text-sm sm:text-base">No FAQs added yet.</p>
        ) : (
          <div className="space-y-4">
            {data.map((item) => (
              <div key={item._id} className="border border-gray-200 rounded-md p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-gray-800 text-base sm:text-lg">{item.question}</h3>
                  <p className="text-gray-600 mt-1 text-sm sm:text-base">{item.answer}</p>
                   {/* ✅ FAQ ka type yahan display hoga */}
                  <div className="mt-2">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium capitalize">
                      {item.type}
                    </span>
                  </div>
                </div>
                <div className="flex gap-4 justify-end sm:justify-start">
                  <button onClick={() => setEditItem(item)} className="text-blue-500 hover:text-blue-700"><Edit2 className="w-5 h-5" /></button>
                  <button onClick={() => setDeleteId(item._id)} className="text-red-500 hover:text-red-700"><Trash2 className="w-5 h-5" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <form action={handleUpdate} className="bg-white rounded-lg p-5 sm:p-6 w-full max-w-md sm:max-w-lg shadow-lg relative">
            <input type="hidden" name="id" value={editItem._id} />
            <button type="button" onClick={() => setEditItem(null)} className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"><X className="w-5 h-5" /></button>
            <h2 className="text-lg sm:text-xl font-semibold text-[#36478F] mb-4">Edit FAQ</h2>
            <div className="space-y-4">
              <input name="question" type="text" defaultValue={editItem.question} required className="border border-gray-300 rounded-md w-full p-3 text-sm sm:text-base focus:ring-2 focus:ring-[#36478F]" placeholder="Question" />
              <input name="answer" type="text" defaultValue={editItem.answer} required className="border border-gray-300 rounded-md w-full p-3 text-sm sm:text-base focus:ring-2 focus:ring-[#36478F]" placeholder="Answer" />
               {/* ✅ Edit ke liye type selection dropdown */}
              <select name="type" defaultValue={editItem.type} required className="border border-gray-300 rounded-md w-full p-3 text-sm sm:text-base focus:ring-2 focus:ring-[#36478F]">
                <option value="shopper">Shopper</option>
                <option value="traveller">Traveller</option>
              </select>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
              <button type="button" onClick={() => setEditItem(null)} className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100 text-sm sm:text-base">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-md bg-[#36478F] text-white hover:bg-[#4F57C4] text-sm sm:text-base">Update</button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-5 sm:p-6 w-full max-w-sm sm:max-w-md shadow-lg text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Delete FAQ?</h2>
            <p className="text-gray-600 mb-5 text-sm sm:text-base">Are you sure you want to delete this FAQ? This action cannot be undone.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <button onClick={() => setDeleteId(null)} className="px-5 py-2 rounded-md border border-gray-300 hover:bg-gray-100 text-sm sm:text-base">Cancel</button>
              <button onClick={handleDelete} className="px-5 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 text-sm sm:text-base">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}