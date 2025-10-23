// src/app/admin/blogs/AdminBlogsClient.js (FULLY UPDATED AND CORRECTED)

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PlusCircle, Trash2, Edit, X } from "lucide-react";
import {
  createBlog,
  updateBlog,
  deleteBlog,
} from "../../../lib/actions/blogActions";

const initialBlogState = {
  authorName: "Admin",
  categoryId: 1,
  title: "",
  subheading: "",
  thumbnail: "",
  description: "",
  image: "",
  tags: "",
  focusKeyword: "",
  status: "draft",
  publishedAt: new Date().toISOString().split("T")[0],
  metaTitle: "",
  metaDescription: "",
};

// Hydration error se bachne ke liye Client-Side Date Component
const ClientOnlyDate = ({ dateString }) => {
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    if (dateString) {
      setFormattedDate(new Date(dateString).toLocaleDateString());
    }
  }, [dateString]);

  if (!formattedDate) {
    return null;
  }

  return <>{formattedDate}</>;
};

export default function AdminBlogsClient({ initialData }) {
  const [blogs, setBlogs] = useState(initialData);
  const [editBlog, setEditBlog] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleAdd = async (formData) => {
    const result = await createBlog(formData);
    if (result.success) {
      setBlogs((prev) => [result.newBlog, ...prev]);
      setIsFormVisible(false);
    } else {
      alert(result.error); // Server errors ke liye alert abhi bhi theek hai
    }
  };

  const handleUpdate = async (formData) => {
    const result = await updateBlog(formData);
    if (result.success) {
      setBlogs((prev) =>
        prev.map((item) =>
          item._id === result.updatedBlog._id
            ? { ...item, ...result.updatedBlog }
            : item
        )
      );
      setEditBlog(null);
    } else {
      alert(result.error);
    }
  };

  const handleDelete = async () => {
    const result = await deleteBlog(deleteId);
    if (result.success) {
      setBlogs((prev) => prev.filter((item) => item._id !== deleteId));
      setDeleteId(null);
    } else {
      alert(result.error);
    }
  };

  // Reusable Form Fields Component
  const BlogFormFields = ({ blog }) => {
    const [preview, setPreview] = useState(blog.image || null);
    const [publishedDate, setPublishedDate] = useState("");
    const [imageError, setImageError] = useState(""); // ✅ Nayi state error message ke liye

    useEffect(() => {
      if (blog.publishedAt) {
        const formattedDate = new Date(blog.publishedAt)
          .toISOString()
          .split("T")[0];
        setPublishedDate(formattedDate);
      }
    }, [blog.publishedAt]);

    const handleFileChange = (e) => {
      // Pehle purane error ko saaf karein
      setImageError("");

      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];

        const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
        if (file.size > MAX_FILE_SIZE) {
          // ✅ alert ke bajaye state mein error message set karein
          setImageError("Image is too large! Max size is 2MB.");
          e.target.value = null;
          setPreview(blog.image || null);
          return;
        }

        setPreview(URL.createObjectURL(file));
      }
    };

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        {/* Core Content */}
        <h3 className="md:col-span-2 text-lg font-semibold text-gray-600 pb-2 mb-3 border-b">
          Core Content
        </h3>
        <input
          type="text"
          name="title"
          placeholder="Title*"
          defaultValue={blog.title}
          required
          className="w-full p-3 bg-white border border-gray-300 rounded-md"
        />
        <input
          type="text"
          name="subheading"
          placeholder="Subheading"
          defaultValue={blog.subheading}
          className="w-full p-3 bg-white border border-gray-300 rounded-md"
        />
        <div className="md:col-span-2">
          <textarea
            name="description"
            placeholder="Description / Content*"
            defaultValue={blog.description}
            rows="8"
            required
            className="w-full p-3 bg-white border border-gray-300 rounded-md"
          ></textarea>
        </div>

        {/* Images & SEO */}
        <h3 className="md:col-span-2 text-lg font-semibold text-gray-600 pb-2 mb-3 border-b">
          Image & SEO
        </h3>
        <div>
          <label className="block text-sm font-medium mb-1">
            Featured Image
          </label>
          <input
            type="file"
            name="imageFile"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <input type="hidden" name="imageUrl" value={blog.image || ""} />

          {/* ✅ Error message ko yahan display karein */}
          {imageError && (
            <p className="mt-2 text-sm text-red-600">{imageError}</p>
          )}

          {preview && (
            <Image
              src={preview}
              alt="Preview"
              width={150}
              height={90}
              className="rounded-md object-cover mt-2"
            />
          )}
        </div>
        <input
          type="text"
          name="thumbnail"
          placeholder="Thumbnail URL (Optional)"
          defaultValue={blog.thumbnail}
          className="w-full p-3 bg-white border border-gray-300 rounded-md"
        />
        <input
          type="text"
          name="tags"
          placeholder="Tags (comma-separated)"
          defaultValue={blog.tags}
          className="w-full p-3 bg-white border border-gray-300 rounded-md"
        />
        <input
          type="text"
          name="focusKeyword"
          placeholder="Focus Keyword"
          defaultValue={blog.focusKeyword}
          className="w-full p-3 bg-white border border-gray-300 rounded-md"
        />

        {/* Publishing */}
        <h3 className="md:col-span-2 text-lg font-semibold text-gray-600 pb-2 mb-3 border-b">
          Publishing
        </h3>
        <select
          name="status"
          defaultValue={blog.status}
          className="w-full p-3 bg-white border border-gray-300 rounded-md"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
        <input
          type="date"
          name="publishedAt"
          value={publishedDate}
          onChange={(e) => setPublishedDate(e.target.value)}
          className="w-full p-3 bg-white border border-gray-300 rounded-md"
        />
      </div>
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Manage Blogs</h1>
          <p className="text-gray-600 mt-1">Add, edit, or remove blog posts.</p>
        </div>
        <button
          onClick={() => setIsFormVisible(!isFormVisible)}
          className="flex items-center bg-[#36478F] text-white font-semibold py-2 px-4 rounded-lg"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          {isFormVisible ? "Cancel" : "Add New Blog"}
        </button>
      </div>

      {/* Add New Blog Form */}
      {isFormVisible && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-10">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              await handleAdd(formData);
            }}
            encType="multipart/form-data"
          >
            <BlogFormFields blog={initialBlogState} />
            <div className="flex justify-end pt-3">
              <button
                type="submit"
                className="bg-green-500 text-white px-6 py-2 rounded-md"
              >
                Publish Blog
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Blogs Table */}
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Image
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {blogs.length > 0 ? (
              blogs.map((blog) => (
                <tr key={blog._id} className="hover:bg-gray-50">
                  <td className="py-4 px-4 align-middle">
                    <Image
                      src={
                        blog.image ||
                        "https://placehold.co/80x50/E2E8F0/A0AEC0?text=No+Image"
                      }
                      alt={blog.title}
                      width={80}
                      height={50}
                      className="rounded-md object-cover"
                    />
                  </td>
                  <td className="py-4 px-4 align-middle font-medium text-gray-900">
                    {blog.title}
                  </td>
                  <td className="py-4 px-4 align-middle">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        blog.status === "published"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {blog.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 align-middle text-sm text-gray-500 whitespace-nowrap">
                    <ClientOnlyDate dateString={blog.publishedAt} />
                  </td>
                  <td className="py-4 px-4 align-middle whitespace-nowrap">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setEditBlog(blog)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteId(blog._id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-500">
                  No blogs found. Add a new one to get started!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editBlog && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              await handleUpdate(formData);
            }}
            className="bg-white rounded-lg p-6 w-full max-w-3xl shadow-lg max-h-[90vh] overflow-y-auto"
            encType="multipart/form-data"
          >
            <input type="hidden" name="id" value={editBlog._id} />
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-[#36478F]">
                Edit Blog Post
              </h2>
              <button
                type="button"
                onClick={() => setEditBlog(null)}
                className="text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <BlogFormFields blog={editBlog} />
            <div className="flex justify-end gap-3 mt-5">
              <button
                type="button"
                onClick={() => setEditBlog(null)}
                className="px-4 py-2 rounded-md border"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-[#36478F] text-white"
              >
                Update
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Delete Blog Post?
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
