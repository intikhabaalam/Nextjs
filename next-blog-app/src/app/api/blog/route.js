import ConnectDB from "@/app/_config/dbConfig";
import { NextResponse } from "next/server";
import Blog from "./_models/blogModel";


export async function GET(request) {
      
    await ConnectDB()

    const blogs = await Blog.find()
    if(blogs){
     return NextResponse.json(blogs,{status: 200})

    }else{
           return NextResponse.json({message : "Blog Not Found"},{status: 404})
    }    
}
export async function POST(request) {
     await ConnectDB()

     const body = await request.json()
     const{title, description ,author} = body
     if(!title || !description || !author){

        return NextResponse.json({message : "Please Fill All Details"},{status:400})
     }
    
const blog = await Blog.create({title,description,author})

if(!blog){
    return NextResponse.json({message : "Blog Not Created"},{status:400})
}else{
   return NextResponse.json(blog, {status : 201})
}
}