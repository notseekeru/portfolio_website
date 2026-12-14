import fs from "node:fs";
import path from "node:path";
import { parseFrontmatter } from "./frontmatter";

export interface BlogPost {
    slug: string;
    title: string;
    date: string;
    description: string;
    image: string;
    content: string;
    favorite?: boolean;
    github?: string;
}

export type BlogMeta = Omit<BlogPost, "content">;

const BLOG_DIR = path.join(process.cwd(), "src/content/blogs");

let cache: BlogPost[] | null = null;

function loadBlogs(): BlogPost[] {
    if (cache) return cache;

    const entries = fs
        .readdirSync(BLOG_DIR)
        .filter((name) => name.endsWith(".md"))
        .map((name) => {
            const slug = name.replace(/\.md$/, "");
            const raw = fs.readFileSync(path.join(BLOG_DIR, name), "utf8");
            const { meta, content } = parseFrontmatter(raw);
            return {
                slug,
                title: meta.title || slug,
                date: meta.date || "",
                description: meta.description || "",
                image: meta.image || "",
                favorite: meta.favorite === "true",
                github: meta.github || "",
                content,
            };
        });

    entries.sort((a, b) => {
        if (!a.date || !b.date) return 0;
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    cache = entries;
    return entries;
}

function getBlogBySlug(slug: string): BlogPost | null {
    return loadBlogs().find((b) => b.slug === slug) ?? null;
}

function toBlogMeta(post: BlogPost): BlogMeta {
    return {
        slug: post.slug,
        title: post.title,
        date: post.date,
        description: post.description,
        image: post.image,
        favorite: post.favorite,
        github: post.github,
    };
}

export { loadBlogs, getBlogBySlug, toBlogMeta };
