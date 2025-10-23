"use server";

// ✅ CHANGE: Dono imports ko yahan ek line mein merge kar diya hai
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import clientPromise from "../mongodb";
import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";


async function handleFileUpload(imageFile) {
  if (!imageFile || imageFile.size === 0) return null;

  // ✅ STEP 1: File size ko bytes mein check karein
  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes
  if (imageFile.size > MAX_FILE_SIZE) {
    // Agar file bari hai to error throw karein
    throw new Error("Image is too large. Maximum size is 2MB.");
  }

  const bytes = await imageFile.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const filename = `${Date.now()}-${imageFile.name.replace(/\s/g, "_")}`;
  const uploadsDir = path.join(process.cwd(), "public/uploads");
  const filePath = path.join(uploadsDir, filename);

  try {
    await mkdir(uploadsDir, { recursive: true });
    await writeFile(filePath, buffer);
    return `/uploads/${filename}`;
  } catch (error) {
    console.error("File upload error:", error);
    // Yahan bhi error throw karna behtar hai
    throw new Error("Could not upload the image.");
  }
}

// Public page ke liye TAMAM published blogs fetch karega
export async function getAllPublishedBlogs() {
  try {
    const db = (await clientPromise).db("spacr");
    const blogs = await db
      .collection("blogs")
      .find({ status: "published" }) // Sirf published posts
      .sort({ publishedAt: -1 }) // Sab se nayi post pehle
      // .limit(3) ko yahan se hata diya gaya hai
      .toArray();

    return { success: true, data: JSON.parse(JSON.stringify(blogs)) };
  } catch (error) {
    console.error("Get All Published Blogs Error:", error);
    return { success: false, error: "Failed to fetch published blogs." };
  }
}
// GET Blogs
export async function getBlogs() {
  try {
    const db = (await clientPromise).db("spacr");
    const blogs = await db
      .collection("blogs")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return { success: true, data: JSON.parse(JSON.stringify(blogs)) };
  } catch (error) {
    console.error("Get Blogs Error:", error);
    return { success: false, error: "Failed to fetch blogs." };
  }
}

// CREATE: Naya blog post image ke sath banayein
export async function createBlog(formData) {
  try {
    // ✅ try block ab poore function ko cover kar raha hai
    const imageFile = formData.get("imageFile");

    // handleFileUpload ab error throw kar sakta hai, jo catch block mein jayega
    const imageUrl = await handleFileUpload(imageFile);

    const tagsString = formData.get("tags") || "";
    const tagsArray = tagsString
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag);

    const newBlog = {
      title: formData.get("title"),
      subheading: formData.get("subheading"),
      description: formData.get("description"),
      image: imageUrl,
      tags: tagsArray,
      status: formData.get("status"),
      publishedAt: new Date(formData.get("publishedAt")),
      authorName: "Admin",
      categoryId: 1,
      thumbnail: formData.get("thumbnail"),
      focusKeyword: formData.get("focusKeyword"),
      metaTitle: formData.get("metaTitle"),
      metaDescription: formData.get("metaDescription"),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const db = (await clientPromise).db("spacr");
    const result = await db.collection("blogs").insertOne(newBlog);

    revalidatePath("/admin/blogs");
    return {
      success: true,
      newBlog: JSON.parse(
        JSON.stringify({ ...newBlog, _id: result.insertedId })
      ),
    };
  } catch (error) {
    // ✅ Catch block ab specific error message return karega
    console.error("Create Blog Error:", error.message);
    // User ko generic message ke bajaye asal error message bhejein
    return { success: false, error: error.message };
  }
}

// UPDATE: Blog post ko image ke sath update karein
export async function updateBlog(formData) {
  try {
    // ✅ try block poore function ko cover kar raha hai
    const id = formData.get("id");
    const imageFile = formData.get("imageFile");
    let imageUrl = formData.get("imageUrl");

    const uploadedImageUrl = await handleFileUpload(imageFile);
    if (uploadedImageUrl) {
      imageUrl = uploadedImageUrl;
    }

    const tagsString = formData.get("tags") || "";
    const tagsArray = tagsString
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag);

    const updates = {
      title: formData.get("title"),
      subheading: formData.get("subheading"),
      description: formData.get("description"),
      image: imageUrl,
      tags: tagsArray,
      status: formData.get("status"),
      publishedAt: new Date(formData.get("publishedAt")),
      thumbnail: formData.get("thumbnail"),
      focusKeyword: formData.get("focusKeyword"),
      metaTitle: formData.get("metaTitle"),
      metaDescription: formData.get("metaDescription"),
      updatedAt: new Date(),
    };

    const db = (await clientPromise).db("spacr");
    await db
      .collection("blogs")
      .updateOne({ _id: new ObjectId(id) }, { $set: updates });

    revalidatePath("/admin/blogs");
    return {
      success: true,
      updatedBlog: JSON.parse(JSON.stringify({ ...updates, _id: id })),
    };
  } catch (error) {
    // ✅ Catch block ab specific error message return karega
    console.error("Update Blog Error:", error.message);
    return { success: false, error: error.message };
  }
}

export async function getBlogById(id) {
  try {
    // ID ko MongoDB ObjectId mein convert karein
    const blogId = new ObjectId(id);

    const db = (await clientPromise).db("spacr");
    const blog = await db.collection("blogs").findOne({ _id: blogId });

    if (!blog) {
      return { success: false, error: "Blog not found." };
    }

    return { success: true, data: JSON.parse(JSON.stringify(blog)) };
  } catch (error) {
    console.error("Get Blog By ID Error:", error);
    return { success: false, error: "Failed to fetch blog post." };
  }
}
// DELETE Blog
export async function deleteBlog(id) {
  try {
    const db = (await clientPromise).db("spacr");
    await db.collection("blogs").deleteOne({ _id: new ObjectId(id) });
    revalidatePath("/admin/blogs");
    return { success: true };
  } catch (error) {
    console.error("Delete Blog Error:", error);
    return { success: false, error: "Failed to delete blog post." };
  }
}
