let CarModel = require('../models/cars');

module.exports.getCar = async function (req, res, next) {
  try {
    let car = await CarModel.findOne({ _id: req.params.carId });
    if (!car) return res.status(404).json({ message: 'Car not found' }); // ✅ add this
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

    // Insert into the DB  ✅ pass the payload
    let result = await CarModel.create(car);
    console.log("Result: " + result);

    // Send a response  ✅ 201 Created + return created doc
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
    // Get input from the request (keep your shape)
    let updatedCar = CarModel(req.body);
    updatedCar._id = req.params.carId;

    // Ensure 'updated' timestamp is refreshed  ✅
    updatedCar.updated = new Date();

    // Submit the change (use the correct param name)  ✅
    let result = await CarModel.updateOne({ _id: req.params.carId }, updatedCar);
    console.log("Result: " + JSON.stringify(result));

    // Handle the result: send a response
    if (result.matchedCount === 0) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    if (result.modifiedCount > 0) {
      return res.status(200).json({ success: true, message: "Car updated successfully." });
    }

    // Matched but no actual changes (same data)
    return res.status(200).json({ success: true, message: "No changes applied (data identical)." });

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.remove = async function (req, res, next) {
  try {
    // Delete using the id sent in the parameter of the request  ✅ use carId
    let result = await CarModel.deleteOne({ _id: req.params.carId });
    console.log("Result: " + JSON.stringify(result));

    // Handle the result and send a response
    if (result.deletedCount > 0) {
      return res.status(200).json({ success: true, message: "Car deleted successfully." });
    }

    return res.status(404).json({ success: false, message: 'Car not found' });

  } catch (error) {
    console.log(error);
    next(error);
  }
}
