
import { Link } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  GraduationCap,
 
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* School Info */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">
                <GraduationCap size={28} className="text-white" />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-wide">
                  RAYNOTT
                </h2>
                <p className="text-orange-400 text-xs font-semibold tracking-widest">
                  INTERNATIONAL SCHOOL
                </p>
              </div>
            </Link>

            <p className="text-slate-400 leading-7 text-sm">
              Inspiring young minds through quality education, innovative
              learning and holistic development. Building confident learners
              and future global leaders.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 mt-7">

              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-lg hover:bg-orange-500 hover:-translate-y-1 transition-all duration-300"
              >
                f
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-lg hover:bg-orange-500 hover:-translate-y-1 transition-all duration-300"
              >
                ◎
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-sm hover:bg-orange-500 hover:-translate-y-1 transition-all duration-300"
              >
                ▶
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>

            <div className="w-12 h-1 bg-orange-500 rounded-full mb-6"></div>

            <ul className="space-y-4 text-slate-400 text-sm">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Academics", "/academics"],
                ["Admissions", "/admissions"],
                ["Facilities", "/facilities"],
                ["Gallery", "/gallery"],
                ["Contact Us", "/contact"],
              ].map(([name, path]) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="flex items-center gap-2 hover:text-orange-400 hover:translate-x-1 transition-all duration-300"
                  >
                    <ArrowRight size={14} className="text-orange-500" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Programs */}
          <div>
            <h3 className="text-lg font-bold mb-6">Our Academics</h3>

            <div className="w-12 h-1 bg-orange-500 rounded-full mb-6"></div>

            <ul className="space-y-4 text-slate-400 text-sm">
              {[
                "Pre-Primary Education",
                "Primary School",
                "Middle School",
                "Secondary School",
                "Senior Secondary",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 hover:text-orange-400 transition-colors duration-300"
                >
                  <GraduationCap size={16} className="text-orange-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>

            <div className="w-12 h-1 bg-orange-500 rounded-full mb-6"></div>

            <div className="space-y-6 text-sm">

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <MapPin size={20} className="text-orange-400" />
                </div>

                <div>
                  <h4 className="font-semibold text-white">Our Location</h4>
                  <p className="text-slate-400 mt-1 leading-6">
                    Contact the school for campus address and directions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <Phone size={20} className="text-orange-400" />
                </div>

                <div>
                  <h4 className="font-semibold text-white">Phone</h4>
                  <Link
                    to="/contact"
                    className="text-slate-400 mt-1 inline-block hover:text-orange-400 transition-colors"
                  >
                    Contact our school
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <Mail size={20} className="text-orange-400" />
                </div>

                <div>
                  <h4 className="font-semibold text-white">Email</h4>
                  <Link
                    to="/contact"
                    className="text-slate-400 mt-1 inline-block hover:text-orange-400 transition-colors"
                  >
                    Send us a message
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-slate-500 text-sm text-center">
            © {new Date().getFullYear()} Raynott International School.
            All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-slate-400">
            <Link to="/" className="hover:text-orange-400 transition-colors">
              Home
            </Link>

            <Link to="/contact" className="hover:text-orange-400 transition-colors">
              Contact
            </Link>

            <Link to="/admissions" className="hover:text-orange-400 transition-colors">
              Apply Now
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
