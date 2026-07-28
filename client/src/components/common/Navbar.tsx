import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useMediaQuery from "@mui/material/useMediaQuery";


const Navbar = () => {

  const navigate = useNavigate();

  const isMobile = useMediaQuery(
    "(max-width:768px)"
  );

  const [open, setOpen] = useState(false);


  const menuItems = [
    {
      label: "Home",
      path: "/",
    },
    {
      label: "Marketplace",
      path: "/marketplace",
    },
    {
      label: "Community",
      path: "/community",
    },
    {
      label: "Collection",
      path: "/collection",
    },
  ];


  const handleNavigate = (path: string) => {
    navigate(path);
    setOpen(false);
  };


  return (
    <AppBar position="sticky">

      <Toolbar>


        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            cursor: "pointer",
          }}
          onClick={() => navigate("/")}
        >
          Collector Hub
        </Typography>



        {
          isMobile ? (

            <>
              <IconButton
                color="inherit"
                onClick={() => setOpen(true)}
              >
                <MenuIcon />
              </IconButton>


              <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
              >

                <Box
                  sx={{
                    width: 250,
                  }}
                >

                  <List>

                    {
                      menuItems.map((item) => (

                        <ListItem
                          key={item.path}
                          disablePadding
                        >

                          <ListItemButton
                            onClick={() =>
                              handleNavigate(item.path)
                            }
                          >

                            <ListItemText
                              primary={item.label}
                            />

                          </ListItemButton>

                        </ListItem>

                      ))
                    }

                  </List>

                </Box>

              </Drawer>

            </>


          ) : (


            <Box>

              {
                menuItems.map((item) => (

                  <Button
                    key={item.path}
                    color="inherit"
                    onClick={() =>
                      navigate(item.path)
                    }
                  >

                    {item.label}

                  </Button>

                ))
              }

            </Box>


          )
        }


      </Toolbar>

    </AppBar>
  );
};


export default Navbar;