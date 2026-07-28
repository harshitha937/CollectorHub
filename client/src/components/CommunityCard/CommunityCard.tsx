import { useNavigate } from "react-router-dom";

import {
 Card,
 CardContent,
 CardMedia,
 Typography,
 Button,
 CardActions,
 Chip,
 Stack
} from "@mui/material";

import type { Post } from "../../types/post";


interface Props{
 post:Post;
}


const CommunityCard = ({post}:Props)=>{


const navigate = useNavigate();



return (

<Card

sx={{

height:"100%",

borderRadius:3,

transition:"0.3s",

"&:hover":{

transform:"translateY(-5px)",

boxShadow:6

}

}}

>


<CardMedia

component="img"

height="220"

image={
post.image ||
"https://via.placeholder.com/400"
}

alt={post.caption}

/>




<CardContent>


<Typography
variant="h6"
fontWeight="bold"
>

{post.userName}

</Typography>




<Stack
direction="row"
spacing={1}
mt={1}
mb={2}
>


<Chip

label={post.category}

color="primary"

size="small"

/>


</Stack>




<Typography>

{post.caption}

</Typography>




<Typography
color="text.secondary"
mt={2}
>

❤️ {post.likes} Likes

&nbsp;&nbsp;

💬 {post.comments} Comments


</Typography>



</CardContent>





<CardActions>


<Button

variant="outlined"

fullWidth

onClick={()=>navigate(`/posts/${post._id}`)}

>

View Details

</Button>


</CardActions>



</Card>


);


};


export default CommunityCard;