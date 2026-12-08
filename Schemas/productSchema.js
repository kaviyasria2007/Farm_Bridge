const mongoose=require('mongoose')
let productSchema=mongoose.Schema({

    name: {
      type: String,
      required: [true, "Produce name is required"],
      trim: true
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Fruits", "Vegetables", "Grains", "Pulses", "Oilseeds", "Other"],
      trim: true
    },
    image: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"]
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [0, "Quantity cannot be negative"]
    },
    unit: {
      type: String,
      required: [true, "Unit is required"],
      enum: ["kg", "piece", "gram", "dozen", "quintal"],
      default: "kg",
      trim: true
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true
    },
    farmerName: {
      type: String,
      required: [true, "Farmer name is required"],
      trim: true
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true
    },
    availability: {
      type: String,
      enum: ["Available", "Out of Stock", "Limited"],
      default: "Available",
      trim: true
    }
},{timestamps:true})

let productModel=mongoose.model("products",productSchema)
module.exports=productModel;
 