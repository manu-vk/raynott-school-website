
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ArrowRight,
  GraduationCap,
  BookOpen,
  Users,
  Trophy,
  Lightbulb,
  X,
  User,
} from "lucide-react";

const Admissions = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    studentName: "",
    dateOfBirth: "",
    gender: "",
    classApplying: "",
    parentName: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!user || !token) {
      toast.info("Please login to submit an application.");
      navigate("/login");
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/admissions`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(
        `Admission submitted! Application Number: ${response.data.applicationNumber}`,
        { position: "top-right", autoClose: 8000 }
      );

      setForm({
        studentName: "",
        dateOfBirth: "",
        gender: "",
        classApplying: "",
        parentName: "",
        email: "",
        phone: "",
        address: "",
      });

      setShowForm(false);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    }
  };

  const benefits = [
    {
      icon: BookOpen,
      title: "Quality Education",
      description:
        "We provide excellent academic education with modern teaching methods to build a strong foundation.",
    },
    {
      icon: Users,
      title: "Expert Faculties",
      description:
        "Our experienced and dedicated teachers guide every student towards academic and personal success.",
    },
    {
      icon: Trophy,
      title: "Sports & Activities",
      description:
        "We encourage students to explore their talents through sports, arts, cultural events and activities.",
    },
    {
      icon: Lightbulb,
      title: "Modern Learning",
      description:
        "Smart classrooms and innovative learning experiences prepare students for a brighter future.",
    },
  ];

  return (
    <div className="w-full flex flex-col items-center">

      {/* Benefits Section */}
      <section className="w-full bg-slate-50 py-20 px-5">
        <div className="w-full max-w-6xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-14">
            <p className="text-orange-500 font-bold tracking-widest">
              WHY CHOOSE US?
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-violet-900 mt-3">
              Why Choose Raynott International School?
            </h2>

            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              We believe every child deserves the best education,
              opportunities and support to achieve their dreams.
            </p>
          </div>

          {/* Benefits Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group relative overflow-hidden bg-white p-8 rounded-2xl
                  border border-slate-100
                  shadow-lg shadow-violet-200/60
                  hover:-translate-y-3
                  hover:shadow-2xl hover:shadow-violet-400/50
                  hover:border-violet-300
                  transition-all duration-500 ease-out text-center"
                >
                  {/* Violet Blue Top Highlight */}
                  <div
                    className="absolute top-0 left-0 w-full h-1.5
                    bg-gradient-to-r from-violet-600 via-blue-500 to-violet-600
                    opacity-80 group-hover:opacity-100
                    transition-opacity duration-500"
                  ></div>

                  {/* Icon */}
                  <div
                    className="w-16 h-16 bg-orange-100 text-orange-500
                    rounded-2xl flex items-center justify-center mx-auto
                    group-hover:bg-violet-100
                    transition-colors duration-300"
                  >
                    <Icon
                      size={30}
                      className="group-hover:text-violet-700
                      group-hover:scale-110
                      transition-all duration-300"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-violet-900 mt-6">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-500 text-sm leading-7 mt-4">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Register CTA */}
      {!showForm && (
        <section className="w-full bg-white py-20 px-5">
          <div className="max-w-3xl mx-auto text-center">

            <GraduationCap
              size={45}
              className="mx-auto text-orange-500"
            />

            <h2 className="text-3xl md:text-4xl font-bold text-violet-900 mt-5">
              Give Your Child a Bright Future!
            </h2>

            <p className="text-slate-500 mt-4 leading-7">
              Take the first step towards a wonderful learning journey.
              Register now and our admission team will get in touch with you.
            </p>

            <button
              onClick={() => {
                setShowForm(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-9 inline-flex items-center justify-center gap-3
              bg-orange-500 hover:bg-orange-600 text-white font-bold
              px-12 py-5 rounded-full shadow-lg
              transition duration-300 hover:-translate-y-1"
            >
              Register Now
              <ArrowRight size={20} />
            </button>

          </div>
        </section>
      )}

      {/* Registration Form */}
      {showForm && (
        <section className="w-full bg-slate-50 py-16 px-5">
          <div className="w-full max-w-3xl mx-auto">

            {/* Form Heading */}
            <div className="text-center mb-10">
              <GraduationCap
                size={45}
                className="mx-auto text-orange-500"
              />

              <h2 className="text-3xl font-bold text-violet-900 mt-4">
                Admission Registration
              </h2>

              <p className="text-slate-500 mt-3">
                Fill in the details below to begin your admission process.
              </p>
            </div>

            {/* Form Card */}
            <div className="bg-white p-6 md:p-10 rounded-2xl shadow-xl shadow-violet-200/50 border border-slate-100 relative">

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-red-500 transition"
              >
                <X size={24} />
              </button>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Student Name */}
                <div>
                  <label className="block text-slate-700 font-semibold mb-2">
                    Student Name
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={form.studentName}
                    onChange={handleChange}
                    required
                    placeholder="Enter student name"
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </div>

                {/* Date of Birth and Gender */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={form.dateOfBirth}
                      onChange={handleChange}
                      required
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">
                      Gender
                    </label>
                    <select
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      required
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Class Applying */}
                <div>
                  <label className="block text-slate-700 font-semibold mb-2">
                    Class Applying For
                  </label>
                  <select
                    name="classApplying"
                    value={form.classApplying}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  >
                    <option value="">Select Class</option>
                    <option value="Pre-KG">Pre-KG</option>
                    <option value="LKG">LKG</option>
                    <option value="UKG">UKG</option>
                    <option value="Class 1">Class 1</option>
                    <option value="Class 2">Class 2</option>
                    <option value="Class 3">Class 3</option>
                    <option value="Class 4">Class 4</option>
                    <option value="Class 5">Class 5</option>
                    <option value="Class 6">Class 6</option>
                    <option value="Class 7">Class 7</option>
                    <option value="Class 8">Class 8</option>
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10</option>
                  </select>
                </div>

                {/* Parent Name */}
                <div>
                  <label className="block text-slate-700 font-semibold mb-2">
                    Parent / Guardian Name
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    value={form.parentName}
                    onChange={handleChange}
                    required
                    placeholder="Enter parent name"
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="example@gmail.com"
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="Enter phone number"
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-slate-700 font-semibold mb-2">
                    Address
                  </label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="Enter your full address"
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-3 shadow-lg transition duration-300 hover:-translate-y-1"
                >
                  Submit Application
                  <ArrowRight size={20} />
                </button>

              </form>
            </div>
          </div>
        </section>
      )}

    </div>
  );
};

export default Admissions;
