"use client";

import React, { useState } from "react";
import { apiRequest } from "@/app/authservice/page";
import {
  Megaphone,
  TrendingUp,
  Award,
  Users,
  BookOpen,
  Clock,
  Activity,
} from "lucide-react";

// Courses data
const courses = [
  { title: "Child Protection Fundamentals", desc: "Learn the basics of child protection and safety", duration: "4 weeks", level: "Beginner", modules: 12 },
  { title: "Good Touch Bad Touch Training", desc: "Essential child safety education for parents and teachers", duration: "2 weeks", level: "All Levels", modules: 8 },
  { title: "Women Empowerment & Rights", desc: "Understanding legal rights and support systems", duration: "3 weeks", level: "Intermediate", modules: 10 },
  { title: "Child Psychology & Development", desc: "Understanding child behavior and development stages", duration: "5 weeks", level: "Advanced", modules: 15 },
];

// Why choose section
const whyChoose = [
  { icon: Megaphone, title: "Awareness Campaigns", desc: "Promote child safety & empowerment", bgFrom: "from-orange-400", bgTo: "to-red-500", color: "text-white" },
  { icon: TrendingUp, title: "Career Growth", desc: "Advance your professional journey", bgFrom: "from-teal-400", bgTo: "to-green-500", color: "text-white" },
  { icon: Award, title: "Certificates", desc: "Earn certificates upon course completion", bgFrom: "from-blue-400", bgTo: "to-indigo-500", color: "text-white" },
  { icon: Users, title: "Community Support", desc: "Connect with fellow learners & mentors", bgFrom: "from-green-400", bgTo: "to-emerald-600", color: "text-white" },
];

