import { useEffect, useState } from "react";
import NavBar from "./NavBar";
import { useAuth } from "./useAuth";
import { deletePost, getPosts } from "./core/post";
import { Link } from "react-router-dom";
import Modal from "./Modal";

export default function MyPosts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);

  useEffect(() => {
    getPosts().then((data) => {
      if (!Array.isArray(data)) setError("Could not load posts");
      else setPosts(data.filter(post => String(post.authorId) === String(user._id || user.id)));
    });
  }, [user]);

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const data = await deletePost(pendingDelete._id);
    if (data?.message === "Post deleted successfully") {
      setPosts(prev => prev.filter(p => p._id !== pendingDelete._id));
    } else {
      setError(data?.message || "Could not delete post");
    }
    setPendingDelete(null);
  };

  return (
    <div className="min-h-screen w-full">
      <NavBar />
      <main id="main" className="mx-auto w-full max-w-5xl px-6 pb-24">
        <header className="flex items-baseline justify-between border-b hairline py-12">
          <h1 className="font-heading text-4xl font-semibold">Your posts</h1>
          <Link to="/posts/new" className="rounded-full border border-[#202721] px-5 py-2 text-sm transition-colors hover:bg-[#202721] hover:text-[#F6F5F0]">New post</Link>
        </header>

        {error && <p aria-live="polite" className="mt-6 text-[#B42318]">{error}</p>}
        {!error && posts.length === 0 && (
          <p className="mt-8 text-[#6B7268]">Nothing published yet. <Link to="/posts/new" className="text-[#33544A] u-link">Write your first post</Link>.</p>
        )}

        <ul className="divide-y divide-[#DDD9CC]">
          {posts.map(post => (
            <li key={post._id} className="flex flex-wrap items-center justify-between gap-4 py-6">
              <div className="min-w-0">
                <Link to={`/posts/${post._id}`} state={{ post }} className="font-heading text-xl font-semibold hover:text-[#33544A]">{post.title}</Link>
                <p className="mt-1 text-sm text-[#6B7268]">{post.category}, {post.readTime} minute read</p>
              </div>
              <div className="flex gap-4 text-sm">
                <Link to={`/posts/${post._id}/edit`} className="text-[#33544A] u-link">Edit</Link>
                <button onClick={() => setPendingDelete(post)} className="cursor-pointer text-[#B42318] u-link">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </main>

      <Modal open={!!pendingDelete} title="Delete this post?" onClose={() => setPendingDelete(null)}
        actions={<>
          <button onClick={() => setPendingDelete(null)} className="cursor-pointer rounded-full border border-[#DDD9CC] px-5 py-2">Keep it</button>
          <button onClick={confirmDelete} className="cursor-pointer rounded-full bg-[#B42318] px-5 py-2 text-white">Delete</button>
        </>}>
        “{pendingDelete?.title}” will be removed permanently. This cannot be undone.
      </Modal>
    </div>
  );
}
