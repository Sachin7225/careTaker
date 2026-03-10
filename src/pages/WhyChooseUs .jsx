import React from "react";
import { FaUserCheck, FaClock, FaShieldAlt, FaHeart } from "react-icons/fa";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaUserCheck className="text-blue-600 text-3xl" />,
      title: "Verified Caretakers",
      desc: "All caregivers are background-checked and professionally trained."
    },
    {
      icon: <FaClock className="text-blue-600 text-3xl" />,
      title: "24/7 Availability",
      desc: "Book care services anytime with our flexible scheduling system."
    },
    {
      icon: <FaShieldAlt className="text-blue-600 text-3xl" />,
      title: "Trusted & Secure",
      desc: "Your family’s safety is our priority with reliable support."
    },
    {
      icon: <FaHeart className="text-blue-600 text-3xl" />,
      title: "Compassionate Care",
      desc: "Our caretakers provide emotional and physical support with empathy."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose Us
          </h2>
          <p className="mt-4 text-gray-600">
            We provide trusted and professional care services for your loved ones.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center"
            >
              <div className="flex justify-center mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-2 text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;