const Trip = require("../models/Trip");
const { generateTripPlan } = require("../services/openaiService");

exports.createTrip = async (req, res) => {
  try {
    const {
      destination,
      days,
      budget,
      interests,
    } = req.body;

    const aiResponse = await generateTripPlan(
      destination,
      days,
      budget,
      interests
    );

    const trip = await Trip.create({
      userId: req.user.id,
      destination,
      days,
      budget,
      interests,
      itinerary: aiResponse,
    });

    res.status(201).json({
      success: true,
      trip,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getMyTrips = async (req, res) => {
  try {
    const trips = await Trip.find({
      userId: req.user.id,
    });

    res.status(200).json({
      success: true,
      trips,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      req.body,
      {
        new: true
      }
    );

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found"
      });
    }

    res.status(200).json({
      success: true,
      trip
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Trip deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}; 
