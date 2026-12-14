import type { Metadata } from "next";
import Home from "../components/Home";
import { loadBlogs, toBlogMeta } from "../utils/blogLoader";
import { buildPortfolioMarkdown } from "../utils/portfolioMarkdown";

export const metadata: Metadata = {
    alternates: { canonical: "/" },
};

export default function Page() {
    const posts = loadBlogs().map(toBlogMeta);
    return <Home posts={posts} doc={buildPortfolioMarkdown()} />;
}