export default function ElearningPage() {
  const [formData, setFormData] = useState({
    coursename: "",
    sname: "",
    fname: "",
    cinc: "",
    whatsapp: "",
    email: "",
    address: "",
    duration: "",
    level: "Beginner",
    modules: "05",
  });
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (e) => {
    let { name, value } = e.target;

    // Mapping of courses to durations
    const courseDurations = {
      "Child Protection Fundamentals": "4 weeks",
      "Good Touch Bad Touch Training": "2 weeks",
      "Women Empowerment & Rights": "3 weeks",
      "Child Psychology & Development": "5 weeks",
    };

    // Auto-add dash for CNIC: 12345-1234567-1
    if (name === "cinc") {
      value = value.replace(/\D/g, "");
      if (value.length > 5 && value.length <= 12) value = value.replace(/^(\d{5})(\d+)/, "$1-$2");
      if (value.length > 12) value = value.replace(/^(\d{5})-(\d{7})(\d+)/, "$1-$2-$3");
      if (value.length > 15) value = value.slice(0, 15);
    }

    // Auto-add dash for WhatsApp: 923001234567 -> 92-300-1234567
    if (name === "whatsapp") {
      value = value.replace(/\D/g, "");
      if (value.length > 2 && value.length <= 5) value = value.replace(/^(\d{2})(\d+)/, "$1-$2");
      if (value.length > 5 && value.length <= 12) value = value.replace(/^(\d{2})-(\d{3})(\d+)/, "$1-$2-$3");
      if (value.length > 12) value = value.slice(0, 12);
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitMessage("");

    try {
      await apiRequest("/enrollments", { method: "POST", data: formData, includeAuth: true });
      setSubmitMessage("Enrollment submitted successfully!");
      setFormData({ coursename: "", sname: "", fname: "", cinc: "", whatsapp: "", email: "", address: "", duration: "", level: "Beginner", modules: "05" });
    } catch (err) {
      console.error("Enrollment error:", err);
      setSubmitMessage("Failed to submit enrollment.");
    }
  };

  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-12 text-center px-4">
        <h1 className="text-4xl font-bold text-white">Build Your Skills</h1>
        <p className="text-white text-lg mt-2">
          Online courses and training programs for child protection professionals
        </p>
      </section>

      {/* Why Choose Section */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">
          Why Choose Our e-Learning Platform?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {whyChoose.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl flex flex-col items-center text-center gap-4 sticky top-20`}
              >
                <div
                  className={`rounded-full w-16 h-16 flex items-center justify-center bg-gradient-to-br ${item.bgFrom} ${item.bgTo}`}
                >
                  <Icon className={`w-8 h-8 ${item.color}`} />
                </div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">Available Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => {
            // Assign gradient per course
            let bgGradient = "";
            if (idx === 0) bgGradient = "bg-gradient-to-br from-white to-sky-300";
            else if (idx === 1) bgGradient = "bg-gradient-to-br from-white to-green-300";
            else if (idx === 2) bgGradient = "bg-gradient-to-br from-white to-pink-200";
            else if (idx === 3) bgGradient = "bg-gradient-to-br from-white to-yellow-200";

            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl flex flex-col gap-3 sticky top-28 shadow ${bgGradient}`}
              >
                <h3 className="font-bold text-lg text-gray-800">{course.title}</h3>
                <p className="text-gray-700 text-sm">{course.desc}</p>
                <div className="flex flex-col gap-1 mt-2 text-gray-700 text-sm">
                  <p><Clock className="inline w-4 h-4 mr-1 text-blue-500" /> Duration: {course.duration}</p>
                  <p><Activity className="inline w-4 h-4 mr-1 text-purple-500" /> Level: {course.level}</p>
                  <p><BookOpen className="inline w-4 h-4 mr-1 text-green-500" /> Modules: {course.modules}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>



      {/* Enrollment Form */}
<section className="py-12 max-w-2xl mx-auto px-4 bg-white rounded-lg shadow-md mt-12">
  <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Enrollment Form</h2>
  <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
    
    {/* Course Name */}
    <label className="flex flex-row sm:flex-row items-center gap-2">
      <BookOpen className="text-blue-600 w-5 h-5" /> Course Name
      <select
        name="coursename"
        value={formData.coursename}
        onChange={(e) => {
          const selectedCourse = e.target.value;
          setFormData((prev) => ({
            ...prev,
            coursename: selectedCourse,
            duration: courseDurations[selectedCourse] || "",
          }));
        }}
        required
        className="p-2 border rounded-md w-full"
      >
        <option value="">Select a course</option>
        {Object.keys(courseDurations).map((course, idx) => (
          <option key={idx} value={course}>{course}</option>
        ))}
      </select>
    </label>

    {/* Student Name */}
    <label className="flex flex-row sm:flex-row items-center gap-2">
      <Users className="text-green-600 w-5 h-5" /> Student Name
      <input type="text" name="sname" value={formData.sname} onChange={handleChange} required className="p-2 border rounded-md w-full" />
    </label>

    {/* Father Name */}
    <label className="flex flex-row sm:flex-row items-center gap-2">
      <Users className="text-purple-600 w-5 h-5" /> Father Name
      <input type="text" name="fname" value={formData.fname} onChange={handleChange} required className="p-2 border rounded-md w-full" />
    </label>

    {/* CNIC */}
    <label className="flex flex-row sm:flex-row items-center gap-2">
      <Award className="text-red-600 w-5 h-5" /> CNIC
      <input type="text" name="cinc" value={formData.cinc} onChange={handleChange} required pattern="\d{5}-\d{7}-\d{1}" placeholder="12345-1234567-1" className="p-2 border rounded-md w-full" />
    </label>

    {/* WhatsApp */}
    <label className="flex flex-row sm:flex-row items-center gap-2">
      <Megaphone className="text-teal-600 w-5 h-5" /> WhatsApp
      <input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleChange} required pattern="\d{2}-\d{3}-\d{7}" placeholder="92-300-1234567" className="p-2 border rounded-md w-full" />
    </label>

    {/* Email */}
    <label className="flex flex-row sm:flex-row items-center gap-2">
      <Megaphone className="text-orange-600 w-5 h-5" /> Email
      <input type="email" name="email" value={formData.email} onChange={handleChange} required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$" placeholder="example@mail.com" className="p-2 border rounded-md w-full" />
    </label>

    {/* Address */}
    <label className="flex flex-row sm:flex-row items-center gap-2">
      <Users className="text-gray-600 w-5 h-5" /> Address
      <input type="text" name="address" value={formData.address} onChange={handleChange} required className="p-2 border rounded-md w-full" />
    </label>

    {/* Duration (auto-filled) */}
    <label className="flex flex-row sm:flex-row items-center gap-2">
      <Clock className="text-blue-500 w-5 h-5" /> Duration
      <input type="text" name="duration" value={formData.duration} readOnly className="p-2 border rounded-md w-full bg-gray-100" />
    </label>

          <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
            Submit
          </button>
          {submitMessage && <p className="text-center text-green-600 mt-2">{submitMessage}</p>}
        </form>
      </section>
    </div>
  );
}
