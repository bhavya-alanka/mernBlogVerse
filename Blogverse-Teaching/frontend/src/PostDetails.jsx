import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import NavBar from "./NavBar";
import { deletePost, getPostById } from "./core/post";
import { useAuth } from "./useAuth";
import Modal from "./Modal";

export default function PostDetails() {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(state?.post ?? null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    if (!post && id) {
      getPostById(id).then((data) => setPost(data?._id ? data : null));
    }
  }, [id, post]);

  const isOwner = user && post && String(post.authorId) === String(user._id || user.id);

  const confirmDelete = async () => {
    const data = await deletePost(post._id);
    if (data?.message === "Post deleted successfully") navigate("/my-posts");
    else { setDeleteError(data?.message || "Could not delete post"); setConfirmOpen(false); }
  };

  return (
    <div className="min-h-screen w-full">
      <NavBar />
      <main id="main" className="mx-auto w-full max-w-2xl px-6 pb-24 pt-12">
        {!post ? (
          <p className="text-[#6B7268]">Post not found. <Link to="/home" className="text-[#33544A] u-link">Back to stories</Link>.</p>
        ) : (
          <article className="rise">
            <p className="text-sm italic text-[#6B7268]">{post.category}, {post.readTime} minutes</p>
            <h1 className="font-heading mt-3 scroll-mt-24 text-balance text-4xl font-semibold leading-tight sm:text-5xl">{post.title}</h1>
            <p className="mt-5 border-b hairline pb-8 text-[#6B7268]">By {post.author}</p>
            {post.image && <img src={post.image} alt={post.title} width="800" height="500" loading="lazy" className="mt-8 w-full rounded-lg object-cover" />}
            <div className="mt-10 whitespace-pre-wrap text-[17px] leading-[1.9] text-[#2A332D] first-letter:font-heading first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9]">
              {post.content}
            </div>
            <div className="mt-12 flex items-center gap-5 border-t hairline pt-6 text-sm">
              <Link to="/home" className="text-[#33544A] u-link">All stories</Link>
              {isOwner && (
                <>
                  <Link to={`/posts/${post._id}/edit`} className="text-[#33544A] u-link">Edit</Link>
                  <button onClick={() => setConfirmOpen(true)} className="cursor-pointer text-[#B42318] u-link">Delete</button>
                </>
              )}
            </div>
          </article>
        )}
      </main>

      <Modal open={confirmOpen} title="Delete this post?" onClose={() => setConfirmOpen(false)}
        actions={<>
          <button onClick={() => setConfirmOpen(false)} className="cursor-pointer rounded-full border border-[#DDD9CC] px-5 py-2">Keep it</button>
          <button onClick={confirmDelete} className="cursor-pointer rounded-full bg-[#B42318] px-5 py-2 text-white">Delete</button>
        </>}>
        This post will be removed permanently.
      </Modal>

      <Modal open={!!deleteError} title="Could not delete" onClose={() => setDeleteError("")}
        actions={<button onClick={() => setDeleteError("")} className="cursor-pointer rounded-full bg-[#202721] px-5 py-2 text-[#F6F5F0]">Close</button>}>
        {deleteError}
      </Modal>
    </div>
  );
}
