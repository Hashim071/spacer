// src/app/admin/testimonials/AdminTestimonialsClient.js (FULLY UPDATED AND CORRECTED)

"use client";

import { useState } from "react";
import Image from "next/image";
import { PlusCircle, Trash2, Edit2, X, PlayCircle } from "lucide-react";

import {
  createDocument,
  updateDocument,
  deleteDocument,
} from "../../../lib/actions/genericActions";

// ✅ 1. Is function ko update kiya gaya hai taake yeh spaces ko ignore kare
function getThumbnailUrl(item) {
  // Agar image path hai AUR woh khaali space nahi hai, to usay return karein
  if (item.image && item.image.trim() !== "") {
    return item.image;
  }
  // Agar video URL hai, to us se thumbnail banayein
  if (item.videoUrl && item.videoUrl.includes("youtube.com/embed/")) {
    const videoId = item.videoUrl.split("/embed/")[1].split("?")[0];
    return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
  }
  // Agar kuch na ho, to placeholder return karein
  return "https://placehold.co/600x400/E2E8F0/A0AEC0?text=No+Preview";
}

function getProfileImageUrl(item) {
  return item.profileImage || "/default-profile.png";
}

export default function AdminTestimonialsClient({ initialData }) {
  const [data, setData] = useState(initialData);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const modelName = "Testimonial";

  const handleAdd = async (formData) => {
    const result = await createDocument(modelName, formData);
    if (result.success) {
      const newItemWithDefaults = {
        ...result.newDocument,
        profileImage: result.newDocument.profileImage || "/default-profile.png",
      };
      setData((prevData) => [newItemWithDefaults, ...prevData]);
      document.getElementById("add-form").reset();
    } else {
      alert(result.error);
    }
  };

  const handleUpdate = async (formData) => {
    const result = await updateDocument(modelName, formData);
    if (result.success) {
      setData((prevData) =>
        prevData.map((item) =>
          item._id === result.updatedDocument._id
            ? {
                ...item,
                ...result.updatedDocument,
                profileImage:
                  result.updatedDocument.profileImage || "/default-profile.png",
              }
            : item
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
      setData((prevData) => prevData.filter((item) => item._id !== deleteId));
      setDeleteId(null);
    } else {
      alert(result.error);
    }
  };

  // Reusable Form Fields Component for Add/Edit
  const TestimonialFormFields = ({ item, isEdit = false }) => {
    const [profileImagePreview, setProfileImagePreview] = useState(
      item.profileImage || null
    );
    const [imageError, setImageError] = useState("");

    const handleProfileFileChange = (e) => {
      setImageError("");
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const MAX_FILE_SIZE = 2 * 1024 * 1024;

        if (file.size > MAX_FILE_SIZE) {
          setImageError("Profile image is too large! Max size is 2MB.");
          e.target.value = null;
          setProfileImagePreview(item.profileImage || null);
          return;
        }
        setProfileImagePreview(URL.createObjectURL(file));
      } else {
        setProfileImagePreview(item.profileImage || null);
      }
    };

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="title"
          type="text"
          placeholder="Title"
          required
          defaultValue={item.title}
          className="border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#36478F]"
        />
        <input
          name="name"
          type="text"
          placeholder="Client Name (e.g., Sarah K.)"
          required
          defaultValue={item.name}
          className="border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#36478F]"
        />
        <input
          name="details"
          type="text"
          placeholder="Details (e.g., Shopper from New York)"
          required
          defaultValue={item.details}
          className="border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#36478F]"
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Profile Image
          </label>
          <input
            name="profileImageFile"
            type="file"
            accept="image/*"
            onChange={handleProfileFileChange}
            className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          {isEdit && (
            <input
              type="hidden"
              name="currentProfileImage"
              value={item.profileImage || ""}
            />
          )}
          {imageError && (
            <p className="mt-1 text-sm text-red-600">{imageError}</p>
          )}
          {profileImagePreview && (
            <Image
              src={profileImagePreview}
              alt="Profile Preview"
              width={60}
              height={60}
              className="rounded-full object-cover mt-2 border border-gray-200"
            />
          )}
        </div>
        <input
          name="image"
          type="text"
          placeholder="Main Image URL or Path"
          defaultValue={item.image}
          className="border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#36478F]"
        />
        <input
          name="videoUrl"
          type="text"
          placeholder="Video URL (YouTube embed link)"
          defaultValue={item.videoUrl}
          className="border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#36478F]"
        />
      </div>
    );
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Manage Testimonials
      </h1>
      <p className="text-gray-600 mb-8">
        Add, edit, or remove testimonials shown on your website.
      </p>

      <form
        id="add-form"
        action={handleAdd}
        className="bg-white p-6 rounded-lg shadow-md mb-10"
      >
        <h2 className="text-xl font-semibold text-[#36478F] mb-4 flex items-center gap-2">
          <PlusCircle className="w-5 h-5" /> Add New Testimonial
        </h2>
        <TestimonialFormFields
          item={{
            title: "",
            name: "",
            details: "",
            image: "",
            videoUrl: "",
            profileImage: "",
          }}
        />
        <button
          type="submit"
          className="mt-5 bg-[#36478F] text-white px-6 py-2 rounded-md hover:bg-[#4F57C4] transition"
        >
          Add Testimonial
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((item) => {
          const thumbnailUrl = getThumbnailUrl(item);
          const profileImg = getProfileImageUrl(item);

          return (
            <div
              key={item._id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="aspect-video bg-gray-100 relative group">
                <Image
                  src={thumbnailUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/600x400/E2E8F0/A0AEC0?text=Image+Error";
                  }}
                />
                {item.videoUrl && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="w-16 h-16 text-white/80" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 truncate">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 mt-2 mb-3">
                  <Image
                    src={profileImg}
                    alt={item.name}
                    width={24}
                    height={24}
                    className="rounded-full object-cover"
                  />
                  <p className="text-sm text-gray-700 font-medium truncate">
                    {item.name}
                  </p>
                </div>
                <p className="text-xs text-gray-500 truncate mb-3">
                  {item.details}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setEditItem(item)}
                    className="flex items-center gap-2 text-blue-500 hover:text-blue-700 text-sm font-medium"
                  >
                    <Edit2 className="w-4 h-4" /> Edit
                  </button>
                  <button
                    onClick={() => setDeleteId(item._id)}
                    className="flex items-center gap-2 text-red-500 hover:text-red-700 text-sm font-medium"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {data.length === 0 && (
        <p className="text-gray-500 text-center mt-8">
          No testimonials yet. Add one using the form above.
        </p>
      )}

      {editItem && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            action={handleUpdate}
            className="bg-white rounded-lg p-6 w-[90%] max-w-md shadow-lg"
          >
            <input type="hidden" name="id" value={editItem._id} />
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-[#36478F]">
                Edit Testimonial
              </h2>
              <button
                type="button"
                onClick={() => setEditItem(null)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <TestimonialFormFields item={editItem} isEdit={true} />
            <div className="flex justify-end gap-3 mt-5">
              <button
                type="button"
                onClick={() => setEditItem(null)}
                className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-[#36478F] text-white hover:bg-[#4F57C4]"
              >
                Update
              </button>
            </div>
          </form>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[90%] max-w-sm shadow-lg text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Delete Testimonial?
            </h2>
            <p className="text-gray-600 mb-5">
              Are you sure? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeleteId(null)}
                className="px-5 py-2 rounded-md border border-gray-300 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-5 py-2 rounded-md bg-red-500 text-white hover:bg-red-600"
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
