"use client";

import { useState, useRef } from "react";
import { Plus, Pencil, Trash2, X, Award, Upload } from "lucide-react";
import { createAchievement, updateAchievement, deleteAchievement } from "@/lib/admin-actions";
import { uploadImage } from "@/lib/upload";
import toast from "react-hot-toast";

export default function AchievementsManager({ initialAchievements }: { initialAchievements: any[] }) {
  const [items, setItems] = useState(initialAchievements);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    imageUrl: "",
    category: "academic",
    date: "",
    issuer: "",
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const openNew = () => {
    setEditing(null);
    setForm({ title: "", description: "", imageUrl: "", category: "academic", date: "", issuer: "" });
    setShowModal(true);
  };

  const openEdit = (item: any) => {
    setEditing(item);
    setForm({
      title: item.title || "",
      description: item.description || "",
      imageUrl: item.image_url || item.imageUrl || "",
      category: item.category || "academic",
      date: item.date || "",
      issuer: item.issuer || "",
    });
    setShowModal(true);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file, "achievements");
      if (url) {
        setForm((prev) => ({ ...prev, imageUrl: url }));
        toast.success("Certificate image uploaded!");
      }
    } catch (err: any) {
      toast.error(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }
    setSaving(true);
    try {
      if (editing) {
        await updateAchievement(editing.id, form);
        setItems((prev) => prev.map((i) => (i.id === editing.id ? { ...i, ...form, image_url: form.imageUrl } : i)));
        toast.success("Achievement updated!");
      } else {
        await createAchievement(form);
        setItems((prev) => [...prev, { id: Date.now().toString(), ...form, image_url: form.imageUrl }]);
        toast.success("Achievement created!");
      }
      setShowModal(false);
    } catch (err: any) {
      toast.error(err.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteAchievement(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.success("Deleted");
      setConfirmDelete(null);
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="display-md mb-1">Achievements &amp; Certificates</h1>
          <p className="body text-sm">{items.length} verified entries</p>
        </div>
        <button onClick={openNew} className="btn-primary text-sm py-2.5 px-5">
          <Plus size={14} /> Add Achievement
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th className="hidden md:table-cell">Issuer</th>
              <th className="hidden sm:table-cell">Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <Award size={15} className="text-[var(--accent)] shrink-0" />
                    <span className="font-medium text-sm">{item.title}</span>
                  </div>
                </td>
                <td className="hidden md:table-cell text-sm text-[var(--text-secondary)]">{item.issuer || "—"}</td>
                <td className="hidden sm:table-cell text-xs font-mono text-[var(--text-tertiary)]">{item.date || "—"}</td>
                <td>
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(item)} className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--accent)] hover:bg-[var(--accent-dim)]">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => setConfirmDelete(item.id)} className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--error)] hover:bg-red-500/10">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-8 text-[var(--text-tertiary)] text-sm">No achievements yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setConfirmDelete(null)}>
          <div className="card p-6 max-w-sm w-full mx-4 space-y-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="heading text-base">Delete Achievement?</h3>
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
          <div className="card p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="heading text-base">{editing ? "Edit" : "New"} Achievement</h3>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)]">
                <X size={14} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label text-[10px] mb-1.5 block">Title *</label>
                <input className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label text-[10px] mb-1.5 block">Issuer</label>
                  <input className="admin-input" value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} />
                </div>
                <div>
                  <label className="label text-[10px] mb-1.5 block">Date</label>
                  <input className="admin-input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} placeholder="2025-03-06" />
                </div>
              </div>
              <div>
                <label className="label text-[10px] mb-1.5 block">Category</label>
                <select className="admin-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option value="academic">Academic</option>
                  <option value="competitive-programming">Competitive Programming</option>
                  <option value="singing">Singing</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="label text-[10px] mb-1.5 block">Description</label>
                <textarea rows={3} className="admin-input resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div>
                <label className="label text-[10px] mb-1.5 block">Certificate Image</label>
                <div className="flex gap-2">
                  <input className="admin-input flex-1" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="/images/cert-icpc.png" />
                  <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="btn-ghost text-xs px-3 py-2">
                    <Upload size={13} /> {uploading ? "..." : "Upload"}
                  </button>
                </div>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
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
