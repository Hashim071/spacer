// src/lib/actions/genericActions.js

"use server";

import clientPromise from "../mongodb";
import { revalidatePath, revalidateTag } from "next/cache";
import { ObjectId } from "mongodb";
import Testimonial from "../../models/Testimonial";
import Faq from "../../models/Faq";
import Seo from "../../models/Seo";
import Blog from "../../models/Blog";
import { unstable_cache as cache } from "next/cache";
import { writeFile, mkdir } from "fs/promises"; // ✅ NEW: File system imports
import path from "path"; // ✅ NEW: Path module import

// Sab models ko ek jagah rakhein taake aasaani se access ho sakein
const models = {
  Testimonial,
  Faq,
  Seo,
  Blog,
};

// ✅ NEW: handleFileUpload function ko yahan define karein
async function handleFileUpload(imageFile) {
  if (!imageFile || imageFile.size === 0) return null;

  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
  if (imageFile.size > MAX_FILE_SIZE) {
    throw new Error("Image is too large. Maximum size is 2MB.");
  }

  const bytes = await imageFile.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const filename = `${Date.now()}-${imageFile.name.replace(/\s/g, "_")}`;
  const uploadsDir = path.join(process.cwd(), "public/uploads"); // public folder mein save karein
  const filePath = path.join(uploadsDir, filename);

  try {
    await mkdir(uploadsDir, { recursive: true });
    await writeFile(filePath, buffer);
    return `/uploads/${filename}`; // Publicly accessible URL return karein
  } catch (error) {
    console.error("File upload error:", error);
    throw new Error("Could not upload the image.");
  }
}

// GENERIC READ (CACHED): Sirf yeh ek getDocuments function rakhein
export const getDocuments = cache(
  async (modelName) => {
    console.log(`Fetching documents for: ${modelName} (cache miss)`);
    try {
      const collectionName = models[modelName].collection.name;
      const db = (await clientPromise).db("spacr");
      const documents = await db
        .collection(collectionName)
        .find({})
        .sort({ createdAt: -1 })
        .toArray();

      return {
        success: true,
        data: JSON.parse(JSON.stringify(documents)),
      };
    } catch (error) {
      console.error(`Get ${modelName} Error:`, error);
      return { success: false, error: `Failed to fetch ${modelName}.` };
    }
  },
  ["get-all-documents"], // Cache ke liye unique key
  {
    tags: (modelName) => [modelName.toLowerCase()],
  }
);

// GENERIC CREATE: Naya document banayein
export async function createDocument(modelName, formData) {
  const Model = models[modelName];
  if (!Model) return { success: false, error: "Invalid model name." };

  // ✅ UPDATE: File upload ko handle karein
  const profileImageFile = formData.get("profileImageFile"); // New input field
  let profileImageUrl = null;
  try {
    if (profileImageFile && profileImageFile.size > 0) {
      profileImageUrl = await handleFileUpload(profileImageFile);
    }
  } catch (error) {
    return { success: false, error: error.message }; // File upload error handle karein
  }

  const docData = Object.fromEntries(formData.entries());
  delete docData.profileImageFile; // Original file object ko hata dein

  docData.createdAt = new Date();
  docData.updatedAt = new Date();
  if (profileImageUrl) {
    docData.profileImage = profileImageUrl; // Uploaded URL ko save karein
  }

  try {
    const db = (await clientPromise).db("spacr");
    const collectionName = Model.collection.name;
    const result = await db.collection(collectionName).insertOne(docData);

    revalidatePath(`/admin/${collectionName}`);

    return {
      success: true,
      newDocument: JSON.parse(
        JSON.stringify({ ...docData, _id: result.insertedId })
      ),
    };
  } catch (error) {
    console.error(`Create ${modelName} Error:`, error);
    return { success: false, error: "Failed to create document." };
  }
}

// GENERIC UPDATE: Document ko update karein
export async function updateDocument(modelName, formData) {
  const Model = models[modelName];
  if (!Model) return { success: false, error: "Invalid model name." };

  const id = formData.get("id");

  // ✅ UPDATE: File upload ko handle karein
  const profileImageFile = formData.get("profileImageFile"); // New input field
  let profileImageUrl = formData.get("currentProfileImage") || null; // Purani image URL

  try {
    if (profileImageFile && profileImageFile.size > 0) {
      profileImageUrl = await handleFileUpload(profileImageFile); // Nayi file upload karein
    }
  } catch (error) {
    return { success: false, error: error.message }; // File upload error handle karein
  }

  const updates = Object.fromEntries(formData.entries());
  delete updates.id;
  delete updates.profileImageFile; // Original file object ko hata dein
  delete updates.currentProfileImage; // Current image URL ko hata dein

  updates.updatedAt = new Date();
  if (profileImageUrl) {
    updates.profileImage = profileImageUrl; // Uploaded URL ko save karein
  } else {
    // Agar user ne koi nayi file upload nahi ki aur purani field khaali hai
    // to profileImage ko null ya default par set kar dein agar zaruri ho
    // ya is field ko updates object se completely delete kar dein agar empty string ho
    if (updates.profileImage === "") {
      // Agar user ne URL field ko clear kiya hai
      delete updates.profileImage;
    }
  }

  try {
    const db = (await clientPromise).db("spacr");
    const collectionName = Model.collection.name;
    await db
      .collection(collectionName)
      .updateOne({ _id: new ObjectId(id) }, { $set: updates });

    revalidatePath(`/admin/${collectionName}`);
    return {
      success: true,
      updatedDocument: JSON.parse(JSON.stringify({ ...updates, _id: id })),
    };
  } catch (error) {
    console.error(`Update ${modelName} Error:`, error);
    return { success: false, error: "Failed to update document." };
  }
}

// GENERIC DELETE: Document ko delete karein
export async function deleteDocument(modelName, id) {
  const Model = models[modelName];
  if (!Model) return { success: false, error: "Invalid model name." };

  try {
    const db = (await clientPromise).db("spacr");
    const collectionName = Model.collection.name;
    await db.collection(collectionName).deleteOne({ _id: new ObjectId(id) });

    revalidatePath(`/admin/${collectionName}`);
    return { success: true };
  } catch (error) {
    console.error(`Delete ${modelName} Error:`, error);
    return { success: false, error: "Failed to delete document." };
  }
}
export async function getSeoData(pageName) {
  try {
    const db = (await clientPromise).db("spacr");
    const seoData = await db.collection("seos").findOne({ page: pageName });

    if (!seoData) {
      return { success: true, data: { page: pageName } };
    }
    return { success: true, data: JSON.parse(JSON.stringify(seoData)) };
  } catch (error) {
    return { success: false, error: "Failed to fetch SEO data." };
  }
}

// UPDATE or CREATE (Upsert) SEO data
export async function updateSeoData(formData) {
  const page = formData.get("page");
  const updates = Object.fromEntries(formData.entries());
  updates.updatedAt = new Date();

  try {
    const db = (await clientPromise).db("spacr");
    await db.collection("seos").updateOne(
      { page: page },
      {
        $set: updates,
        $setOnInsert: { createdAt: new Date() },
      },
      { upsert: true }
    );

    revalidatePath("/admin/seo");
    return { success: true, message: `SEO for '${page}' page updated.` };
  } catch (error) {
    return { success: false, error: "Failed to update SEO data." };
  }
}
