import {
 useEffect,
 useState
} from "react";


import {

Container,

Typography,

Box,

Button,

CardMedia,

Chip,

Stack,

CircularProgress

} from "@mui/material";


import {

useNavigate,

useParams

} from "react-router-dom";


import {

getPostById

} from "../../services/postService";


import type {Post} from "../../types/post";



const PostDetails = ()=>{


const {id}=useParams();

const navigate=useNavigate();


const [post,setPost]=
useState<Post | null>(null);


const [loading,setLoading]=
useState(true);





const fetchPost=async()=>{


try{


const response=
await getPostById(id!);


setPost(response.data);



}catch(error){

console.log(error);


}

finally{

setLoading(false);

}


};





useEffect(()=>{


fetchPost();


},[]);





if(loading){

return(

<Box
sx={{
display:"flex",
justifyContent:"center",
mt:10
}}
>

<CircularProgress/>

</Box>

)

}





if(!post){

return(

<Container sx={{mt:5}}>


<Typography variant="h5">

Post not found

</Typography>



<Button
onClick={()=>navigate("/community")}
>

Back to Community

</Button>


</Container>

)

}





return(

<Container
maxWidth="md"
sx={{
mt:5,
mb:5
}}
>


<Button

variant="outlined"

onClick={()=>navigate("/community")}

sx={{
mb:3
}}

>

← Back to Community

</Button>






<CardMedia

component="img"

height="450"

image={
post.image ||
"https://via.placeholder.com/500"
}

sx={{
borderRadius:3
}}

/>






<Typography

variant="h4"

fontWeight="bold"

mt={3}

>

{post.caption}

</Typography>





<Stack

direction="row"

spacing={2}

mt={2}

>


<Chip

label={post.category}

color="primary"

/>


</Stack>







<Typography

variant="h6"

mt={3}

>

Posted by:

{" "}

{post.userName}


</Typography>






<Typography

mt={2}

color="text.secondary"

>

❤️ {post.likes} Likes

&nbsp;&nbsp;

💬 {post.comments} Comments


</Typography>






<Button

variant="contained"

sx={{
mt:4
}}

>

Save Post

</Button>



</Container>


)


}



export default PostDetails;