import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Tabs,
  Tab,
  Grid,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";

import CollectionCard from "../../components/CollectionCard/CollectionCard";

import {
  getCollection,
  deleteCollectionItem,
  moveCollectionItem,
} from "../../services/collectionServices";

import type { CollectionItem } from "../../types/collection";


const Collection = () => {

  const [items, setItems] = useState<CollectionItem[]>([]);

  const [loading, setLoading] = useState(false);


  const [tab, setTab] = useState("Owned");


  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("");

  const [sort, setSort] = useState("");



  const fetchCollection = async () => {

    try {

      setLoading(true);


      const response = await getCollection({

        collectionType: tab,

        search,

        category,

        sort,

      });


      setItems(response.data);


    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchCollection();

  }, [tab, search, category, sort]);





  const removeItem = async (id: string) => {

    try {

      await deleteCollectionItem(id);

      fetchCollection();


    } catch(error){

      console.log(error);

    }

  };





  const moveItem = async (

    id: string,

    collectionType: string

  ) => {


    try {


      await moveCollectionItem(

        id,

        collectionType

      );


      fetchCollection();


    } catch(error) {


      console.log(error);


    }

  };






  return (

    <Container
      maxWidth="lg"
      sx={{
        mt:4
      }}
    >


      <Typography
        variant="h4"
        gutterBottom
      >
        My Collection
      </Typography>





      {/* Collection Tabs */}

      <Tabs

        value={tab}

        onChange={(_, value)=>setTab(value)}

        scrollButtons="auto"

      >


        <Tab

          label="Owned"

          value="Owned"

        />


        <Tab

          label="Wishlist"

          value="Wishlist"

        />


        <Tab

          label="Selling"

          value="Selling"

        />


      </Tabs>






      {/* Filters */}

      <Box

        sx={{

          display:"flex",

          gap:2,

          flexWrap:"wrap",

          mb:4

        }}

      >



        <TextField

          label="Search"

          value={search}

          onChange={(e)=>

            setSearch(e.target.value)

          }

        />






        <FormControl

          sx={{

            minWidth:180

          }}

        >

          <InputLabel>

            Category

          </InputLabel>



          <Select

            value={category}

            label="Category"

            onChange={(e)=>

              setCategory(e.target.value)

            }

          >


            <MenuItem value="">

              All

            </MenuItem>



            <MenuItem value="Trading Cards">

              Trading Cards

            </MenuItem>



            <MenuItem value="Coins">

              Coins

            </MenuItem>



            <MenuItem value="Comics">

              Comics

            </MenuItem>



            <MenuItem value="Figures">

              Figures

            </MenuItem>



            <MenuItem value="Stamps">

              Stamps

            </MenuItem>


          </Select>


        </FormControl>








        <FormControl

          sx={{

            minWidth:180

          }}

        >


          <InputLabel>

            Sort

          </InputLabel>



          <Select

            value={sort}

            label="Sort"

            onChange={(e)=>

              setSort(e.target.value)

            }

          >


            <MenuItem value="">

              Default

            </MenuItem>



            <MenuItem value="value_asc">

              Value Low → High

            </MenuItem>



            <MenuItem value="value_desc">

              Value High → Low

            </MenuItem>



            <MenuItem value="newest">

              Newest

            </MenuItem>



          </Select>


        </FormControl>



      </Box>









      {/* Loading State */}

      {loading ? (

        <Box

          sx={{

            display:"flex",

            justifyContent:"center",

            mt:8

          }}

        >

          <CircularProgress />


        </Box>



      ) : items.length === 0 ? (



        /* Empty State */


        <Box

          sx={{

            width:"100%",

            textAlign:"center",

            mt:8

          }}

        >


          <Typography

            variant="h5"

            color="text.secondary"

          >

            No items found


          </Typography>



          <Typography

            color="text.secondary"

            mt={1}

          >

            Your {tab.toLowerCase()} collection is empty.

          </Typography>



        </Box>





      ) : (



        /* Cards */


        <Grid

          container

          spacing={3}

        >


          {

            items.map((item)=>(


              <Grid

                key={item._id}

                size={{

                  xs:12,

                  sm:6,

                  md:4,

                  lg:3

                }}

              >


                <CollectionCard

                  item={item}

                  onRemove={removeItem}

                  onMove={moveItem}

                />



              </Grid>



            ))


          }



        </Grid>


      )}



    </Container>


  );

};


export default Collection;