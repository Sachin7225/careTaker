import React from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate()
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Text Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Find Trusted Caretakers for Your Loved Ones
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Professional and verified caretakers for elderly care, patient
            support, and child care. Book reliable help in just a few clicks.
          </p>

          <div className="mt-8 flex gap-4">
            <button onClick={()=>navigate('book-care')}  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Book Caretaker
            </button>
          </div>
        </div>

        {/* Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1584515933487-779824d29309"
            alt="caretaker"
            className="rounded-xl shadow-lg"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;