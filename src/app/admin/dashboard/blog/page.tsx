import { getBlogPostsAdmin } from "@/lib/admin-actions";
import BlogManager from "./BlogManager";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  const posts = await getBlogPostsAdmin().catch(() => []);
  return <BlogManager initialPosts={posts} />;
}
