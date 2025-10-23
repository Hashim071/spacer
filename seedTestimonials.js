require('dotenv').config();
const { MongoClient } = require('mongodb');
// Data import karein
const { testimonialsData } = require('./src/lib/testimonialsData.js');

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

    // Mongoose model 'Testimonial' by default 'testimonials' collection banayega
    const testimonialsCollection = client.db(dbName).collection("testimonials");

    console.log("ℹ️ Clearing existing testimonials...");
    await testimonialsCollection.deleteMany({});
    console.log("✅ Existing testimonials cleared!");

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