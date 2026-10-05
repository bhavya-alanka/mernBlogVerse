import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import NavBar from "./NavBar"
import { useAuth } from "./useAuth"
import { api } from "./api"

const field = "border-b hairline bg-transparent py-3 outline-none focus:border-[#33544A] transition-colors";

const Profile = () => {
  const navigate = useNavigate();
  const { user, loading, setUser, logout } = useAuth();

  const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) setFormData({ fullName: user.fullName || "", email: user.email || "", password: "" });
  }, [user]);

  if (loading) return (<div className='min-h-screen w-full'><NavBar /><p className='mt-16 text-center text-[#6B7268]'>Checking session...</p></div>);

  if (!user) return (<div className='min-h-screen w-full'><NavBar /><p className='mt-16 text-center'>Please <Link to="/login" className='text-[#33544A] u-link'>sign in</Link> first.</p></div>);

  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
    setError(''); setSuccess('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const body = { fullName: formData.fullName, email: formData.email };
    if (formData.password) body.password = formData.password;
    const { ok, data } = await api(`/api/users/profile`, { method: "PUT", body: JSON.stringify(body) });
    if (!ok) { setError(data?.message || "Update failed"); return; }
    setUser(data.user);
    setSuccess("Profile updated");
    setFormData((p) => ({ ...p, password: "" }));
  };

  return (
    <div className='min-h-screen w-full'>
      <NavBar />
      <main id="main" className='mx-auto w-full max-w-xl px-6 pb-24 pt-12'>
        <h1 className='font-heading text-4xl font-semibold'>{user.fullName}</h1>
        <p className='mt-2 text-[#6B7268]'>{user.email} — {user.role} — {user.posts ? user.posts.length : 0} posts</p>

        <form onSubmit={handleSave} className='mt-12 flex flex-col gap-8'>
          <label className='flex flex-col text-sm text-[#6B7268]'>Full name
            <input name='fullName' autoComplete='name' value={formData.fullName} onChange={handleChange} className={`${field} text-[#202721]`} />
          </label>
          <label className='flex flex-col text-sm text-[#6B7268]'>Email
            <input name='email' autoComplete='email' spellCheck={false} value={formData.email} onChange={handleChange} className={`${field} text-[#202721]`} />
          </label>
          <label className='flex flex-col text-sm text-[#6B7268]'>New password
            <input name='password' autoComplete='new-password' value={formData.password} onChange={handleChange} type='password' placeholder='Leave empty to keep current' className={`${field} text-[#202721]`} />
          </label>
          {error && <p aria-live="polite" className='text-[#B42318]'>{error}</p>}
          {success && <p className='text-[#33544A]'>{success}</p>}
          <div className='flex gap-4'>
            <button className='cursor-pointer rounded-full bg-[#202721] px-8 py-3 text-[#F6F5F0] transition-colors hover:bg-[#33544A]'>Save changes</button>
            <button type='button' onClick={async () => { await logout(); navigate("/login"); }} className='cursor-pointer rounded-full border border-[#DDD9CC] px-8 py-3 transition-colors hover:border-[#202721]'>Log out</button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default Profile
