const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  addFood,
  getFoods,
  getFoodById,
  updateFood,
  deleteFood,
} = require("../controller/foodController");

// CREATE
router.post("/add-food", upload.single("image"), addFood);

// READ
router.get("/foods", getFoods);
router.get("/foods/:id", getFoodById);

// UPDATE
router.put("/foods/:id", upload.single("image"), updateFood);
// DELETE
router.delete("/foods/:id", deleteFood);

module.exports = router;