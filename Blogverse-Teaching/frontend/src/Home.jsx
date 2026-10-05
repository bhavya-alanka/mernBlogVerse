import { useEffect, useState } from "react";
import NavBar from "./NavBar";
import { useAuth } from "./useAuth";
import { Link } from "react-router-dom";
import { getPosts } from "./core/post";
import { api } from "./api";
import Modal from "./Modal";

const today = new Intl.DateTimeFormat(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(new Date());

function Home() {
    const { user } = useAuth();
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");
    const [savedUrls, setSavedUrls] = useState([]);
    const [promptSignIn, setPromptSignIn] = useState(false);

    useEffect(() => {
        getPosts().then((data) => {
            if (!Array.isArray(data)) setError("Could not load posts");
            else setPosts(data);
        });
    }, []);

    useEffect(() => {
        if (user?.savedPosts) setSavedUrls(user.savedPosts);
    }, [user]);

    const toggleSave = async (postId) => {
        if (!user) return setPromptSignIn(true);
        const postUrl = `/posts/${postId}`;
        const isSaved = savedUrls.includes(postUrl);
        const { ok, data } = await api(`/api/users/saved-posts/${postId}`, { method: isSaved ? "DELETE" : "POST" });
        if (ok && Array.isArray(data?.savedPosts)) setSavedUrls(data.savedPosts);
    };

    const isSaved = (id) => savedUrls.includes(`/posts/${id}`);
    const [lead, ...rest] = posts;

    return (
        <div className="min-h-screen w-full">
            <NavBar />
            <main id="main" className="mx-auto w-full max-w-4xl px-6 pb-24">

                <header className="border-b hairline py-12 text-center">
                    <p className="text-sm italic text-[#6B7268]">{today}</p>
                    <h1 className="font-heading mt-3 text-balance text-5xl font-semibold leading-[1.04] sm:text-6xl">
                        Essays, notes &amp;<br /> quiet arguments.
                    </h1>
                    <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[#4A524C]">
                        Published by the BlogVerse community. {user ? `Welcome back, ${user.fullName.split(" ")[0]} — pick up where you left off.` : "Sign in to write and save your favourites."}
                    </p>
                </header>

                {error && <p aria-live="polite" className="mt-8 text-[#B42318]">{error}</p>}

                {lead && (
                    <article className="border-b hairline py-12">
                        <Link to={`/posts/${lead._id}`} state={{ post: lead }} className="block">
                            {lead.image && (
                                <img src={lead.image} alt={lead.title} width="960" height="540" fetchpriority="high"
                                    className="aspect-[16/9] w-full rounded-lg object-cover transition-transform duration-700 hover:scale-[1.02]" />
                            )}
                            <h2 className="font-heading mt-8 text-balance text-4xl font-semibold leading-tight sm:text-5xl">
                                <span className="u-link decoration-[#CFCCC0] decoration-2 underline-offset-8 hover:decoration-[#33544A]">{lead.title}</span>
                            </h2>
                        </Link>
                        <p className="mt-4 text-[#4A524C]">By <span className="font-semibold text-[#202721]">{lead.author}</span> in <span className="italic">{lead.category}</span>, {lead.readTime} minutes to read.</p>
                        <p className="mt-4 line-clamp-3 text-lg leading-relaxed text-[#4A524C]">{lead.content}</p>
                        <button onClick={() => toggleSave(lead._id)} className="mt-5 cursor-pointer text-sm text-[#33544A] u-link">
                            {isSaved(lead._id) ? "Saved to your shelf" : "Save this story"}
                        </button>
                    </article>
                )}

                <section className="py-12">
                    <h2 className="font-heading text-2xl font-semibold">More from the community</h2>
                    {rest.length === 0 && !error && <p className="mt-4 text-[#6B7268]">No stories yet. Be the first to publish.</p>}
                    <ul className="divide-y divide-[#DDD9CC]">
                        {rest.map((post) => (
                            <li key={post._id} className="group flex items-center gap-6 py-6">
                                {post.image && (
                                    <Link to={`/posts/${post._id}`} state={{ post }} className="hidden shrink-0 sm:block">
                                        <img src={post.image} alt="" width="120" height="90" loading="lazy" className="h-[90px] w-[120px] rounded-md object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                                    </Link>
                                )}
                                <div className="min-w-0 flex-1">
                                    <Link to={`/posts/${post._id}`} state={{ post }} className="font-heading text-xl font-semibold leading-snug text-[#202721] transition-colors group-hover:text-[#33544A] sm:text-2xl">
                                        {post.title}
                                    </Link>
                                    <p className="mt-1.5 text-sm text-[#6B7268]">By {post.author}, in <span className="italic">{post.category}</span> — {post.readTime} min read</p>
                                </div>
                                <button onClick={() => toggleSave(post._id)} className="shrink-0 cursor-pointer text-sm text-[#33544A] u-link">
                                    {isSaved(post._id) ? "Saved" : "Save"}
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>

                <footer className="border-t hairline pt-10 text-center text-sm text-[#6B7268]">
                    <p className="font-heading text-lg font-semibold text-[#202721]">BlogVerse</p>
                    <p className="mt-2">A home for careful writing. Redesigned with the frontend-design skill and Vercel's web-interface-guidelines.</p>
                </footer>
            </main>

            <Modal open={promptSignIn} title="Sign in to save" onClose={() => setPromptSignIn(false)}
                actions={<>
                    <button onClick={() => setPromptSignIn(false)} className="cursor-pointer rounded-full border border-[#DDD9CC] px-5 py-2">Not now</button>
                    <Link to="/login" className="rounded-full bg-[#202721] px-5 py-2 text-[#F6F5F0]">Sign in</Link>
                </>}>
                You need an account before you can save stories for later.
            </Modal>
        </div>
    )
}

export default Home;
