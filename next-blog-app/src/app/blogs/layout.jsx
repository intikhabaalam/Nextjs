
import Link from 'next/link'
import React from 'react'

const layout = async({children}) => {

 const response = await fetch(`http://localhost:3000/api/blog`)
 const blogs = await response.json()
    

  return (
    <div className='flex min-h-screen '>
     <div className='w-1/4 bg-gray-200  '>
          <ul className='flex flex-col space-y-10 p-8'>
            {
            blogs.map(blog =>{
              return(
                <li>
               <Link href={"/blogs/1"}>⚫ {blog.title}</Link>
             </li>
              )

            })
          }
           </ul>
     </div>
     <div ></div>
     {children}
    </div>
  )
}

export default layout
