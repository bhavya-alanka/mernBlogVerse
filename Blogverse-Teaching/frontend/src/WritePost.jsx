import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import { createPost } from "./core/post";

const field = "border-b hairline bg-transparent py-3 outline-none focus:border-[#33544A] transition-colors";

export default function WritePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", category: "", content: "", readTime: "", image: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = await createPost(form);
    if (!data?.post) return setError(data?.message || "Could not create post");
    navigate("/my-posts");
  };

  return (
    <div className="min-h-screen w-full">
      <NavBar />
      <main id="main" className="mx-auto w-full max-w-2xl px-6 pb-24 pt-12">
        <h1 className="font-heading text-4xl font-semibold">Write a post</h1>
        <p className="mt-2 text-[#6B7268]">It publishes the moment you press the button.</p>

        <form onSubmit={handleSubmit} className="mt-12 flex flex-col gap-8">
          <label className="flex flex-col text-sm text-[#6B7268]">Title
            <input required placeholder="A good title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className={`${field} text-lg text-[#202721]`} />
          </label>
          <div className="grid gap-8 sm:grid-cols-2">
            <label className="flex flex-col text-sm text-[#6B7268]">Category
              <input required placeholder="Technology" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className={`${field} text-[#202721]`} />
            </label>
            <label className="flex flex-col text-sm text-[#6B7268]">Minutes to read
              <input required min="1" type="number" inputMode="numeric" placeholder="5" value={form.readTime} onChange={e => setForm({ ...form, readTime: e.target.value })} className={`${field} text-[#202721]`} />
            </label>
          </div>
          <label className="flex flex-col text-sm text-[#6B7268]">Image URL
            <input type="url" autoComplete="off" inputMode="url" placeholder="https://example.com/image.webp" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className={`${field} text-[#202721]`} />
          </label>
          {form.image && <img src={form.image} alt="Preview of your post cover" width="600" height="256" className="max-h-64 w-full rounded-lg object-cover" />}
          <label className="flex flex-col text-sm text-[#6B7268]">Your story
            <textarea required rows="12" placeholder="Begin…" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} className={`${field} resize-y text-[15px] leading-relaxed text-[#202721]`} />
          </label>
          {error && <p aria-live="polite" className="text-[#B42318]">{error}</p>}
          <div>
            <button className="cursor-pointer rounded-full bg-[#202721] px-8 py-3 text-[#F6F5F0] transition-colors hover:bg-[#33544A]">Publish</button>
          </div>
        </form>
      </main>
    </div>
  );
}
