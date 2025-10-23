'use server';

import clientPromise from '../mongodb';
import { revalidatePath } from 'next/cache';
import { ObjectId } from 'mongodb';

// CREATE: Naya contact message database mein save karega
export async function submitContactForm(formData) {
  try {
    const db = (await clientPromise).db("spacr");
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      createdAt: new Date(),
    };

    if (!data.name || !data.email || !data.message) {
      return { success: false, error: "Please fill out all fields." };
    }

    await db.collection("contacts").insertOne(data);
    revalidatePath('/admin/contact');
    return { success: true, message: "Your message has been sent successfully!" };
  } catch (error) {
    console.error("Contact Form Submission Error:", error);
    return { success: false, error: "Failed to send message." };
  }
}

// READ: Sab contact messages ko database se fetch karega
export async function getContactSubmissions() {
  try {
    const db = (await clientPromise).db("spacr");
    const submissions = await db.collection("contacts").find({}).sort({ createdAt: -1 }).toArray();
    return { success: true, data: JSON.parse(JSON.stringify(submissions)) };
  } catch (error) {
    console.error("Get Contact Submissions Error:", error);
    return { success: false, error: "Failed to fetch messages." };
  }
}

// DELETE: Ek contact message ko delete karega
export async function deleteContactSubmission(id) {
  try {
    const db = (await clientPromise).db("spacr");
    await db.collection("contacts").deleteOne({ _id: new ObjectId(id) });
    revalidatePath('/admin/contact');
    return { success: true };
  } catch (error) {
    console.error("Delete Contact Error:", error);
    return { success: false, error: "Failed to delete message." };
  }
}