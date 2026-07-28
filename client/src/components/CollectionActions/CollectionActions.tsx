import { useState } from "react";

import {
  Button,
  Stack,
  Snackbar,
  Alert,
} from "@mui/material";


import {
  addToCollection,
} from "../../services/collectionServices";



interface Props {

  productId:string;

}



const CollectionActions = ({
  productId
}:Props)=>{


const [message,setMessage] =
useState("");

const [open,setOpen] =
useState(false);



const handleAdd = async(
  type:string
)=>{


try{


const response =
await addToCollection(
 productId,
 type
);



setMessage(
 response.message
);



setOpen(true);



}
catch(error:any){


setMessage(

 error.response?.data?.message ||

 "Something went wrong"

);


setOpen(true);



}


};





return (

<>


<Stack
direction="row"
spacing={1}
mt={2}
>


<Button

variant="contained"

fullWidth

onClick={()=>
handleAdd("Owned")
}

>

Add to Collection

</Button>




<Button

variant="outlined"

fullWidth

onClick={()=>
handleAdd("Wishlist")
}

>

Wishlist

</Button>


</Stack>





<Snackbar

open={open}

autoHideDuration={3000}

onClose={()=>
setOpen(false)
}

>


<Alert

severity="success"

>

{message}

</Alert>


</Snackbar>



</>


);


};


export default CollectionActions;