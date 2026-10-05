import React, { useState } from 'react'
import NavBar from './NavBar'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from './useAuth'

const field = "border-b hairline bg-transparent py-3 outline-none focus:border-[#33544A] transition-colors";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

    try {
      const { ok, data } = await login(formData.email, formData.password);
      if (!ok) { setError(data?.message || "Login failed"); return; }
      navigate("/home");
    } catch {
      setError("Cannot connect to the server.");
    }
  };

  return (
    <div className='min-h-screen w-full'>
      <NavBar />
      <main id="main" className='mx-auto flex w-full max-w-md flex-col px-6 pb-24 pt-16'>
        <h1 className='font-heading text-4xl font-semibold'>Sign in</h1>
        <p className='mt-2 text-[#6B7268]'>Welcome back. Your saved stories are waiting.</p>

        <form onSubmit={handleSubmit} className='mt-12 flex flex-col gap-8'>
          <label className='flex flex-col text-sm text-[#6B7268]'>Email
            <input name='email' value={formData.email} onChange={handleChange} type='email' autoComplete='email' spellCheck={false} placeholder='you@example.com…' className={`${field} text-[#202721]`} />
            {errors.email && <span className='mt-1 text-[#B42318]'>{errors.email}</span>}
          </label>
          <label className='flex flex-col text-sm text-[#6B7268]'>Password
            <div className='relative'>
              <input name='password' autoComplete='current-password' value={formData.password} onChange={handleChange} type={showPassword ? 'text' : 'password'} placeholder='••••••••' className={`${field} w-full pr-8 text-[#202721]`} />
              <button type='button' aria-label='Toggle password visibility' onClick={() => setShowPassword(p => !p)} className='absolute right-0 top-3 cursor-pointer text-[#6B7268]'>
                {showPassword ? <Eye className='h-4 w-4' /> : <EyeOff className='h-4 w-4' />}
              </button>
            </div>
            {errors.password && <span className='mt-1 text-[#B42318]'>{errors.password}</span>}
          </label>
          {error && <p aria-live="polite" className='text-[#B42318]'>{error}</p>}
          <button className='cursor-pointer rounded-full bg-[#202721] py-3 text-[#F6F5F0] transition-colors hover:bg-[#33544A]'>Sign in</button>
        </form>

        <p className='mt-8 text-sm text-[#6B7268]'>No account yet? <Link to="/signup" className='text-[#33544A] u-link'>Join BlogVerse</Link></p>
      </main>
    </div>
  )
}

export default Login
