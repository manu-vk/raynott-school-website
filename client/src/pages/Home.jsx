
import { Link } from "react-router-dom";
import {
    BookOpen,
    Trophy,
    Users,
    Microscope,
    ArrowRight,
    GraduationCap,
    Music,
    Bus,
} from "lucide-react";

const Home = () => {
    const features = [
        {
            icon: <BookOpen size={30} />,
            title: "Quality Education",
            desc: "Building strong academic foundations through innovative learning.",
        },
        {
            icon: <Users size={30} />,
            title: "Expert Teachers",
            desc: "Experienced educators dedicated to every student's success.",
        },
        {
            icon: <Trophy size={30} />,
            title: "Sports & Activities",
            desc: "Encouraging teamwork, confidence and leadership.",
        },
        {
            icon: <Microscope size={30} />,
            title: "Modern Learning",
            desc: "Technology-enabled classrooms and practical education.",
        },
    ];

    const programs = [
        { title: "Pre-Primary", desc: "A joyful beginning to lifelong learning." },
        { title: "Primary School", desc: "Developing essential skills and creativity." },
        { title: "Middle School", desc: "Encouraging exploration and discovery." },
        { title: "Senior School", desc: "Preparing students for future success." },
    ];

    const facilities = [
        {
            icon: <Microscope size={42} />,
            title: "Science Labs",
            desc: "Learning through experiments and discovery.",
        },
        {
            icon: <Trophy size={42} />,
            title: "Sports Facilities",
            desc: "Promoting physical fitness and teamwork.",
        },
        {
            icon: <Music size={42} />,
            title: "Arts & Culture",
            desc: "Encouraging creativity and self-expression.",
        },
    ];

    return (
        <main>

            {/* Hero Section */}
            <section className="relative min-h-[620px] flex items-center justify-center text-center overflow-hidden">

                <div
                    className="absolute inset-0 bg-cover bg-center scale-105"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1800')",
                    }}
                />

                <div className="absolute inset-0 bg-black/60" />
                {/* Bottom Fog Effect */}
                <div className="absolute bottom-0 left-0 w-full h-30 z-[5]
          bg-gradient-to-t from-white via-white/60 to-transparent"
                ></div>

                <div className="relative z-10 px-5 py-24 max-w-5xl mx-auto animate-page-title">

                    <span className="inline-block bg-orange-500 text-white px-6 py-3 rounded-full text-sm font-bold mb-6 shadow-lg">
                        Admissions Open 2027–28
                    </span>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
                        RAYNOTT
                        <span className="text-orange-400"> INTERNATIONAL</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-white font-semibold mt-5">
                        Inspiring Young Minds. Building Global Leaders.
                    </p>

                    <Link
                        to="/admissions"
                        className="inline-flex mt-10 bg-orange-500 hover:bg-white hover:text-orange-600 text-white px-9 py-4 rounded-full font-bold shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                        Register Now <ArrowRight size={20} className="ml-2" />
                    </Link>

                </div>
            </section>

            {/* Welcome Section */}
            <section className="relative -mt-1 pt-24 pb-20 px-6 bg-white">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                    <div className="animate-page-title">
                        <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">
                            Welcome to Raynott
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-violet-800 mt-3 leading-tight">
                            Education That Inspires Excellence
                        </h2>

                        <p className="text-slate-600 mt-6 leading-8">
                            Raynott International School is committed to providing quality
                            education through innovative teaching methodologies, modern
                            infrastructure and holistic development programmes.
                        </p>

                        <p className="text-slate-600 mt-4 leading-8">
                            We nurture confident, responsible, creative and independent
                            learners who are prepared to meet the challenges of tomorrow.
                        </p>

                        <Link
                            to="/about"
                            className="inline-flex items-center gap-2 text-orange-600 font-bold mt-7 hover:gap-4 transition-all duration-300"
                        >
                            Discover More <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="overflow-hidden rounded-3xl shadow-xl group">
                        <img
                            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900"
                            alt="Students learning in classroom"
                            className="w-full h-[380px] object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                    </div>

                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-gradient-to-br from-violet-50 to-orange-50 py-20 px-6">
                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12 animate-page-title">
                        <span className="text-orange-500 font-bold uppercase text-sm tracking-widest">
                            Why Choose Us
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-violet-800 mt-3">
                            A Better Way to Learn
                        </h2>

                        <div className="w-20 h-1.5 bg-orange-500 rounded-full mx-auto mt-5"></div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((item, index) => (
                            <div
                                key={index}
                                style={{ animationDelay: `${index * 150}ms` }}
                                className="animate-card-entry"
                            >
                                <div className="group relative overflow-hidden h-full
                  bg-gradient-to-br from-orange-500 to-orange-600
                  p-8 rounded-2xl border border-orange-400
                  shadow-lg shadow-orange-200
                  hover:shadow-2xl hover:shadow-orange-400/50
                  hover:-translate-y-3
                  transition-all duration-500 ease-out">

                                    <div className="absolute top-0 left-0 w-full h-1.5 bg-white/50"></div>

                                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-white group-hover:bg-white/30 transition-colors duration-300">
                                        <span className="group-hover:scale-110 transition-transform duration-300">
                                            {item.icon}
                                        </span>
                                    </div>

                                    <h3 className="font-bold text-xl mt-6 text-white">
                                        {item.title}
                                    </h3>

                                    <p className="text-orange-50 mt-3 leading-7">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* Academic Programs */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12 animate-page-title">
                        <span className="text-orange-500 font-bold uppercase text-sm tracking-widest">
                            Our Academics
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-violet-800 mt-3">
                            Learning for Every Stage
                        </h2>

                        <div className="w-20 h-1.5 bg-orange-500 rounded-full mx-auto mt-5"></div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {programs.map((program, index) => (
                            <div
                                key={index}
                                style={{ animationDelay: `${index * 150}ms` }}
                                className="animate-card-entry"
                            >
                                <div className="group relative overflow-hidden h-full
                  bg-gradient-to-br from-orange-500 to-orange-600
                  rounded-2xl p-7 border border-orange-400
                  shadow-lg shadow-orange-200
                  hover:-translate-y-3 hover:shadow-2xl hover:shadow-orange-400/50
                  transition-all duration-500">

                                    <div className="absolute top-0 left-0 w-full h-1.5 bg-white/50"></div>

                                    <GraduationCap
                                        size={40}
                                        className="text-white group-hover:scale-110 transition-transform duration-300"
                                    />

                                    <h3 className="font-bold text-xl mt-5 text-white">
                                        {program.title}
                                    </h3>

                                    <p className="text-orange-50 mt-3 leading-7">
                                        {program.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* Facilities */}
            <section className="bg-violet-900 text-white py-20 px-6">
                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12 animate-page-title">
                        <span className="text-orange-300 font-semibold uppercase text-sm tracking-widest">
                            Beyond Academics
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold mt-3">
                            More Than Just a Classroom
                        </h2>

                        <div className="w-20 h-1.5 bg-orange-400 rounded-full mx-auto mt-5"></div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {facilities.map((item, index) => (
                            <div
                                key={index}
                                style={{ animationDelay: `${index * 150}ms` }}
                                className="animate-card-entry"
                            >
                                <div className="group text-center bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-9 h-full hover:bg-orange-500 hover:-translate-y-3 hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-500">

                                    <div className="flex justify-center text-orange-300 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                                        {item.icon}
                                    </div>

                                    <h3 className="font-bold text-xl mt-5 text-white">
                                        {item.title}
                                    </h3>

                                    <p className="text-violet-100 group-hover:text-white mt-3 leading-7">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* Admission CTA */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-10 md:p-16 text-center text-white shadow-xl shadow-orange-200 hover:shadow-2xl transition-shadow duration-500">

                    <h2 className="text-3xl md:text-4xl font-extrabold">
                        Give Your Child a Bright Future!
                    </h2>

                    <p className="mt-5 text-orange-50">
                        Take the first step towards an inspiring learning journey.
                    </p>

                    <Link
                        to="/admissions"
                        className="inline-flex items-center gap-2 mt-8 bg-white text-orange-600 px-8 py-4 rounded-full font-bold hover:bg-violet-900 hover:text-white hover:-translate-y-1 transition-all duration-300"
                    >
                        Start Your Admission <ArrowRight size={19} />
                    </Link>

                </div>
            </section>

        </main>
    );
};

export default Home;
