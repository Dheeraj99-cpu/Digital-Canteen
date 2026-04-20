const Food = require("../models/productModel");

// CREATE - Add Food
const addFood = async (req, res) => {
  try {
    const image = req.file ? req.file.filename : null;

    const newFood = new Food({
      ...req.body,
      image, // save image name
    });

    await newFood.save();

    res.status(201).json({
      message: "Food item added successfully",
      data: newFood,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding food item",
      error: error.message,
    });
  }
};

// READ - Get All Foods
const getFoods = async (req, res) => {
  try {
    const foods = await Food.find();
    res.status(200).json(foods);
  } catch (error) {
    res.status(500).json({ message: "Error fetching foods" });
  }
};

// READ - Get Single Food by ID
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({ message: "Food not found" });
    }

    res.status(200).json(food);
  } catch (error) {
    res.status(500).json({ message: "Error fetching food" });
  }
};

// UPDATE - Update Food
const updateFood = async (req, res) => {
  try {
    const updatedData = {
      ...req.body,
    };

    if (req.file) {
      updatedData.image = req.file.filename;
    }

    const food = await Food.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.status(200).json({
      message: "Food updated",
      data: food,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating food" });
  }
};

// DELETE - Delete Food
const deleteFood = async (req, res) => {
  try {
    const deletedFood = await Food.findByIdAndDelete(req.params.id);

    if (!deletedFood) {
      return res.status(404).json({ message: "Food not found" });
    }

    res.status(200).json({
      message: "Food deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Error deleting food" });
  }
};

module.exports = {
  addFood,
  getFoods,
  getFoodById,
  updateFood,
  deleteFood,
};