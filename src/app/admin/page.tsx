"use client";

import { useEffect, useState } from "react";
import { Trash2, Plus, Upload, Check } from "lucide-react";

interface WorkItem {
  id: number;
  categoryId: string;
  title: string;
  description: string;
  image: string;
  video?: string;
}

interface PortfolioConfig {
  avatarUrl: string;
  skills: string[];
}

export default function AdminPage() {
  const [works, setWorks] = useState<WorkItem[]>([]);
  const [config, setConfig] = useState<PortfolioConfig>({ avatarUrl: "/me.png", skills: [] });
  const [status, setStatus] = useState("");

  // Work form
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("e-commerce");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [video, setVideo] = useState("");

  // Profile photo
  const [avatarInput, setAvatarInput] = useState("");

  // Skills
  const [skillInput, setSkillInput] = useState("");

  async function loadData() {
    const res = await fetch("/api/admin");
    if (res.ok) {
      const data = await res.json();
      setWorks(data.works || []);
      setConfig(data.config || { avatarUrl: "/me.png", skills: [] });
      setAvatarInput(data.config?.avatarUrl || "");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function notify(msg: string) {
    setStatus(msg);
    setTimeout(() => setStatus(""), 3000);
  }

  function handleFileRead(file: File, onDone: (dataUrl: string) => void) {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onDone(reader.result);
    };
    reader.readAsDataURL(file);
  }

  async function handleAddWork(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "addWork",
        title,
        categoryId,
        description,
        image,
        video,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setWorks(data.works);
      setTitle("");
      setDescription("");
      setImage("");
      setVideo("");
      notify("Work added!");
    }
  }

  async function handleDeleteWork(id: number) {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "deleteWork", id }),
    });
    if (res.ok) {
      const data = await res.json();
      setWorks(data.works);
      notify("Work removed.");
    }
  }

  async function handleUpdateAvatar(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "updateAvatar", avatarUrl: avatarInput }),
    });
    if (res.ok) {
      const data = await res.json();
      setConfig(data.config);
      setAvatarInput(data.config.avatarUrl);
      notify("Profile photo updated!");
    }
  }

  async function handleAddSkill(e: React.FormEvent) {
    e.preventDefault();
    if (!skillInput.trim()) return;
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "addSkill", skill: skillInput }),
    });
    if (res.ok) {
      const data = await res.json();
      setConfig(data.config);
      setSkillInput("");
      notify("Skill added!");
    }
  }

  async function handleDeleteSkill(skill: string) {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "deleteSkill", skill }),
    });
    if (res.ok) {
      const data = await res.json();
      setConfig(data.config);
      notify("Skill removed.");
    }
  }

  return (
    <div className="flex flex-col gap-10 pb-20">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Portfolio Admin</h1>
          <p className="text-sm text-muted-foreground">
            Manage your works, profile photo, and skills.
          </p>
        </div>
        {status && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs font-medium">
            <Check className="size-3.5" /> {status}
          </span>
        )}
      </div>

      {/* Profile Photo */}
      <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Profile Photo</h2>
        <form onSubmit={handleUpdateAvatar} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <img
            src={avatarInput || config.avatarUrl}
            alt="Profile preview"
            className="size-20 rounded-full object-cover border border-border bg-muted shrink-0"
          />
          <div className="flex-1 w-full flex flex-col gap-2">
            <input
              type="text"
              value={avatarInput}
              onChange={(e) => setAvatarInput(e.target.value)}
              placeholder="/me.png or image URL"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
            <div className="flex items-center gap-3 flex-wrap">
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium cursor-pointer hover:bg-accent">
                <Upload className="size-3.5" /> Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileRead(file, setAvatarInput);
                  }}
                />
              </label>
              <button
                type="submit"
                className="rounded-lg bg-primary text-primary-foreground px-4 py-1.5 text-xs font-medium hover:bg-primary/90"
              >
                Save Photo
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Skills */}
      <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Skills ({config.skills.length})</h2>
        <form onSubmit={handleAddSkill} className="flex gap-2">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            placeholder="Add a skill (e.g. Figma, Flutter, TailwindCSS)"
            className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90"
          >
            <Plus className="size-4" /> Add
          </button>
        </form>
        <div className="flex flex-wrap gap-2">
          {config.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium"
            >
              {skill}
              <button
                type="button"
                onClick={() => handleDeleteSkill(skill)}
                className="text-muted-foreground hover:text-destructive"
                aria-label={`Remove ${skill}`}
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* Add Work */}
      <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Add New Work</h2>
        <form onSubmit={handleAddWork} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Project Title"
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="e-commerce">e-commerce</option>
            <option value="corporate">corporate</option>
            <option value="hospitality">hospitality</option>
          </select>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Image URL (or upload below)"
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={video}
            onChange={(e) => setVideo(e.target.value)}
            placeholder="Video URL (optional, .mp4 / .webm)"
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description"
            rows={2}
            className="sm:col-span-2 rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
          <div className="sm:col-span-2 flex items-center justify-between gap-3 flex-wrap">
            <label className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium cursor-pointer hover:bg-accent">
              <Upload className="size-3.5" /> Upload Work Image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileRead(file, setImage);
                }}
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-5 py-2 text-sm font-medium hover:bg-primary/90"
            >
              <Plus className="size-4" /> Add Work
            </button>
          </div>
        </form>
      </section>

      {/* Existing Works */}
      <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Works ({works.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {works.map((work) => (
            <div
              key={work.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background p-3"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium truncate">{work.title}</div>
                <div className="text-xs text-muted-foreground">{work.categoryId}</div>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteWork(work.id)}
                className="text-muted-foreground hover:text-destructive p-1.5 rounded-lg hover:bg-accent shrink-0"
                aria-label={`Delete ${work.title}`}
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
