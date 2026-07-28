import type { CollectionItem } from "../../types/collection";

import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  Stack,
  CardActions,
  Button,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";

interface Props {
  item: CollectionItem;
  onRemove: (id: string) => void;
  onMove: (
    id: string,
    collectionType: string
  ) => void;
}

const CollectionCard = ({
  item,
  onRemove,
  onMove,
}: Props) => {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
      }}
    >
      <CardMedia
        component="img"
        height="220"
        image={
          item.product.image ||
          "https://via.placeholder.com/400x250?text=No+Image"
        }
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6">
          {item.product.title}
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          mt={1}
          mb={2}
        >
          <Chip
            label={item.product.category}
            color="primary"
            size="small"
          />
        </Stack>

        <Typography>
          Estimated Value: $
          {item.estimatedValue}
        </Typography>

        <Typography
          color="text.secondary"
          mt={1}
        >
          Added:
          {" "}
          {new Date(
            item.dateAdded
          ).toLocaleDateString()}
        </Typography>
      </CardContent>

      <CardActions
        sx={{
          flexDirection: "column",
          gap: 1,
          p: 2,
        }}
      >
        <FormControl fullWidth>
          <Select
            value={item.collectionType}
            onChange={(e) =>
              onMove(
                item._id,
                e.target.value
              )
            }
          >
            <MenuItem value="Owned">
              Owned
            </MenuItem>

            <MenuItem value="Wishlist">
              Wishlist
            </MenuItem>

            <MenuItem value="Selling">
              Selling
            </MenuItem>
          </Select>
        </FormControl>

        <Button
          color="error"
          variant="outlined"
          fullWidth
          onClick={() =>
            onRemove(item._id)
          }
        >
          Remove
        </Button>
      </CardActions>
    </Card>
  );
};

export default CollectionCard;