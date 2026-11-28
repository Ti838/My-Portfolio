"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X, FileText, Eye, EyeOff } from "lucide-react";
import { createBlogPost, updateBlogPost, deleteBlogPost } from "@/lib/admin-actions";
import toast from "react-hot-toast";

export default function BlogManager({ initialPosts }: { initialPosts: any[] }) {
  const [posts, setPosts] = useState(initialPosts);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    cover_image: "",
    tags: "",
    published: true,
  });
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const openNew = () => {
    setEditing(null);
    setForm({ title: "", slug: "", excerpt: "", content: "", cover_image: "", tags: "", published: true });
    setShowModal(true);
  };

  const openEdit = (post: any) => {
    setEditing(post);
    setForm({
      title: post.title || "",
      slug: post.slug || "",
      excerpt: post.excerpt || "",
      content: post.content || "",
      cover_image: post.cover_image || "",
      tags: (post.tags || []).join(", "),
      published: post.published ?? false,
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        tags: form.tags.split(",").map((s) => s.trim()).filter(Boolean),
      };
      if (editing) {
        await updateBlogPost(editing.id, payload);
        setPosts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...payload } : p)));
        toast.success("Post updated!");
      } else {
        await createBlogPost(payload);
        setPosts((prev) => [{ id: Date.now().toString(), ...payload, created_at: new Date().toISOString() }, ...prev]);
        toast.success("Post created!");
      }
      setShowModal(false);
    } catch (err: any) {
      toast.error(err.message || "Failed to save post");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBlogPost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Post deleted");
      setConfirmDelete(null);
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="display-md mb-1">Blog Posts</h1>
          <p className="body text-sm">{posts.length} articles</p>
        </div>
        <button onClick={openNew} className="btn-primary text-sm py-2.5 px-5">
          <Plus size={14} /> New Post
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th className="hidden md:table-cell">Status</th>
              <th className="hidden sm:table-cell">Tags</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <FileText size={15} className="text-[var(--accent)] shrink-0" />
                    <div>
                      <p className="font-medium text-sm">{post.title}</p>
                      <p className="text-[11px] font-mono text-[var(--text-tertiary)]">/{post.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="hidden md:table-cell">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase ${post.published ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400"}`}>
                    {post.published ? <Eye size={10} /> : <EyeOff size={10} />}
                    {post.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="hidden sm:table-cell text-xs text-[var(--text-secondary)]">
                  {(post.tags || []).slice(0, 3).join(", ") || "—"}
                </td>
                <td>
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(post)} className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--accent)] hover:bg-[var(--accent-dim)]">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => setConfirmDelete(post.id)} className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--error)] hover:bg-red-500/10">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-8 text-[var(--text-tertiary)] text-sm">No blog posts yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setConfirmDelete(null)}>
          <div className="card p-6 max-w-sm w-full mx-4 space-y-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="heading text-base">Delete Post?</h3>
            <p className="body text-sm">This cannot be undone.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setConfirmDelete(null)} className="btn-ghost text-sm py-2 px-4">Cancel</button>
              <button onClick={() => handleDelete(confirmDelete)} className="btn-primary text-sm py-2 px-4 !bg-[var(--error)]">Delete</button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setShowModal(false)}>
          <div className="card p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="heading text-base">{editing ? "Edit" : "New"} Blog Post</h3>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)]">
                <X size={14} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label text-[10px] mb-1.5 block">Title *</label>
                  <input className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>
                <div>
                  <label className="label text-[10px] mb-1.5 block">Slug (optional)</label>
                  <input className="admin-input" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated-from-title" />
                </div>
              </div>
              <div>
                <label className="label text-[10px] mb-1.5 block">Excerpt</label>
                <input className="admin-input" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
              </div>
              <div>
                <label className="label text-[10px] mb-1.5 block">Content (Markdown)</label>
                <textarea rows={8} className="admin-input font-mono text-xs resize-y" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label text-[10px] mb-1.5 block">Tags (comma-separated)</label>
                  <input className="admin-input" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="AI, Next.js, C++" />
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2.5 cursor-pointer text-sm">
                    <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="w-4 h-4 accent-[var(--accent)]" />
                    <span>Publish immediately</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="flex gap-3 justify-end pt-2">
              <button onClick={() => setShowModal(false)} className="btn-ghost text-sm py-2.5 px-5">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="btn-primary text-sm py-2.5 px-5 disabled:opacity-50">
                {saving ? "Saving..." : editing ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
