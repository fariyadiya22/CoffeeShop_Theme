// src/Components/Reviews.jsx
import React from "react";

const Reviews = () => {
  const reviews = [
    {
      name: "Sophia",
      text: "Absolutely love their cappuccino! Cozy place too! The atmosphere is perfect for working or relaxing.",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 5,
    },
    {
      name: "Liam",
      text: "The best mocha I’ve had in town. Highly recommended! Friendly staff and quick service.",
      img: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 5,
    },
    {
      name: "Olivia",
      text: "Great atmosphere, delicious coffee, and friendly staff! I keep coming back for their pastries.",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
      rating: 4,
    },
  ];

  return (
    <section id="reviews" className="py-16 bg-base-100">
      <h2 className="text-4xl font-bold text-center mb-12">Customer Reviews</h2>

      <div className="flex flex-col gap-8 px-6 md:px-16">
        {reviews.map((r, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row items-start md:items-center gap-6 bg-base-200 p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            {/* Customer Picture */}
            <div className="flex-shrink-0">
              <img
                src={r.img}
                alt={r.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-primary"
              />
            </div>

            {/* Review Text */}
            <div className="flex-1">
              <p className="text-gray-700 italic mb-3">"{r.text}"</p>
              <div className="flex items-center justify-between md:justify-start gap-4">
                <h3 className="font-semibold text-lg">{r.name}</h3>
                <div className="text-yellow-400 text-lg">
                  {Array(r.rating).fill("★").join("")}
                  {Array(5 - r.rating).fill("☆").join("")}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;

