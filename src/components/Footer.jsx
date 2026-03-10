import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">CareConnect</h2>
          <p className="mt-3 text-sm">
            Providing trusted caretaker services for elderly, patients, and children.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h3>

          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-white">Home</Link>
            </li>
            <li>
              <a href="#services" className="hover:text-blue-600 transition">
                Services
              </a>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Contact
          </h3>

          <p className="text-sm">Email: support@careconnect.com</p>
          <p className="text-sm mt-2">Phone: +91 98765 43210</p>
          <p className="text-sm mt-2">Location: India</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-400 mt-10">
        © 2026 CareConnect. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;