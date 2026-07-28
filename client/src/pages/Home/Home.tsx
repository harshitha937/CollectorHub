import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Stack,
} from "@mui/material";

import {
  Storefront,
  Groups,
  Collections,
} from "@mui/icons-material";

import { Link } from "react-router-dom";

import { getProducts } from "../../services/productService";

import type { Product } from "../../types/product";



const Home = () => {


  const [featuredProducts,setFeaturedProducts] =
    useState<Product[]>([]);



  const fetchProducts = async()=>{

    try{

      const response =
        await getProducts();


      setFeaturedProducts(
        response.data.slice(0,4)
      );


    }catch(error){

      console.log(error);

    }

  };




  useEffect(()=>{

    fetchProducts();

  },[]);





  return (

    <Container
      maxWidth="lg"
      sx={{
        mt:4,
        mb:6
      }}
    >


      {/* Hero Section */}

      <Box

        sx={{

          background:
          "linear-gradient(135deg,#1976d2,#42a5f5)",

          color:"white",

          borderRadius:4,

          p:{
            xs:4,
            md:8
          },

          mb:6,

          textAlign:"center",
    
py:{

xs:5,

sm:10

}

}}

      >

        <Typography

          variant="h3"

          fontWeight="bold"

          gutterBottom
          sx={{

fontSize:{

xs:"2rem",

sm:"3rem"

}

}}

        >

          Welcome to Collector Hub


        </Typography>



        <Typography

          variant="h6"

          sx={{

            maxWidth:700,

            mb:4

          }}

        >

          Discover rare collectibles, connect with
          fellow collectors, and manage your
          personal collection in one place.


        </Typography>



        <Button

          component={Link}

          to="/marketplace"

          variant="contained"

          sx={{

            bgcolor:"white",

            color:"primary.main",

            "&:hover":{

              bgcolor:"grey.100"

            }

          }}

        >

          Explore Marketplace


        </Button>


      </Box>







      {/* Main Features */}


      <Typography

        variant="h4"

        fontWeight="bold"

        mb={3}

      >

        Explore Collector Hub


      </Typography>





      <Grid

        container

        spacing={3}

        mb={6}

      >



        <Grid

          size={{

            xs:12,

            md:4

          }}

        >


          <Card

            sx={{

              height:"100%",

              borderRadius:3

            }}

          >

            <CardContent>


              <Storefront

                color="primary"

                sx={{

                  fontSize:45

                }}

              />



              <Typography

                variant="h5"

                mt={2}

              >

                Marketplace


              </Typography>


              <Typography

                color="text.secondary"

                mt={1}

              >

                Browse collectibles,
                search items, filter categories,
                and discover unique products.


              </Typography>



              <Button

                component={Link}

                to="/marketplace"

                sx={{mt:2}}

              >

                Browse Items


              </Button>


            </CardContent>


          </Card>



        </Grid>









        <Grid

          size={{

            xs:12,

            md:4

          }}

        >


          <Card

            sx={{

              height:"100%",

              borderRadius:3

            }}

          >

            <CardContent>


              <Groups

                color="primary"

                sx={{

                  fontSize:45

                }}

              />


              <Typography

                variant="h5"

                mt={2}

              >

                Community Feed


              </Typography>


              <Typography

                color="text.secondary"

                mt={1}

              >

                Share collections,
                discover other collectors,
                like and save posts.


              </Typography>



              <Button

                component={Link}

                to="/community"

                sx={{mt:2}}

              >

                View Community


              </Button>


            </CardContent>


          </Card>


        </Grid>









        <Grid

          size={{

            xs:12,

            md:4

          }}

        >


          <Card

            sx={{

              height:"100%",

              borderRadius:3

            }}

          >

            <CardContent>


              <Collections

                color="primary"

                sx={{

                  fontSize:45

                }}

              />



              <Typography

                variant="h5"

                mt={2}

              >

                My Collection


              </Typography>


              <Typography

                color="text.secondary"

                mt={1}

              >

                Organize owned items,
                wishlist collectibles,
                and selling items.


              </Typography>



              <Button

                component={Link}

                to="/collection"

                sx={{mt:2}}

              >

                View Collection


              </Button>


            </CardContent>


          </Card>


        </Grid>




      </Grid>









      {/* Featured Products */}


      <Typography

        variant="h4"

        fontWeight="bold"

        mb={3}

      >

        Featured Collectibles


      </Typography>





      <Grid

        container

        spacing={3}

      >



      {
        featuredProducts.map((product)=>(


          <Grid

            key={product._id}

            size={{

              xs:12,

              sm:6,

              md:3

            }}

          >



            <Card

              sx={{

                height:"100%",

                borderRadius:3

              }}

            >


              <CardMedia

                component="img"

                height="180"

                image={

                  product.image ||

                  "https://via.placeholder.com/300"

                }

                alt={product.title}

              />



              <CardContent>


                <Typography

                  variant="h6"

                  noWrap

                >

                  {product.title}


                </Typography>


                <Typography

                  color="text.secondary"

                >

                  {product.category}


                </Typography>


                <Typography

                  color="primary"

                  fontWeight="bold"

                >

                  ${product.price}


                </Typography>


              </CardContent>



            </Card>



          </Grid>


        ))
      }



      </Grid>



    </Container>


  );

};


export default Home;