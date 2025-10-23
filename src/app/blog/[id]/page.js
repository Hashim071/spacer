// src/app/blog/[id]/page.js (FULLY UPDATED AND CORRECTED)

import Image from "next/image";
import { getBlogById } from "@/lib/actions/blogActions";
import { notFound } from "next/navigation";
import Navbar from "@/app/components/Navbar";

export default async function BlogDetailPage({ params }) {
  const { id } = params; // URL se blog ki ID hasil karein
  const result = await getBlogById(id);

  if (!result.success) {
    notFound();
  }

  const blog = result.data;

  return (
    <>
      {" "}
      {/* ✅ Wrapper shuru karein */}
      <Navbar />
      <div className="bg-white mt-20">
        <div className="container mx-auto px-4 py-16">
          <article className="max-w-5xl mx-auto">
            {/* 1. Title */}
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">
              {blog.title}
            </h1>

            {/* 2. Image */}
            <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg mb-8">
              <Image
                src={
                  blog.image ||
                  "https://placehold.co/1280x720/E2E8F0/A0AEC0?text=Blog+Image"
                }
                alt={blog.title}
                fill
                style={{ objectFit: "cover" }}
                priority
              />
            </div>

            {/* 3. Subheading */}
            {blog.subheading && (
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-6">
                {blog.subheading}
              </h2>
            )}

            {/* 4. Description */}
            <div
              className="prose prose-lg max-w-none text-gray-800"
              dangerouslySetInnerHTML={{
                __html: blog.description.replace(/\n/g, "<br />"),
              }}
            >
              {/* Using dangerouslySetInnerHTML to render line breaks if any */}
            </div>
          </article>
        </div>
      </div>
    </> // ✅ Wrapper band karein
  );
}
