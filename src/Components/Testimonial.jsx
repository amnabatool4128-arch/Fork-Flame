import React, { useEffect, useState } from "react";
import { testimonials } from "../assets/assets";

const Testimonial = () => {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1,
    );
  };

  const next = () => {
    setIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const { name, message, image } = testimonials[index];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-20 bg-gray-100">
      <h2 className="text-3xl font-bold mb-8 text-center">
        What Our Customers Say
      </h2>

      {/* Testimonial Card */}
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md p-6 text-center transition-all duration-500">
        <img
          src={image}
          alt={name}
          className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
        />
        <p className="text-gray-600 mb-4 text-lg">{message}</p>
        <h1 className="font-semibold text-xl">{name}</h1>
      </div>

      {/* Arrows */}
      <div className="flex justify-center mt-6 space-x-6">
        <button
          onClick={prev}
          className="bg-white border-gray-300 p-3 rounded-full hover:bg-gray-200 transition cursor-pointer"
        >
          &#8592;
        </button>
        <button
          onClick={next}
          className="bg-white border-gray-300 p-3 rounded-full hover:bg-gray-200 transition cursor-pointer"
        >
          &#8594;
        </button>
      </div>
    </div>
  );
};

export default Testimonial;
