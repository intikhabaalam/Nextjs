import ConnectDB from "@/app/_config/dbConfig";
import { NextResponse } from "next/server";
import Blog from "../_models/blogModel";


export async function GET(request,{params}) {
    await ConnectDB()

    const {id} = await params

    const blog = await Blog.findById(id)

    if(!blog){
         return NextResponse.json({message : "Blog Not Found"},{status: 404})
    
    }else{
       return NextResponse.json(blog,{status: 200})
    }
}

export async function PUT(request,{params}) {
   await ConnectDB()

    const {id} = await params
    const body = await request.json()

    const updateBlog = await Blog.findByIdAndUpdate(id,body,{new:true})
    if(!updateBlog){
          return NextResponse.json({message : "Blog not Updated"},{status: 400})
    }else{
        return NextResponse.json(updateBlog,{status:200}) 
    }
}

export async function DELETE(request,{params}) {

    await ConnectDB()

    const {id} = await params

     await Blog.findByIdAndDelete(id)

    return NextResponse.json({message : " Blogs Deleted"},{status: 200})
    
}