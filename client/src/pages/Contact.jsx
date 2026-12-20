import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageLayout from "../components/PageLayout";

const Contact = () => (
  <PageLayout
    title="Contact Us"
    subtitle="We Would Love to Hear From You"
  >
    <div className="grid md:grid-cols-2 gap-10">
      <div>
        <h2 className="text-3xl font-bold text-violet-800">
          Get in Touch
        </h2>

        <p className="text-slate-600 mt-5 leading-8">
          Have questions about admissions or our academic programmes?
          Contact our school team for more information.
        </p>

        <p className="mt-6 font-semibold">Email: info@raynott.edu</p>
        <p className="mt-3 font-semibold">Phone: +91 XXXXX XXXXX</p>

        <Link
          to="/admissions"
          className="inline-flex gap-2 mt-7 text-orange-600 font-bold"
        >
          Admission Enquiry <ArrowRight size={18} />
        </Link>
      </div>

      <div className="bg-slate-50 rounded-2xl p-8">
        <h3 className="text-xl font-bold text-violet-800">
          School Enquiry
        </h3>

        <p className="text-slate-500 mt-3">
          Please visit our admissions page to submit an enquiry.
        </p>

        <Link
          to="/admissions"
          className="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg mt-6"
        >
          Enquire Now
        </Link>
      </div>
    </div>
  </PageLayout>
);

export default Contact;