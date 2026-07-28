const createCollectionData = (products) => [
  {
    product: products[0]._id,
    collectionType: "Owned",
    estimatedValue: 280,
  },

  {
    product: products[2]._id,
    collectionType: "Owned",
    estimatedValue: 140,
  },

  {
    product: products[4]._id,
    collectionType: "Wishlist",
    estimatedValue: 450,
  },

  {
    product: products[5]._id,
    collectionType: "Wishlist",
    estimatedValue: 210,
  },

  {
    product: products[7]._id,
    collectionType: "Selling",
    estimatedValue: 90,
  },

  {
    product: products[9]._id,
    collectionType: "Selling",
    estimatedValue: 600,
  },

  {
    product: products[11]._id,
    collectionType: "Owned",
    estimatedValue: 330,
  },

  {
    product: products[13]._id,
    collectionType: "Wishlist",
    estimatedValue: 180,
  },
];

module.exports = createCollectionData;