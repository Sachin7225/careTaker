import React from "react";

const Services = () => {
  return (
  <section id="services" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Care Services
          </h2>
          <p className="mt-4 text-gray-600">
            Professional and trusted caretakers for your loved ones.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-3">

          {/* Elder Care */}
          <div className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1581594549595-35f6edc7b762"
              alt="Elder Care"
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">
              Elderly Care
            </h3>
            <p className="text-gray-600 mt-2">
              Dedicated caretakers assisting seniors with daily tasks,
              companionship, and medical reminders.
            </p>
          </div>

          {/* Patient Care */}
          <div className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5"
              alt="Patient Care"
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">
              Patient Care
            </h3>
            <p className="text-gray-600 mt-2">
              Skilled caregivers providing professional support for
              post-surgery recovery and medical care.
            </p>
          </div>

          {/* Child Care */}
          <div className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9"
              alt="Child Care"
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">
              Child Care
            </h3>
            <p className="text-gray-600 mt-2">
              Trusted babysitters ensuring safety, fun activities,
              and proper care for children.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;