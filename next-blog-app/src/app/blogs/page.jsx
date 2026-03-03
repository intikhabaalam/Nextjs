import Link from 'next/link'
import React from 'react'

const blogpage = async () => {
   const response = await fetch(`http://localhost:3000/api/blog`)
 const blogs = await response.json()
  return (
    <div className='p-8'>
      <h1 className='text-2xl font-blod'>All blogs</h1>
          <div>
          <ul className='flex flex-col space-y-10 p-8'>
            {
            blogs.map(blog =>{
              return(
                <li>
               <Link href={"/blogs/1"}>{blog.title}</Link>
             </li>
              )

            })
          }
           </ul>
     </div>
    </div> 
  )
}

export default blogpage
