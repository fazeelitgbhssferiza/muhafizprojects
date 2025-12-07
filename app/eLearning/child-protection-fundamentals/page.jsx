"use client";

import React, { useState } from "react";
import { User, Mail, Phone, Calendar, BookOpen } from "lucide-react";

export default function ChildProtectionFundamentalsForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    enrollmentDate: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Enrollment Submitted:", form);
    alert("Thank you for enrolling! We'll contact you soon.");
    setForm({
      fullName: "",
      email: "",
      phone: "",
      age: "",
      enrollmentDate: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 sm:px-6">
      {/* Hero */}
      <div className="text-center mb-8">
        <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-3" />
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
          Enroll in Child Protection Fundamentals
        </h1>
        <p className="text-gray-600 mt-2">
          Fill out the form below to join the course and start learning today!
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white p-6 sm:p-8 rounded-2xl shadow-md flex flex-col gap-4"
      >
        {/* Full Name */}
        <div className="flex items-center gap-3 border rounded-lg px-3 py-2 focus-within:ring-2 ring-blue-400">
          <User className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            required
            className="w-full outline-none text-gray-700"
          />
        </div>

        {/* Email */}
        <div className="flex items-center gap-3 border rounded-lg px-3 py-2 focus-within:ring-2 ring-blue-400">
          <Mail className="w-5 h-5 text-gray-400" />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full outline-none text-gray-700"
          />
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3 border rounded-lg px-3 py-2 focus-within:ring-2 ring-blue-400">
          <Phone className="w-5 h-5 text-gray-400" />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full outline-none text-gray-700"
          />
        </div>

        {/* Age */}
        <div className="flex items-center gap-3 border rounded-lg px-3 py-2 focus-within:ring-2 ring-blue-400">
          <User className="w-5 h-5 text-gray-400" />
          <input
            type="number"
            name="age"
            placeholder="Your Age"
            value={form.age}
            onChange={handleChange}
            required
            className="w-full outline-none text-gray-700"
            min={5}
          />
        </div>

        {/* Enrollment Date */}
        <div className="flex items-center gap-3 border rounded-lg px-3 py-2 focus-within:ring-2 ring-blue-400">
          <Calendar className="w-5 h-5 text-gray-400" />
          <input
            type="date"
            name="enrollmentDate"
            placeholder="Enrollment Date"
            value={form.enrollmentDate}
            onChange={handleChange}
            required
            className="w-full outline-none text-gray-700"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-4 w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg font-semibold transition"
        >
          Enroll Now
        </button>
      </form>
    </div>
  );
}
