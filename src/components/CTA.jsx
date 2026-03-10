import React from "react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="bg-blue-600 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center text-white">

        <h2 className="text-3xl md:text-4xl font-bold">
          Book a Trusted Caretaker Today
        </h2>

        <p className="mt-4 text-blue-100">
          Professional and compassionate care services available whenever you need them.
        </p>

        <div className="mt-8">
          <Link
            to="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Contact Us
          </Link>
        </div>

      </div>
    </section>
  );
};

export default CTA;