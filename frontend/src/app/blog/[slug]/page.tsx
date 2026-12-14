import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostContent from "../../../components/BlogPostContent";
import personalData from "../../../data/personalData";
import { getBlogBySlug, loadBlogs, toBlogMeta } from "../../../utils/blogLoader";
import { parseMarkdown } from "../../../utils/markdown";

export function generateStaticParams() {
    return loadBlogs().map((post) => ({ slug: post.slug }));
}

function imagesFor(image: string): string[] {
    return [image || personalData.profilePicture];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogBySlug(slug);
    if (!post) return {};
    const meta = toBlogMeta(post);
    const path = `/blog/${meta.slug}`;
    return {
        title: meta.title,
        description: meta.description,
        alternates: { canonical: path },
        openGraph: {
            type: "article",
            title: meta.title,
            description: meta.description,
            url: path,
            publishedTime: meta.date || undefined,
            images: imagesFor(meta.image),
        },
        twitter: {
            card: "summary_large_image",
            title: meta.title,
            description: meta.description,
            images: imagesFor(meta.image),
        },
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getBlogBySlug(slug);
    if (!post) notFound();
    const html = await parseMarkdown(post.content);
    return <BlogPostContent post={toBlogMeta(post)} html={html} />;
}
