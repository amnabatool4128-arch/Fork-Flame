import React, { useState } from "react";
import { FaLocationDot, FaPhone, FaEnvelope, FaClock } from "react-icons/fa6";
import InputField from "./InputField";
import TextAreaField from "./TextAreaField";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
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
    setFormData({
      fullName: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-dark font-bold text-3xl mb-4">Let's Talk</h1>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-gray-700">We'd love to hear from you</p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Left Side */}
          <div className="md:w-1/2">
            <div className="w-full overflow-hidden p-8">
              <h1 className="text-2xl mb-6 text-dark font-bold">
                Get in Touch
              </h1>

              <div className="flex items-center gap-6 mb-6">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
                  <FaLocationDot />
                </div>
                <div>
                  <p className="text-xl text-dark font-semibold">Address</p>
                  <p className="w-60">
                    123 Gourmet Street, Food District New York, NY 10001
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 mb-6">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
                  <FaPhone />
                </div>
                <div>
                  <p className="text-xl text-dark font-semibold">Phone</p>
                  <p className="w-60">+91 81256984</p>
                </div>
              </div>

              <div className="flex items-center gap-6 mb-6">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
                  <FaEnvelope />
                </div>
                <div>
                  <p className="text-xl text-dark font-semibold">
                    Email Address
                  </p>
                  <p className="w-60">info@forkandflame.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 mb-6">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
                  <FaClock />
                </div>
                <div>
                  <p className="text-xl text-dark font-semibold">Hours</p>
                  <p className="w-60">
                    Monday - Thursday: 5:00 PM - 10:00 PM
                    <br />
                    Friday - Saturday: 5:00 PM - 11:00 PM
                    <br />
                    Sunday: 11:00 AM - 9:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="md:w-1/2">
            <div className="w-full rounded-xl shadow-xl overflow-hidden p-8">
              <h1 className="mb-6 font-bold text-2xl text-dark">
                Send a Message
              </h1>

              <form onSubmit={handleSubmit}>
                <InputField
                  name="fullName"
                  label="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                />

                <InputField
                  name="email"
                  label="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                />

                <InputField
                  name="subject"
                  label="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                />

                <TextAreaField
                  name="message"
                  label="Message"
                  value={formData.message}
                  onChange={handleChange}
                />

                <button
                  type="submit"
                  className="mt-6 bg-primary text-white px-8 py-3 rounded-full font-bold"
                >
                  Send 
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
