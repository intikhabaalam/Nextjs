
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
      <nav className='py-2.5 px-8 bg-black flex items-center justify-between'>
          <Link href={"/"}><h1 className='  text-lg text-white font-semibold '>Next-Blog</h1></Link>
          <Link href={"/blogs"}><p className='text-base text-white font-semibold'>Blogs</p></Link>
        </nav>
    
  )
}

export default Navbar
