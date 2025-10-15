let CarModel = require('../models/cars');
// github: https://github.com/Darkst0rm-1/-COMP229004-F2025-MidTerm-301432415
module.exports.getCar = async function (req, res, next) {
  try {
    // Find one using the id sent in the parameter of the request
    let car = await CarModel.findOne({ _id: req.params.carId });

    // ✅ FIX: Add 404 handling for non-existent cars
    if (!car) return res.status(404).json({ message: 'Car not found' });

    res.json(car);

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.create = async function (req, res, next) {
  try {
    // Get input from the request
    let car = req.body;

    // ✅ FIX: Pass the car data to create()
    let result = await CarModel.create(car);
    console.log("Result: " + result);

    // ✅ FIX: Use 201 status for created resources and return the created car
    res.status(201).json({
      success: true,
      message: "Car created successfully.",
      carId: result._id,
      car: result
    });

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.getAll = async function (req, res, next) {
  try {
    // Get all from the DB.
    let list = await CarModel.find();

    // Send a response
    res.json(list);
  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.update = async function (req, res, next) {
  try {
    // ✅ FIX: Use req.body directly instead of CarModel constructor
    let updatedCar = req.body;
    updatedCar.updated = new Date();

    // Submit the change
    let result = await CarModel.updateOne({ _id: req.params.carId }, updatedCar);
    console.log("Result: " + JSON.stringify(result));

    // ✅ FIX: Better result handling with matchedCount check
    if (result.matchedCount === 0) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    if (result.modifiedCount > 0) {
      return res.status(200).json({ success: true, message: "Car updated successfully." });
    }

    // Matched but no changes (same data)
    return res.status(200).json({ success: true, message: "No changes applied (data identical)." });

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.remove = async function (req, res, next) {
  try {
    // ✅ FIX: Use correct parameter name - req.params.carId (lowercase 'c')
    let result = await CarModel.deleteOne({ _id: req.params.carId });
    console.log("Result: " + JSON.stringify(result));

    // ✅ FIX: Better result handling
    if (result.deletedCount > 0) {
      return res.status(200).json({ success: true, message: "Car deleted successfully." });
    }

    return res.status(404).json({ success: false, message: 'Car not found' });

  } catch (error) {
    console.log(error);
    next(error);
  }
}