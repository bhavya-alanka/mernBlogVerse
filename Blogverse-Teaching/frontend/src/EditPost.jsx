import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import NavBar from "./NavBar";
import { getPostById, updatePost } from "./core/post";

const field = "border-b hairline bg-transparent py-3 outline-none focus:border-[#33544A] transition-colors";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getPostById(id).then((data) => {
      if (!data?._id) return setError("Post not found.");
      setForm({ title: data.title, category: data.category, content: data.content, readTime: data.readTime, image: data.image || "" });
    });
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = await updatePost(id, form);
    if (!data?.post) return setError(data?.message || "Could not update post");
    navigate("/my-posts");
  };

  return (
    <div className="min-h-screen w-full">
      <NavBar />
      <main id="main" className="mx-auto w-full max-w-2xl px-6 pb-24 pt-12">
        <h1 className="font-heading text-4xl font-semibold">Edit post</h1>

        {!form && !error && <p className="mt-10 text-[#6B7268]">Loading…</p>}
        {error && <p aria-live="polite" className="mt-10 text-[#B42318]">{error}</p>}

        {form && (
          <form onSubmit={handleSubmit} className="mt-12 flex flex-col gap-8">
            <label className="flex flex-col text-sm text-[#6B7268]">Title
              <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className={`${field} text-lg text-[#202721]`} />
            </label>
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="flex flex-col text-sm text-[#6B7268]">Category
                <input required value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className={`${field} text-[#202721]`} />
              </label>
              <label className="flex flex-col text-sm text-[#6B7268]">Minutes to read
                <input required min="1" type="number" inputMode="numeric" value={form.readTime} onChange={e => setForm({ ...form, readTime: e.target.value })} className={`${field} text-[#202721]`} />
              </label>
            </div>
            <label className="flex flex-col text-sm text-[#6B7268]">Image URL
              <input type="url" autoComplete="off" inputMode="url" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className={`${field} text-[#202721]`} />
            </label>
            {form.image && <img src={form.image} alt="Preview of your post cover" width="600" height="256" className="max-h-64 w-full rounded-lg object-cover" />}
            <label className="flex flex-col text-sm text-[#6B7268]">Your story
              <textarea required rows="12" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} className={`${field} resize-y text-[15px] leading-relaxed text-[#202721]`} />
            </label>
            <div className="flex gap-4">
              <button className="cursor-pointer rounded-full bg-[#202721] px-8 py-3 text-[#F6F5F0] transition-colors hover:bg-[#33544A]">Save changes</button>
              <Link to="/my-posts" className="rounded-full border border-[#DDD9CC] px-8 py-3 transition-colors hover:border-[#202721]">Cancel</Link>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
