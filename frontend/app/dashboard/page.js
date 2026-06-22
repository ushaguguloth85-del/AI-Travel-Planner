"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../services/api";

export default function Dashboard() {
const [trips, setTrips] = useState([]);
const router = useRouter();

useEffect(() => {
const token = localStorage.getItem("token");

if (!token) {
  router.push("/login");
  return;
}

fetchTrips();

}, []);

const fetchTrips = async () => {
try {
const token = localStorage.getItem("token");

  const res = await API.get("/trips/my-trips", {
    headers: {
      Authorization: token,
    },
  });

  setTrips(res.data.trips);
} catch (error) {
  console.log(error);
}

};

const deleteTrip = async (id) => {
try {
const token = localStorage.getItem("token");

  await API.delete(`/trips/${id}`, {
    headers: {
      Authorization: token,
    },
  });

  fetchTrips();
} catch (error) {
  console.log(error);
}

};

const editTrip = async (id) => {
const newDestination = prompt("Enter new destination");

if (!newDestination) return;

try {
  const token = localStorage.getItem("token");

  await API.put(
    `/trips/${id}`,
    {
      destination: newDestination,
    },
    {
      headers: {
        Authorization: token,
      },
    }
  );

  fetchTrips();
} catch (error) {
  console.log(error);
}

};

const logout = () => {
localStorage.removeItem("token");
router.push("/login");
};

return (
  <div className="min-h-screen bg-gray-100 p-8">
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-4xl font-bold">
        ✈️ AI Travel Planner
      </h1>

      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>

    <div className="mb-6">
      <a
        href="/create-trip"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        + Create New Trip
      </a>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {trips.map((trip) => (
        <div
          key={trip._id}
          className="bg-white rounded-lg shadow-lg p-5"
        >
          <h2 className="text-2xl font-bold mb-3">
            📍 {trip.destination}
          </h2>

          <p className="mb-2">
            🗓️ {trip.days} Days
          </p>

          <p className="mb-2">
            💰 Budget: {trip.budget}
          </p>

          <p className="mb-4">
            🎯 {trip.interests.join(", ")}
          </p>

          <button
            onClick={() => editTrip(trip._id)}
            className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
          >
            Edit
          </button>

          <button
            onClick={() => deleteTrip(trip._id)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  </div>
);
}
