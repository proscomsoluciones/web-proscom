import React from "react";
import type { Metadata } from "next";
import { getArticlesPage } from "@/lib/articles";
import { getBlogMetadata } from "@/lib/blog-seo";
import { BlogList } from "@/components/articles/BlogList";

export const metadata: Metadata = getBlogMetadata(1);

export default async function BlogPage() {
  return <BlogList {...await getArticlesPage(1)} />;
}
