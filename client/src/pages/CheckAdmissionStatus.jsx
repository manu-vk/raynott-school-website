
import { useState } from "react";
import axios from "axios";
import { Search, CheckCircle, Clock, XCircle } from "lucide-react";
import PageLayout from "../components/PageLayout";

const CheckAdmissionStatus = () => {
  const [applicationNumber, setApplicationNumber] = useState("");
  const [admission, setAdmission] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!applicationNumber.trim()) {
      setError("Please enter your Application Number.");
      return;
    }

    setLoading(true);
    setError("");
    setAdmission(null);

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/admissions/status/${applicationNumber.trim().toUpperCase()}`
      );

      setAdmission(response.data.admission);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to check application status."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout
      title="Check Admission Status"
      subtitle="Track your admission application using your application number."
    >
      <div className="max-w-xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
          <div className="text-center mb-7">
            <div className="w-16 h-16 bg-violet-100 text-violet-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={30} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Application Tracking
            </h2>
            <p className="text-gray-500 mt-2">
              Enter the application number received after submitting your form.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={applicationNumber}
              onChange={(e) => setApplicationNumber(e.target.value)}
              placeholder="Example: RAY2026A1B2C3D4"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
            >
              {loading ? "Checking..." : "Check Status"}
            </button>
          </form>

          {error && (
            <p className="mt-5 text-center text-red-600 bg-red-50 p-3 rounded-lg">
              {error}
            </p>
          )}

          {admission && (
            <div className="mt-7 border border-gray-200 rounded-xl p-5">
              <div className="flex justify-between items-center gap-3 mb-5">
                <h3 className="font-bold text-lg text-gray-900">
                  Application Details
                </h3>

                <span
                  className={`text-sm font-semibold px-3 py-1 rounded-full ${
                    admission.status === "Approved"
                      ? "bg-green-100 text-green-700"
                      : admission.status === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {admission.status}
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <p>
                  <span className="text-gray-500">Application Number:</span>
                  <br />
                  <strong>{admission.applicationNumber}</strong>
                </p>
                <p>
                  <span className="text-gray-500">Student Name:</span>
                  <br />
                  <strong>{admission.studentName}</strong>
                </p>
                <p>
                  <span className="text-gray-500">Class Applying:</span>
                  <br />
                  <strong>{admission.classApplying}</strong>
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm text-gray-600">
                {admission.status === "Approved" ? (
                  <CheckCircle className="text-green-600" size={20} />
                ) : admission.status === "Rejected" ? (
                  <XCircle className="text-red-600" size={20} />
                ) : (
                  <Clock className="text-yellow-600" size={20} />
                )}
                <span>
                  {admission.status === "Pending"
                    ? "Your application is under review."
                    : admission.status === "Approved"
                    ? "Your application has been approved."
                    : "Your application has been rejected."}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default CheckAdmissionStatus;
