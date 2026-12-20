
import { BookOpen } from "lucide-react";

function PageLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-orange-50">

      <section className="relative overflow-hidden py-24 px-5 text-center">
        <div className="absolute top-0 left-10 w-64 h-64 bg-violet-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-orange-400/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 animate-page-title">
          <p className="text-orange-500 font-bold tracking-[5px] uppercase mb-4">
            Raynott International School
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold text-violet-900">
            {title}
          </h1>

          <p className="text-slate-600 text-lg md:text-xl mt-5">
            {subtitle}
          </p>

          <div className="w-24 h-1.5 bg-orange-500 rounded-full mx-auto mt-7"></div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pb-24">
        {children}
      </section>
    </div>
  );
}

function Academics() {
  const stages = [
    "Pre-Primary",
    "Primary School",
    "Middle School",
    "Secondary School",
    "Higher Secondary",
    "Senior Secondary",
  ];

  return (
    <PageLayout
      title="Academic Excellence"
      subtitle="Learning for Every Stage of Life"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {stages.map((stage, i) => (
          <div
            key={i}
            style={{ animationDelay: `${i * 150}ms` }}
            className="animate-card-entry"
          >
            <div className="group relative overflow-hidden
              bg-gradient-to-br from-orange-500 to-orange-600
              p-8 rounded-2xl border border-orange-400
              shadow-lg shadow-orange-200
              hover:shadow-2xl hover:shadow-orange-400/50
              hover:-translate-y-3
              transition-all duration-500 ease-out">

              <div className="absolute top-0 left-0 w-full h-1.5
                bg-white/50 opacity-70
                group-hover:opacity-100 transition-opacity duration-300">
              </div>

              <div className="w-16 h-16 bg-white/20 rounded-2xl
                flex items-center justify-center
                group-hover:bg-white/30 transition-colors duration-300">

                <BookOpen
                  size={35}
                  className="text-white group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <h3 className="text-xl font-bold text-white mt-5">
                {stage}
              </h3>

              <p className="text-orange-50 mt-3 leading-7">
                Encouraging curiosity, creativity and academic development
                through meaningful learning.
              </p>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}

export default Academics;
