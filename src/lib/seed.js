// src/lib/seed.js

// Step 1: Environment variables ko load karein
require('dotenv').config();
const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || 'spacr';
const adminEmail = process.env.ADMIN_EMAIL || 'admin@spacr.com';
const adminPassword = process.env.ADMIN_PASSWORD || 'password';

if (!uri) {
  console.error("❌ FAILED: MONGODB_URI not found in .env file. Please add it.");
  process.exit(1);
}

async function seedAdmin() {
  const client = new MongoClient(uri);
  console.log("Connecting to the database to seed/update admin...");

  try {
    await client.connect();
    console.log("✅ Database connected successfully!");

    const usersCollection = client.db(dbName).collection("users");

    // Naye admin user ke liye password ko hash karein
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // ----- YEH HAI NAYA LOGIC (UPSERT) -----

    // 1. Filter: Kisko dhoondna hai
    const filter = { email: adminEmail };

    // 2. Update Document: Kya cheezein update karni hain
    const updateDoc = {
      $set: {
        // $set ka matlab hai ke yeh cheezein har baar update karo
        password: hashedPassword,
        role: 'admin',
        updatedAt: new Date(),
      },
      $setOnInsert: {
        // $setOnInsert ka matlab hai ke yeh cheezein sirf tab add karo
        // jab user NAYA ban raha ho (insert ho raha ho)
        email: adminEmail,
        createdAt: new Date(),
      }
    };

    // 3. Options: Hum "upsert: true" set kar rahe hain
    // Iska matlab hai: "Agar user na miley, toh usay naya bana do"
    const options = { upsert: true };

    console.log("Seeding/Updating admin user...");
    
    // Humne findOne aur insertOne ko is ek command se replace kar diya hai
    const result = await usersCollection.updateOne(filter, updateDoc, options);

    // Result check karein
    if (result.matchedCount > 0) {
      console.log(`✅ Admin user found and updated successfully!`);
    } else if (result.upsertedId) {
      console.log(`✅ New admin user seeded successfully!`);
    }

    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword} (Yeh password set ho gaya hai)`);
    
    // ----- NAYA LOGIC YAHAN KHATAM HUA -----

  } catch (error) {
    console.error("❌ Error during seeding/updating:", error);
    process.exit(1);
  } finally {
    await client.close();
    console.log("Connection closed.");
  }
}

// Seeder ko run karein
seedAdmin();