"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import API from "../../services/api";

export default function CreateTrip() {
  const [form, setForm] = useState({
    destination: "",
    days: "",
    budget: "",
    interests: "",
  });

  const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            router.push("/login");
        }
        }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/trips/create",
        {
          destination: form.destination,
          days: Number(form.days),
          budget: form.budget,
          interests: form.interests
            .split(",")
            .map((item) => item.trim()),
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert("Trip Created Successfully");

      router.push("/dashboard");

    } catch (error) {
      console.log(error);

      alert("Failed to Create Trip");
    }
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">
        Create New Trip
      </h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Destination"
          className="border p-2 mb-3 block w-full"
          onChange={(e) =>
            setForm({
              ...form,
              destination: e.target.value,
            })
          }
        />

        <input
          placeholder="Days"
          className="border p-2 mb-3 block w-full"
          onChange={(e) =>
            setForm({
              ...form,
              days: e.target.value,
            })
          }
        />

        <select
          className="border p-2 mb-3 block w-full"
          onChange={(e) =>
            setForm({
              ...form,
              budget: e.target.value,
            })
          }
        >
          <option value="">
            Select Budget
          </option>

          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          placeholder="Food,Culture,Adventure"
          className="border p-2 mb-3 block w-full"
          onChange={(e) =>
            setForm({
              ...form,
              interests: e.target.value,
            })
          }
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2"
        >
          Generate Trip
        </button>
      </form>
    </div>
  );
}