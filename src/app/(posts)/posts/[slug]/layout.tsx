import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { RootDocument } from "@/components/root-document";
import { PostsHeader } from "@/components/posts-header";
import { PersonJsonLd } from "@/components/person-json-ld";
import { getPostBySlug } from "@/lib/posts";

export const metadata: Metadata = {
  metadataBase: new URL("https://cv.paytonpei.top"),
};

/** Post pages are their own root so the document language can follow the post's frontmatter. */
export default async function PostLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <RootDocument lang={post.lang || "en"}>
      <div className="min-h-screen bg-background font-sans antialiased text-foreground">
        <PersonJsonLd />
        <PostsHeader />
        {children}
      </div>
    </RootDocument>
  );
}
