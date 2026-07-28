const express = require("express");

const router = express.Router();

const {
  getCollections,
  updateCollectionType,
  addToCollection
} = require("../controllers/collectionController");

router.get("/", getCollections);
router.post("/", addToCollection);
router.patch(
  "/:id",
  updateCollectionType
);

module.exports = router;