import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './useAuth'

const NavBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-[#202721] focus:text-[#F6F5F0] focus:px-4 focus:py-2">Skip to content</a>
    <header className='w-full border-b hairline'>
      <div className='mx-auto flex h-20 w-full max-w-5xl items-center justify-between px-6'>
        <Link to="/home" className='font-heading text-2xl font-bold tracking-tight'>BlogVerse</Link>
        <nav className='flex items-center gap-6 text-[15px]'>
          <Link to="/home" className='hover:text-[#33544A]'>Stories</Link>
          {user ? (
            <>
              <Link to="/posts/new" className='hover:text-[#33544A]'>Write</Link>
              <Link to="/my-posts" className='hover:text-[#33544A]'>My posts</Link>
              <Link to="/profile" title={user.email}
                className='flex h-9 w-9 items-center justify-center rounded-full border border-[#33544A] font-semibold text-[#33544A]'>
                {user.fullName?.charAt(0).toUpperCase()}
              </Link>
              <button onClick={handleLogout} className='cursor-pointer text-[#6B7268] hover:text-[#202721]'>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className='hover:text-[#33544A]'>Sign in</Link>
              <Link to="/signup" className='rounded-full border border-[#202721] px-5 py-2 text-sm hover:bg-[#202721] hover:text-[#F6F5F0] transition-colors'>Join</Link>
            </>
          )}
        </nav>
      </div>
    </header>
    </>
  )
}

export default NavBar
