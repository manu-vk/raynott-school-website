
import {
  Trophy,
  FlaskConical,
  Library,
  Bus,
  Music
} from "lucide-react";

import PageLayout from "../components/PageLayout";

const facilities = [
  {
    icon: Library,
    title: "Modern Library",
    desc: "A peaceful learning space with a wide collection of books, journals, and digital resources."
  },
  {
    icon: FlaskConical,
    title: "Science Laboratories",
    desc: "Well-equipped laboratories that encourage practical learning and scientific exploration."
  },
  {
    icon: Bus,
    title: "Transportation",
    desc: "Safe and reliable transportation facilities for students with comfortable school buses."
  },
  {
    icon: Trophy,
    title: "Sports Facilities",
    desc: "Excellent sports facilities to encourage physical fitness, teamwork, and healthy competition."
  },
  {
    icon: Music,
    title: "Arts & Music",
    desc: "Creative spaces where students can explore music, arts, dance, and their individual talents."
  }
];

const Facilities = () => {
  return (
    <PageLayout
      title="Our Facilities"
      subtitle="Creating the perfect environment for learning, creativity, and growth."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {facilities.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="group relative overflow-hidden p-8 bg-white rounded-2xl
            border border-slate-100
            shadow-lg shadow-violet-200/60
            hover:-translate-y-3
            hover:shadow-2xl hover:shadow-violet-400/50
            hover:border-violet-300
            transition-all duration-500 ease-out"
          >
            {/* Violet Blue Top Highlight */}
            <div className="absolute top-0 left-0 w-full h-1.5
              bg-gradient-to-r from-violet-600 via-blue-500 to-violet-600
              opacity-80 group-hover:opacity-100
              transition-opacity duration-500"
            ></div>

            {/* Icon */}
            <div className="w-16 h-16 rounded-xl bg-orange-50
              flex items-center justify-center
              group-hover:bg-violet-100
              transition-colors duration-300"
            >
              <Icon
                size={36}
                className="text-orange-500 group-hover:text-violet-700
                group-hover:scale-110
                transition-all duration-300"
              />
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-violet-800 mt-5">
              {title}
            </h3>

            {/* Description */}
            <p className="text-slate-600 mt-3 leading-7">
              {desc}
            </p>

          </div>
        ))}

      </div>
    </PageLayout>
  );
};

export default Facilities;
