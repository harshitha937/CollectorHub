const Post = require("../models/Post");

const getPosts = async (req, res) => {
  try {
    const { search = "", category = "" } = req.query;

    let query = {};

    if (search) {
      query.caption = {
        $regex: search,
        $options: "i",
      };
    }

    if (category) {
      query.category = category;
    }

    const posts = await Post.find(query).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get single post

const getPostById = async(req,res)=>{

    try{


        const post =
        await Post.findById(req.params.id);



        if(!post){

            return res.status(404).json({

                success:false,

                message:"Post not found"

            });

        }



        res.status(200).json({

            success:true,

            data:post

        });



    }
    catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};
module.exports = {
  getPosts,
  getPostById
};