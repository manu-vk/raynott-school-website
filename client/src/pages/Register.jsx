
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { UserRound, Mail, Phone, Lock } from "lucide-react";
import PageLayout from "../components/PageLayout";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    parentName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/register`,
        form
      );

      toast.success(response.data.message);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout
      title="Parent Registration"
      subtitle="Create your parent account to access school services."
    >
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
          Create Account
        </h2>
        <p className="text-gray-500 text-center mb-7">
          Register as a parent or guardian.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {[
            { name: "parentName", label: "Parent / Guardian Name", icon: UserRound, type: "text" },
            { name: "email", label: "Email Address", icon: Mail, type: "email" },
            { name: "phone", label: "Phone Number", icon: Phone, type: "tel" },
            { name: "password", label: "Password", icon: Lock, type: "password" },
          ].map((field) => {
            const Icon = field.icon;

            return (
              <div key={field.name}>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {field.label}
                </label>
                <div className="relative">
                  <Icon
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    required
                    minLength={field.name === "password" ? 6 : undefined}
                    placeholder={`Enter ${field.label}`}
                    className="w-full border border-gray-300 rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              </div>
            );
          })}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-violet-700 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </PageLayout>
  );
};

export default Register;
