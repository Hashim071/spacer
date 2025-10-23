require('dotenv').config();
const { MongoClient } = require('mongodb');
const { blogsData } = require('./blogsData.js');// Data import karein

const uri = process.env.MONGODB_URI;
const dbName = 'spacr';

if (!uri) {
  console.error("❌ FAILED: MONGODB_URI not found. Please check your .env file.");
  process.exit(1);
}

async function seedBlogs() {
  const client = new MongoClient(uri);
  console.log("Connecting to the database to seed blogs...");

  try {
    await client.connect();
    console.log("✅ Database connected successfully!");

    const blogsCollection = client.db(dbName).collection("blogs");

    // 1. Purane blogs ko saaf karein
    console.log("ℹ️ Clearing existing blogs...");
    await blogsCollection.deleteMany({});
    console.log("✅ Existing blogs cleared!");

    // 2. Naya data daalein
    console.log("ℹ️ Inserting new blog data...");
    await blogsCollection.insertMany(blogsData);
    console.log(`✅ Successfully seeded ${blogsData.length} blog posts!`);

  } catch (error) {
    console.error("❌ Error during blog seeding:", error);
    process.exit(1);
  } finally {
    await client.close();
    console.log("Connection closed.");
  }
}

seedBlogs();