import React, { useState } from "react";
import InputField from "./InputField";
import SelectInput from "./SelectInput";
import TextAreaField from "./TextAreaField";
import {
  partySizeOptions,
  tableRefOptions,
  timeOptions,
} from "../assets/assets";
import BookingModal from "./BookingModal";

const Reservation = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    specialRequest: "",
    partySize: "",
    tableRef: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsModalOpen(true);

    // Reset form
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      specialRequest: "",
      partySize: "",
      tableRef: "",
      date: "",
      time: "",
    });
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div id="reservation" className="w-full bg-secondary py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-3xl text-dark font-bold mb-4">
            Make a Reservation
          </h1>
          <div className="bg-primary w-20 h-1 mx-auto mb-6"></div>
          <p className="text-gray-700">
            Book your table in advance to ensure the best dining experience
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-gray-50 p-8 rounded shadow">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputField
                label="Date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
              />

              <SelectInput
                label="Time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                options={timeOptions}
              />

              <SelectInput
                label="Party Size"
                name="partySize"
                value={formData.partySize}
                onChange={handleChange}
                options={partySizeOptions}
              />

              <SelectInput
                label="Table Preference"
                name="tableRef"
                value={formData.tableRef}
                onChange={handleChange}
                options={tableRefOptions}
              />

              <InputField
                label="Full Name"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />

              <InputField
                label="Phone Number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />

              <InputField
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />

              <TextAreaField
                label="Special Request"
                name="specialRequest"
                value={formData.specialRequest}
                onChange={handleChange}
                placeholder="Any special request?"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full bg-primary text-white py-2 px-4 rounded hover:bg-red-700 cursor-pointer"
            >
              Confirm Reservation
            </button>
          </form>

          {/* Booking confirmation Modal */}
          <BookingModal isOpen={isModalOpen} onClose={closeModal} />
        </div>
      </div>
    </div>
  );
};

export default Reservation;
