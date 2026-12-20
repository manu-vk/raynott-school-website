import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  FileText,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import PageLayout from "../components/PageLayout";

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applicationsError, setApplicationsError] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!user || !token) {
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/auth/profile`,
          config
        );

        if (!active) return;
        setProfile(response.data.user);

        try {
          const applicationsResponse = await axios.get(
            `${import.meta.env.VITE_API_URL}/admissions/my-applications`,
            config
          );

          if (active) {
            setApplications(applicationsResponse.data.admissions);
          }
        } catch (error) {
          if (active) {
            setApplicationsError(true);
            toast.error("Unable to load applications");
          }
        }
      } catch (error) {
        if (active) {
          toast.error("Unable to load profile. Please login again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProfile();

    return () => {
      active = false;
    };
  }, [user]);

  if (loading) {
    return <div className="text-center py-20">Loading profile...</div>;
  }

  if (!profile) {
    return (
      <div className="text-center py-20">
        <p>Please login to view your profile.</p>
        <Link to="/login" className="text-violet-700 font-semibold">
          Go to Login
        </Link>
      </div>
    );
  }

  const details = [
    { label: "Parent / Guardian Name", value: profile.parentName, icon: UserRound },
    { label: "Email Address", value: profile.email, icon: Mail },
    { label: "Phone Number", value: profile.phone, icon: Phone },
    {
      label: "Member Since",
      value: profile.createdAt
        ? new Date(profile.createdAt).toLocaleDateString("en-IN")
        : "N/A",
      icon: CalendarDays,
    },
  ];

  return (
    <PageLayout
      title="My Profile"
      subtitle="View your parent account and admission applications."
    >
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-violet-100 text-violet-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserRound size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              {profile.parentName}
            </h2>
            <p className="text-gray-500">Parent / Guardian Account</p>
          </div>

          <div className="space-y-5">
            {details.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                >
                  <Icon size={23} className="text-violet-700 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className="font-semibold text-gray-900 break-words">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-violet-900 mb-5">
            <FileText className="text-orange-500" size={26} />
            My Applications
          </h2>

          {applicationsError ? (
            <p className="text-red-600">Unable to load applications. Please try again.</p>
          ) : applications.length === 0 ? (
            <div>
              <p className="text-gray-500">No applications found.</p>
              <Link
                to="/admissions"
                className="inline-block mt-3 text-violet-700 font-semibold"
              >
                Go to Admissions
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((application) => (
                <div
                  key={application._id}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-2"
                >
                  <p className="font-bold text-lg text-violet-900">
                    {application.studentName}
                  </p>
                  <p className="text-sm text-gray-700 break-all">
                    Application Number: <strong>{application.applicationNumber}</strong>
                  </p>
                  <p className="text-sm text-gray-700">
                    Class: {application.classApplying}
                  </p>
                  <p className="text-sm text-gray-700">
                    Applied On:{" "}
                    {new Date(application.createdAt).toLocaleDateString("en-IN")}
                  </p>
                  <p className="text-sm font-semibold text-gray-700">
                    Status:{" "}
                    <span
                      className={
                        application.status === "Approved"
                          ? "text-green-700"
                          : application.status === "Rejected"
                          ? "text-red-700"
                          : "text-amber-700"
                      }
                    >
                      {application.status}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default Profile;