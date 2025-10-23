// seedTestimonials.js (COMPLETE CODE)

require('dotenv').config();
const { MongoClient } = require('mongodb');
const { testimonialsData } = require('./testimonialsData.js'); // Data import karein

const uri = process.env.MONGODB_URI;
const dbName = 'spacr';

if (!uri) {
  console.error("❌ FAILED: MONGODB_URI not found. Please check your .env file.");
  process.exit(1);
}

async function seedTestimonials() {
  const client = new MongoClient(uri);
  console.log("Connecting to the database to seed testimonials...");

  try {
    await client.connect();
    console.log("✅ Database connected successfully!");

    const testimonialsCollection = client.db(dbName).collection("testimonials");

    // 1. Purane testimonials ko saaf karein
    console.log("ℹ️ Clearing existing testimonials...");
    await testimonialsCollection.deleteMany({});
    console.log("✅ Existing testimonials cleared!");

    // 2. Naya data daalein
    console.log("ℹ️ Inserting new testimonial data...");
    await testimonialsCollection.insertMany(testimonialsData);
    console.log(`✅ Successfully seeded ${testimonialsData.length} testimonials!`);

  } catch (error) {
    console.error("❌ Error during testimonial seeding:", error);
    process.exit(1);
  } finally {
    await client.close();
    console.log("Connection closed.");
  }
}

seedTestimonials();