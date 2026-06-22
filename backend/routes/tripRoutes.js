const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createTrip,
  getMyTrips,
  updateTrip,
  deleteTrip
} = require("../controllers/tripController");

router.post(
  "/create",
  authMiddleware,
  createTrip
);

router.get(
  "/my-trips",
  authMiddleware,
  getMyTrips
);

router.put(
  "/:id",
  authMiddleware,
  updateTrip
);

router.delete(
  "/:id",
  authMiddleware,
  deleteTrip
);

module.exports = router;