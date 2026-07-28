const Collection = require("../models/Collection");
const updateCollectionType = async (req, res) => {
  try {
    const { collectionType } = req.body;

    const updatedItem = await Collection.findByIdAndUpdate(
      req.params.id,
      {
        collectionType,
      },
      {
        new: true,
      }
    ).populate("product");


    res.json({
      success: true,
      data: updatedItem,
    });

  } catch (error) {
    res.status(500).json({
      success:false,
      message:error.message,
    });
  }
};
const getCollections = async (req, res) => {
  try {
    const {
      collectionType,
      search,
      category,
      sort,
    } = req.query;

    let query = {};

    if (collectionType) {
      query.collectionType = collectionType;
    }

    let collections =
      await Collection.find(query).populate(
        "product"
      );

    if (search) {
      collections = collections.filter((item) =>
        item.product.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (category) {
      collections = collections.filter(
        (item) =>
          item.product.category === category
      );
    }

    if (sort === "value_asc") {
      collections.sort(
        (a, b) =>
          a.estimatedValue -
          b.estimatedValue
      );
    }

    if (sort === "value_desc") {
      collections.sort(
        (a, b) =>
          b.estimatedValue -
          a.estimatedValue
      );
    }

    if (sort === "newest") {
      collections.sort(
        (a, b) =>
          new Date(b.dateAdded) -
          new Date(a.dateAdded)
      );
    }

    res.json({
      success: true,
      data: collections,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const addToCollection = async (req, res) => {
  try {
    const {
      productId,
      collectionType,
    } = req.body;


    // Check duplicate
    const existingItem =
      await Collection.findOne({
        product: productId,
        collectionType,
      });


    if (existingItem) {

      return res.status(400).json({

        success:false,

        message:
        "Item already exists in this collection"

      });

    }



    const newItem =
      await Collection.create({

        product: productId,

        collectionType,

        estimatedValue: 0,

      });



    const populatedItem =
      await newItem.populate("product");



    res.status(201).json({

      success:true,

      data:populatedItem,

      message:
      "Item added successfully"

    });



  } catch(error){

    res.status(500).json({

      success:false,

      message:error.message

    });

  }
};
module.exports = {
  getCollections,
  updateCollectionType,
    addToCollection,
};