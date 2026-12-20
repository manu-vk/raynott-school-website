
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { UserRound, Mail, Phone, CalendarDays } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import PageLayout from "../components/PageLayout";

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/auth/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setProfile(response.data.user);
      } catch (error) {
        toast.error("Unable to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <div className="text-center py-20">Loading profile...</div>;
  }

  if (!profile) {
    return <div className="text-center py-20">Please login to view your profile.</div>;
  }

  const details = [
    { label: "Parent / Guardian Name", value: profile.parentName, icon: UserRound },
    { label: "Email Address", value: profile.email, icon: Mail },
    { label: "Phone Number", value: profile.phone, icon: Phone },
    {
      label: "Member Since",
      value: profile.createdAt
        ? new Date(profile.createdAt).toLocaleDateString()
        : "N/A",
      icon: CalendarDays,
    },
  ];

  return (
    <PageLayout
      title="My Profile"
      subtitle="Manage and view your parent account details."
    >
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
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
                <div className="text-violet-700">
                  <Icon size={23} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <p className="font-semibold text-gray-900">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageLayout>
  );
};

export default Profile;
