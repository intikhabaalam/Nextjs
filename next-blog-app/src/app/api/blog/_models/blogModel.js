const { default: mongoose } = require("mongoose");

const blogSchema = new mongoose.Schema({
    title:{
     type : String,
     required : true

    },
    description:{
        type: String,
        required : true
    },
    author:{
        type : String,
        required : true
    },
    isPublished:{
        type : Boolean,
         default : false,
        required : true,
       
    },
},{
     timestamps : true
})

const Blog = mongoose.models.Blog || mongoose.model("Blog",blogSchema)
export default Blog