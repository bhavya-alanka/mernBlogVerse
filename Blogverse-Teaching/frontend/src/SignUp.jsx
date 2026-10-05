import React from 'react'
import NavBar from "./NavBar"
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from './useAuth'

const field = "border-b hairline bg-transparent py-3 outline-none focus:border-[#33544A] transition-colors";

const SignUp = () => {
    const navigate = useNavigate();
    const { signup } = useAuth();
    const [formData, setFormData] = useState({ fullName: "", email: "", password: "", confirmPassword: "" })
    const [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const handleSubmit = async (event) => {
        event.preventDefault();
        const newErrors = {}
        if (!formData.fullName) newErrors.fullName = "Name is required"
        if (!formData.email) newErrors.email = "Email is required"
        if (!formData.password) newErrors.password = "Password is required"
        if (!formData.confirmPassword) newErrors.confirmPassword = "Please repeat your password"
        else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match"
        if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

        try {
            const { ok, data } = await signup(formData.fullName, formData.email, formData.password)
            if (!ok) { setError(data?.message || "Signup failed"); return; }
            setSuccess("Account created. Welcome!")
            setTimeout(() => navigate("/home"), 700);
        } catch {
            setError("Cannot connect to the server.");
        }
    }

    const handleChange = (event) => {
        setError(""); setSuccess("")
        setFormData((f) => ({ ...f, [event.target.name]: event.target.value }))
        setErrors((e) => ({ ...e, [event.target.name]: "" }))
    }

    const eye = (show, toggle, label) => (
        <button type='button' aria-label={label} onClick={toggle} className='absolute right-0 top-3 cursor-pointer text-[#6B7268]'>
            {show ? <Eye className='h-4 w-4' /> : <EyeOff className='h-4 w-4' />}
        </button>
    )

    return (
        <div className='min-h-screen w-full'>
            <NavBar />
            <main id="main" className='mx-auto flex w-full max-w-md flex-col px-6 pb-24 pt-16'>
                <h1 className='font-heading text-4xl font-semibold'>Join BlogVerse</h1>
                <p className='mt-2 text-[#6B7268]'>Create an account to publish and save stories.</p>

                <form onSubmit={handleSubmit} className='mt-12 flex flex-col gap-8'>
                    <label className='flex flex-col text-sm text-[#6B7268]'>Full name
                        <input value={formData.fullName} onChange={handleChange} type="text" name="fullName" autoComplete="name" placeholder='Your name' className={`${field} text-[#202721]`} />
                        {errors.fullName && <span className='mt-1 text-[#B42318]'>{errors.fullName}</span>}
                    </label>
                    <label className='flex flex-col text-sm text-[#6B7268]'>Email
                        <input value={formData.email} onChange={handleChange} name="email" type="email" autoComplete="email" spellCheck={false} placeholder='you@example.com' className={`${field} text-[#202721]`} />
                        {errors.email && <span className='mt-1 text-[#B42318]'>{errors.email}</span>}
                    </label>
                    <label className='flex flex-col text-sm text-[#6B7268]'>Password
                        <div className='relative'>
                            <input value={formData.password} onChange={handleChange} name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder='••••••••' className={`${field} w-full pr-8 text-[#202721]`} />
                            {eye(showPassword, () => setShowPassword(p => !p), 'Toggle password visibility')}
                        </div>
                        {errors.password && <span className='mt-1 text-[#B42318]'>{errors.password}</span>}
                    </label>
                    <label className='flex flex-col text-sm text-[#6B7268]'>Confirm password
                        <div className='relative'>
                            <input value={formData.confirmPassword} onChange={handleChange} name="confirmPassword" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" placeholder='••••••••' className={`${field} w-full pr-8 text-[#202721]`} />
                            {eye(showConfirmPassword, () => setShowConfirmPassword(p => !p), 'Toggle confirm password visibility')}
                        </div>
                        {errors.confirmPassword && <span className='mt-1 text-[#B42318]'>{errors.confirmPassword}</span>}
                    </label>
                    {error && <p aria-live="polite" className='text-[#B42318]'>{error}</p>}
                    {success && <p className='text-[#33544A]'>{success}</p>}
                    <button type="submit" className='cursor-pointer rounded-full bg-[#202721] py-3 text-[#F6F5F0] transition-colors hover:bg-[#33544A]'>Create account</button>
                </form>

                <p className='mt-8 text-sm text-[#6B7268]'>Already a member? <Link to="/login" className='text-[#33544A] u-link'>Sign in</Link></p>
            </main>
        </div>
    )
}

export default SignUp
