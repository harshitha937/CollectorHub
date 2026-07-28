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

import ProductCard from "../../components/ProductCard/ProductCard";
import { getProducts } from "../../services/productService";
import type { Product } from "../../types/product";

const Marketplace = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [sort, setSort] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await getProducts({
        search,
        category,
        condition,
        sort,
      });

      setProducts(response.data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, category, condition, sort]);

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Marketplace
      </Typography>

      {/* Filters */}
<Box

sx={{

display:"flex",

gap:2,

flexWrap:"wrap",

"& > *":{

flex:{
xs:"1 1 100%",
sm:"1 1 200px"

}

}

}}

>
        <TextField
          label="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: 250 }}
        />

        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel>Category</InputLabel>

          <Select
            value={category}
            label="Category"
            onChange={(e) => setCategory(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Trading Cards">Trading Cards</MenuItem>
            <MenuItem value="Coins">Coins</MenuItem>
            <MenuItem value="Comics">Comics</MenuItem>
            <MenuItem value="Figures">Figures</MenuItem>
            <MenuItem value="Stamps">Stamps</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel>Condition</InputLabel>

          <Select
            value={condition}
            label="Condition"
            onChange={(e) => setCondition(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Mint">Mint</MenuItem>
            <MenuItem value="Excellent">Excellent</MenuItem>
            <MenuItem value="Good">Good</MenuItem>
            <MenuItem value="Used">Used</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel>Sort</InputLabel>

          <Select
            value={sort}
            label="Sort"
            onChange={(e) => setSort(e.target.value)}
          >
            <MenuItem value="">Default</MenuItem>
            <MenuItem value="price_asc">Price: Low → High</MenuItem>
            <MenuItem value="price_desc">Price: High → Low</MenuItem>
            <MenuItem value="newest">Newest</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Content */}
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 8,
          }}
        >
          <CircularProgress />
        </Box>
      ) : products.length === 0 ? (
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
        >
          No products found.
        </Typography>
      ) : (
       <Grid

container

spacing={{

xs:2,

sm:3

}}

>
          {products.map((product) => (
            <Grid
              key={product._id}
              size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
            >
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Marketplace;