import type { MetadataRoute } from "next";
import { loadBlogs } from "../utils/blogLoader";
import { SITE_URL } from "../utils/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE_URL, priority: 1 },
        ...loadBlogs().map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: post.date || undefined,
        })),
    ];
}
