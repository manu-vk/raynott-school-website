
import { Eye, Target } from "lucide-react";
import PageLayout from "../components/PageLayout";

const About = () => {
  const aboutItems = [
    {
      icon: Eye,
      title: "Our Vision",
      desc: "To create an inspiring environment where every student develops knowledge, confidence and leadership.",
    },
    {
      icon: Target,
      title: "Our Mission",
      desc: "To deliver meaningful education through excellence, innovation, character and technology.",
    },
  ];

  return (
    <PageLayout
      title="Discover Raynott"
      subtitle="Building Knowledge, Character and Confidence"
    >
      {/* Who We Are Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center">

        <div>
          <p className="text-orange-500 font-bold tracking-widest">
            ABOUT OUR SCHOOL
          </p>

          <h2 className="text-3xl font-bold text-violet-800 mt-3">
            Who We Are
          </h2>

          <p className="text-slate-600 leading-8 mt-5">
            Raynott International School is committed to quality education
            through innovative teaching, modern infrastructure and holistic
            development. We nurture confident, creative and responsible learners.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-lg shadow-violet-200/60">
          <img
            className="rounded-2xl h-72 w-full object-cover hover:scale-105 transition-transform duration-500"
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900"
            alt="Students learning"
          />
        </div>

      </div>

      {/* Vision & Mission Section */}
      <div className="mt-16">

        <div className="text-center mb-10">
          <p className="text-orange-500 font-bold tracking-widest">
            OUR PURPOSE
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-violet-900 mt-3">
            Our Vision & Mission
          </h2>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Our values guide everything we do to create a better learning
            experience and a brighter future for every student.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7">

          {aboutItems.map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={i}
                className="group relative overflow-hidden p-8 bg-white rounded-2xl
                border border-slate-100
                shadow-lg shadow-violet-200/60
                hover:-translate-y-3
                hover:shadow-2xl hover:shadow-violet-400/50
                hover:border-violet-300
                transition-all duration-500 ease-out"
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
                  className="w-16 h-16 rounded-2xl bg-orange-100
                  flex items-center justify-center
                  group-hover:bg-violet-100
                  transition-colors duration-300"
                >
                  <Icon
                    size={35}
                    className="text-orange-500
                    group-hover:text-violet-700
                    group-hover:scale-110
                    transition-all duration-300"
                  />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-violet-800 mt-5">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mt-3 leading-7">
                  {item.desc}
                </p>

              </div>
            );
          })}

        </div>
      </div>

    </PageLayout>
  );
};

export default About;
