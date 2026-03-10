import React, { useState } from "react";

const BookCare = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    address: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.phone.trim()) newErrors.phone = "Phone number is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (!form.service) newErrors.service = "Please select a service";

    if (!form.date) newErrors.date = "Please select a date";

    if (!form.address.trim()) newErrors.address = "Address is required";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {

      const storedBookings =
        JSON.parse(localStorage.getItem("caretakerBookings")) || [];

      const updatedBookings = [...storedBookings, form];

      localStorage.setItem(
        "caretakerBookings",
        JSON.stringify(updatedBookings)
      );

      setSuccess("Caretaker booking submitted successfully!");

      setForm({
        name: "",
        phone: "",
        email: "",
        service: "",
        date: "",
        address: "",
        message: "",
      });
    }
  };

  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Book a Caretaker
          </h1>
          <p className="text-gray-600 mt-3">
            Fill the form below to schedule a professional caretaker.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">

          {success && (
            <p className="text-green-600 mb-4 font-semibold">{success}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Name */}
            <div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            {/* Service */}
            <div>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              >
                <option value="">Select Service</option>
                <option value="elderly">Elderly Care</option>
                <option value="patient">Patient Care</option>
                <option value="child">Child Care</option>
              </select>

              {errors.service && (
                <p className="text-red-500 text-sm">{errors.service}</p>
              )}
            </div>

            {/* Date */}
            <div>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

              {errors.date && (
                <p className="text-red-500 text-sm">{errors.date}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <input
                type="text"
                name="address"
                placeholder="Service Address"
                value={form.address}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

              {errors.address && (
                <p className="text-red-500 text-sm">{errors.address}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <textarea
                rows="4"
                name="message"
                placeholder="Special Instructions (optional)"
                value={form.message}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Book Caretaker
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default BookCare;