import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    brand: {
      type: String,
      required: true
    },

    rating: {
      type: Number
    },

    reviews: {
      type: Number
    },

    price: {
      type: Number,
      required: true
    },

    mrp: {
      type: Number
    },

    discount: {
      type: Number
    },

    sponsored: {
      type: Boolean,
      default: false
    },

    images: {
      type: [String],
      required: true
    },

    colors: {
      type: [String]
    },

    models: {
      type: [String]
    },

    sizes: {
      type: [String]
    },

    boxContents: {
      type: [String]
    },

    specifications: {
      type: Map,
      of: String
    },

    delivery: {
      freeDelivery: Boolean,
      deliveryBy: String,
      returnPolicy: String
    },

    offers: {
      type: [String]
    },

    stock: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model("Product", ProductSchema);
export default Product;
