import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Grid,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";

import CommunityCard from "../../components/CommunityCard/CommunityCard";

import { getPosts } from "../../services/postService";

import type { Post } from "../../types/post";

const Community = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("");

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const response = await getPosts({
        search,
        category,
      });

      setPosts(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [search, category]);

  return (
<Container

maxWidth="lg"

sx={{

mt:4,

px:{

xs:1,

sm:2

}

}}

>
      <Typography
        variant="h4"
        gutterBottom
      >
        Community Feed
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          mb: 4,
        }}
      >
        <TextField
          label="Search Posts"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          sx={{ minWidth: 260 }}
        />

        <FormControl sx={{ minWidth: 220 }}>
          <InputLabel>Category</InputLabel>

          <Select
            value={category}
            label="Category"
            onChange={(e) =>
              setCategory(e.target.value)
            }
          >
            <MenuItem value="">All</MenuItem>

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
      </Box>

      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 8,
          }}
        >
          <CircularProgress />
        </Box>
      ) : posts.length === 0 ? (
        <Typography
          align="center"
          color="text.secondary"
        >
          No community posts found.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {posts.map((post) => (
            <Grid
              key={post._id}
              
size={{

xs:12,

sm:6,

md:4

}}
            >
              <CommunityCard post={post} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Community;