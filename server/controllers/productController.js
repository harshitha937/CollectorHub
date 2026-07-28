const Product = require("../models/Product");

const getProducts = async (req, res) => {
  try {
    const { search,category,condition ,sort} = req.query;

    const filter = {};

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }
if (category) {
  filter.category = category;
}
if (condition) {
    filter.condition = condition;
}


   let query = Product.find(filter);

if (sort === "price_asc") {
    query = query.sort({
        price: 1
    });
}

if (sort === "price_desc") {
    query = query.sort({
        price: -1
    });
}

if (sort === "newest") {
    query = query.sort({
        createdAt: -1
    });
}

const products = await query;
    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
};