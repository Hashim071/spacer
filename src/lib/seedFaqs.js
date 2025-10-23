require('dotenv').config();
const { MongoClient } = require('mongodb');
// Data import karein
const { faqsData } = require('./faqsData.js');

const uri = process.env.MONGODB_URI;
const dbName = 'spacr';

if (!uri) {
  console.error("❌ FAILED: MONGODB_URI not found. Please check your .env file.");
  process.exit(1);
}

async function seedFaqs() {
  const client = new MongoClient(uri);
  console.log("Connecting to the database to seed FAQs...");

  try {
    await client.connect();
    console.log("✅ Database connected successfully!");

    const faqsCollection = client.db(dbName).collection("faqs");

    console.log("ℹ️ Clearing existing FAQs...");
    await faqsCollection.deleteMany({});
    console.log("✅ Existing FAQs cleared!");

    console.log("ℹ️ Inserting new FAQ data...");
    await faqsCollection.insertMany(faqsData);
    console.log(`✅ Successfully seeded ${faqsData.length} FAQs!`);

  } catch (error) {
    console.error("❌ Error during FAQ seeding:", error);
    process.exit(1);
  } finally {
    await client.close();
    console.log("Connection closed.");
  }
}

seedFaqs();