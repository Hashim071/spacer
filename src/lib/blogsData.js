const blogsData = [
  {
    title: "My First Blog Post",
    subheading: "A journey into Next.js",
    description: "This is the content of the first blog post. It's exciting!",
    image: "/uploads/placeholder1.jpg",
    tags: ["nextjs", "react", "development"],
    status: "published",
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "Understanding Server Actions",
    subheading: "The new way to handle data",
    description:
      "Server actions in Next.js 14 are a game-changer. Let's explore why.",
    image: "/uploads/placeholder2.jpg",
    tags: ["server-actions", "nextjs14", "javascript"],
    status: "published",
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "Styling with Tailwind CSS",
    subheading: "Making beautiful UIs, fast",
    description:
      "Tailwind CSS makes styling fun and efficient. Here are some tips and tricks.",
    image: "/uploads/placeholder3.jpg",
    tags: ["css", "tailwind", "design"],
    status: "draft", // Yeh draft hai, public page par nahi ayega
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  // ✅ Nayi entry #4
  {
    title: "Connecting Next.js with MongoDB",
    subheading: "A guide to using Mongoose for seamless data management.",
    description:
      "Learn how to set up your Next.js project to connect with a MongoDB database using Mongoose. We'll cover schemas, models, and server actions.",
    image: "/uploads/placeholder4.jpg",
    tags: ["mongodb", "mongoose", "database", "nextjs"],
    status: "published",
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  // ✅ Nayi entry #5
  {
    title: "Deploying Your App to Vercel",
    subheading: "From local development to a live production site.",
    description:
      "Deploying your Next.js application has never been easier. This post walks you through the steps to get your project live on Vercel.",
    image: "/uploads/placeholder5.jpg",
    tags: ["deployment", "vercel", "production", "hosting"],
    status: "published",
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },

  // ... (purane 5 blogs ke baad yeh add karein)
  {
    title: "Understanding React Hooks: useState vs useEffect",
    subheading: "The building blocks of modern React applications.",
    description:
      "A deep dive into the two most essential hooks in React, useState for managing state and useEffect for handling side effects.",
    image: "/uploads/placeholder6.jpg",
    tags: ["react", "hooks", "useState", "useEffect"],
    status: "published",
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "Creating a Responsive Layout with Flexbox and Grid",
    subheading: "Mastering modern CSS for any screen size.",
    description:
      "Explore the power of CSS Flexbox and Grid to build complex, responsive layouts with clean and maintainable code.",
    image: "/uploads/placeholder7.jpg",
    tags: ["css", "flexbox", "grid", "responsive-design"],
    status: "published",
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Isse export karein taake doosri files mein use ho sake
module.exports = { blogsData };
