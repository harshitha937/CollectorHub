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
 CircularProgress,
  Snackbar,
 Alert
} from "@mui/material";


import {
 useNavigate,
 useParams
} from "react-router-dom";

import CollectionActions from "../../components/CollectionActions/CollectionActions";
import {
 getProductById
} from "../../services/productService";


import type {
 Product
} from "../../types/product";

import {addToCollection} from "../../services/collectionServices";  

const ProductDetails = () => {

  

const { id } = useParams();

const navigate = useNavigate();


const [product,setProduct] =
useState<Product | null>(null);


const [loading,setLoading] =
useState(true);



const fetchProduct = async()=>{

 try{

 const response =
 await getProductById(id!);


 setProduct(response.data);


 }
 catch(error){

 console.log(error);

 }
 finally{

 setLoading(false);

 }

};



useEffect(()=>{

 fetchProduct();

},[]);




if(loading){

 return (
    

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





if(!product){

return(

<Container sx={{mt:5}}>

<Typography variant="h5">

Product not found

</Typography>

<Button
onClick={()=>navigate("/marketplace")}
>

Back to Marketplace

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
onClick={()=>
navigate("/marketplace")
}
sx={{mb:3}}
>

← Back to Marketplace

</Button>




<Box>


<CardMedia

component="img"

sx={{

height:{

xs:250,

sm:350,

md:450

},

borderRadius:3

}}

image={product.image ||
"https://via.placeholder.com/400"}

/>


<Typography
variant="h3"

sx={{

fontSize:{

xs:"1.8rem",

sm:"2.5rem",

md:"3rem"

}

}}
>

{product.title}

</Typography>




<Stack
direction="row"
spacing={2}
mt={2}
>

<Chip
label={product.category}
color="primary"
/>


<Chip
label={product.condition}
color="success"
/>


</Stack>





<Typography
variant="h4"
color="primary"
mt={3}
>

${product.price}

</Typography>





<Typography
variant="body1"
mt={3}
>

{product.description ||
"No description available"}

</Typography>





<Box mt={3}>


<Typography>

Seller:
<strong>
{" "}
{product.seller}
</strong>

</Typography>



<Typography>

Location:
<strong>
{" "}
{product.location}
</strong>

</Typography>


</Box>





<Stack
direction="row"
spacing={2}
mt={4}
>


<CollectionActions

productId={product._id}

/>






</Stack>




</Box>

</Container>

)


};


export default ProductDetails;