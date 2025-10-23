'use server'

import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import clientPromise from './mongodb';
import bcrypt from 'bcryptjs';

// User model import ki zaroorat nahi kyunke hum direct collection use kar rahay hain
// import User from '../models/User'; 

const secretKey = process.env.JWT_SECRET || "a-very-secret-key-that-is-long-enough";
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload) {
  // ... (yeh function waisa hi rahega)
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(key);
}

export async function decrypt(input) {
  // ... (yeh function waisa hi rahega)
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch (error) {
    return null;
  }
}

export async function login(formData) {
  const email = formData.get('email');
  const password = formData.get('password');

  console.log("Attempting to log in with email:", email); // Debugging ke liye

  try {
    const client = await clientPromise;
    const db = client.db("spacr");
    
    console.log("Database connected. Searching for user...");

    const user = await db.collection("users").findOne({ email });

    if (!user) {
      console.log("User not found in database."); // Debugging
      return { success: false, error: "Invalid email or password" };
    }
    
    console.log("User found. Comparing passwords...");

    const passwordsMatch = await bcrypt.compare(password, user.password);

    if (!passwordsMatch) {
      console.log("Passwords do not match."); // Debugging
      return { success: false, error: "Invalid email or password" };
    }
    
    console.log("✅ Login successful! Creating session...");

    const userPayload = { email: user.email, id: user._id.toString() };
    const expires = new Date(Date.now() + 60 * 60 * 1000);
    const session = await encrypt({ user: userPayload, expires });

    cookies().set('session', session, { expires, httpOnly: true });

  } catch (error) {
    console.error("❌ Login error:", error);
    return { success: false, error: "Something went wrong during login." };
  }

  // Try-catch block ke bahar redirect karein
  redirect('/admin/dashboard');
}

export async function logout() {
  // ... (yeh function waisa hi rahega)
  cookies().set('session', '', { expires: new Date(0) });
  redirect('/login');
}

export async function getSession() {
  // ... (yeh function waisa hi rahega)
  const sessionCookie = cookies().get('session')?.value;
  if (!sessionCookie) return null;
  return await decrypt(sessionCookie);
}