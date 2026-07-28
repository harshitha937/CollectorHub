import { useNavigate } from "react-router-dom";
import type { Product } from "../../types/product";

import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Stack,
  CardActions,
  Button,
  Box,
} from "@mui/material";

import CollectionActions from "../CollectionActions/CollectionActions";


interface Props {
  product: Product;
}


const ProductCard = ({ product }: Props) => {

  const navigate = useNavigate();


  return (

    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
        overflow: "hidden",
        transition: "0.3s",

        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 6,
        },
      }}
    >


      {/* Product Image */}

<CardMedia
component="img"

sx={{

height:{
xs:180,
sm:220,
md:240
}

}}

image={
product.image ||
"https://via.placeholder.com/400"
}

/>




      {/* Product Information */}

      <CardContent
        sx={{
          flexGrow:1
        }}
      >


        <Typography
          variant="h6"
          gutterBottom
          noWrap
          fontWeight="bold"
        >

          {product.title}

        </Typography>




<Stack

direction={{

xs:"column",

sm:"row"

}}

spacing={1}

>

          <Chip
            label={product.category}
            color="primary"
            size="small"
          />


          <Chip
            label={product.condition}
            color="success"
            size="small"
          />

        </Stack>





        <Typography
          variant="h5"
          color="primary"
          fontWeight="bold"
        >

          ${product.price}

        </Typography>





        <Box mt={2}>


          <Typography
            variant="body2"
            color="text.secondary"
          >

            Seller: {product.seller}

          </Typography>




          <Typography
            variant="body2"
            color="text.secondary"
          >

            📍 {product.location}

          </Typography>



        </Box>


      </CardContent>





      {/* Actions */}

      <CardActions

        sx={{

          display:"block",

          p:2,

          pt:0

        }}

      >



        <Button

          variant="outlined"

          fullWidth

          sx={{
            mb:1
          }}

          onClick={() =>
            navigate(`/products/${product._id}`)
          }

        >

          View Details

        </Button>





        <CollectionActions

          productId={product._id}

        />



      </CardActions>




    </Card>

  );

};


export default ProductCard;