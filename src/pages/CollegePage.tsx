import React from "react";
import { useParams, Link } from "react-router-dom";
import { CollegeHeader, COLLEGE_NAV_ITEMS } from "@/components/CollegeHeader";
import { CollegeFooter } from "@/components/CollegeFooter";
import { ArrowLeft, CheckCircle2, Download, ExternalLink, Mail, Phone } from "lucide-react";

const PAGE_DETAILS: Record<string, { title: string; subtitle: string; content: React.ReactNode }> = {
  "about-us": {
    title: "About Project College",
    subtitle: "Established in 1998, fostering excellence in engineering, sciences, and management.",
    content: (
      <div className="space-y-6 text-slate-700">
        <p className="text-base leading-relaxed">
          Project College is committed to delivering quality education through world-class faculty, modern research laboratories, and strong industry partnerships. We empower students with critical thinking, technical innovation, and ethical leadership.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
            <h4 className="font-bold text-slate-900 mb-1">NAAC Grade A+</h4>
            <p className="text-xs text-slate-600">Accredited by National Assessment & Accreditation Council</p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
            <h4 className="font-bold text-slate-900 mb-1">NIRF Top 50</h4>
            <p className="text-xs text-slate-600">Ranked consistently among premier institutions</p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
            <h4 className="font-bold text-slate-900 mb-1">AICTE Approved</h4>
            <p className="text-xs text-slate-600">All technical & professional programs certified</p>
          </div>
        </div>
      </div>
    ),
  },
  library: {
    title: "Central Digital Library",
    subtitle: "Over 85,000+ volumes, IEEE/Scopus digital journals, and 24x7 study zones.",
    content: (
      <div className="space-y-4 text-slate-700 text-sm">
        <p>The Central Library houses reference books, rare manuscripts, research journals, and 120 high-speed computers for digital catalog research.</p>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
          <li>Access to DELNET, IEEE Xplore, and Springer Nature.</li>
          <li>RFID automated issue and return system.</li>
          <li>Quiet air-conditioned reading halls seating 450+ scholars.</li>
        </ul>
      </div>
    ),
  },
  campus: {
    title: "Campus & Infrastructure",
    subtitle: "A sprawling 45-acre green campus equipped with modern facilities.",
    content: (
      <div className="space-y-4 text-slate-700 text-sm">
        <p>Located in the educational corridor, our campus features smart lecture halls, advanced computer centers, sports arenas, and botanical gardens.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          <div className="p-3 bg-slate-50 rounded-lg border text-center font-semibold text-slate-800">45-Acre Campus</div>
          <div className="p-3 bg-slate-50 rounded-lg border text-center font-semibold text-slate-800">High-Speed Wi-Fi</div>
          <div className="p-3 bg-slate-50 rounded-lg border text-center font-semibold text-slate-800">Auditorium (1,200 seats)</div>
          <div className="p-3 bg-slate-50 rounded-lg border text-center font-semibold text-slate-800">Solar Powered</div>
        </div>
      </div>
    ),
  },
  hostel: {
    title: "Hostel & Residential Facilities",
    subtitle: "Comfortable, safe, and hygienic living arrangements for boys and girls.",
    content: (
      <div className="space-y-4 text-slate-700 text-sm">
        <p>Separate multi-storey hostel buildings with 24/7 CCTV surveillance, biometric security, RO drinking water, and nutritious vegetarian/non-vegetarian mess meals.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border bg-slate-50">
            <h4 className="font-bold text-slate-900 mb-2">Boys Hostel (Block A & B)</h4>
            <p className="text-xs text-slate-600">Capacity: 600 beds. Single, double & triple occupancy with indoor games room.</p>
          </div>
          <div className="p-4 rounded-xl border bg-slate-50">
            <h4 className="font-bold text-slate-900 mb-2">Girls Hostel (Block C & D)</h4>
            <p className="text-xs text-slate-600">Capacity: 500 beds. Dedicated female wardens and 24-hour medical on-call.</p>
          </div>
        </div>
      </div>
    ),
  },
  syllabus: {
    title: "Academic Syllabus & Curriculum",
    subtitle: "Latest updated semester-wise syllabus, examination rules, and credit schemes.",
    content: (
      <div className="space-y-4 text-slate-700 text-sm">
        <p>Download program-specific syllabi updated under NEP guidelines and Choice Based Credit System (CBCS):</p>
        <div className="space-y-2">
          {[
            "B.Tech Computer Science & Engineering (2025-2029)",
            "B.Tech Mechanical & Electronics Engineering (2025-2029)",
            "Bachelor of Computer Applications (BCA - 3 Years)",
            "Master of Business Administration (MBA - Dual Spec.)",
          ].map((course, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg border bg-slate-50">
              <span className="font-medium text-slate-800">{course}</span>
              <button className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-900 text-white hover:bg-slate-800">
                <Download className="w-3.5 h-3.5" /> PDF
              </button>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  faculty: {
    title: "Distinguished Faculty",
    subtitle: "Mentored by 140+ experienced academicians, PhD holders, and researchers.",
    content: (
      <div className="space-y-4 text-slate-700 text-sm">
        <p>Our faculty members are active researchers with publications in top international journals and patent grants.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {[
            { name: "Dr. Arvind Sharma", role: "Dean of Academics", spec: "Ph.D., IIT Delhi (AI & Systems)" },
            { name: "Dr. Sunita Sen", role: "HOD, Computer Science", spec: "Ph.D., IISc (Cloud Computing)" },
            { name: "Prof. Rajesh Verma", role: "HOD, Management Studies", spec: "MBA, IIM-C (Financial Analytics)" },
          ].map((prof, i) => (
            <div key={i} className="p-4 rounded-xl border bg-slate-50">
              <div className="font-bold text-slate-900">{prof.name}</div>
              <div className="text-xs text-amber-600 font-semibold mt-0.5">{prof.role}</div>
              <div className="text-xs text-slate-500 mt-2">{prof.spec}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  facilities: {
    title: "College Facilities",
    subtitle: "Everything students need for academic, physical, and creative growth.",
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
        <div className="p-4 rounded-xl border bg-slate-50">
          <h4 className="font-bold text-slate-900 mb-1">Smart Classrooms</h4>
          <p className="text-xs text-slate-600">Air-conditioned acoustic rooms with touch interactive panels.</p>
        </div>
        <div className="p-4 rounded-xl border bg-slate-50">
          <h4 className="font-bold text-slate-900 mb-1">Sports Complex</h4>
          <p className="text-xs text-slate-600">Cricket ground, basketball, badminton courts and gym.</p>
        </div>
        <div className="p-4 rounded-xl border bg-slate-50">
          <h4 className="font-bold text-slate-900 mb-1">Cafeteria & Food Court</h4>
          <p className="text-xs text-slate-600">Hygienic meals, multi-cuisine snacks, and barista corner.</p>
        </div>
      </div>
    ),
  },
  students: {
    title: "Our Students & Alumni",
    subtitle: "Over 4,500 active scholars and an alumni base working across Fortune 500 firms.",
    content: (
      <div className="space-y-4 text-slate-700 text-sm">
        <p>Our students lead technical robotics clubs, cultural societies, debate forums, and national hackathons.</p>
        <div className="p-4 rounded-xl border bg-amber-50/50 border-amber-200">
          <h4 className="font-bold text-slate-900 mb-1">Placement Milestone</h4>
          <p className="text-xs text-slate-700">92% placement track record with highest domestic package of 44 LPA and average of 8.5 LPA.</p>
        </div>
      </div>
    ),
  },
  gallery: {
    title: "College Gallery",
    subtitle: "A glimpse into life, cultural fests, annual sports, and campus milestones.",
    content: (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          "Annual Tech Fest 'Innovate 2026'",
          "Convocation Ceremony",
          "Inter-College Sports Meet",
          "Robotics Lab Exhibition",
          "Cultural Night & Music Fest",
          "Campus Green Drive",
        ].map((item, i) => (
          <div key={i} className="aspect-video rounded-xl bg-slate-200 flex flex-col justify-end p-4 border border-slate-300 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            <span className="relative text-white font-semibold text-xs">{item}</span>
          </div>
        ))}
      </div>
    ),
  },
  "contact-us": {
    title: "Contact Us & Admissions Helpdesk",
    subtitle: "Get in touch with the administration, admission cell, or visit our campus.",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-4 rounded-xl border bg-slate-50 space-y-2">
            <h4 className="font-bold text-slate-900">Admission Office</h4>
            <p className="text-xs text-slate-600">Administrative Block, Ground Floor</p>
            <p className="text-xs text-slate-700 font-medium">Helpline: +91 (011) 2345-6789</p>
            <p className="text-xs text-slate-700 font-medium">Email: admissions@projectcollege.edu.in</p>
          </div>
          <div className="p-4 rounded-xl border bg-slate-50 space-y-2">
            <h4 className="font-bold text-slate-900">Working Hours</h4>
            <p className="text-xs text-slate-600">Monday – Saturday: 9:00 AM – 5:00 PM</p>
          </div>
        </div>
        <form className="p-5 rounded-xl border border-slate-200 bg-white space-y-3" onSubmit={(e) => e.preventDefault()}>
          <h4 className="font-bold text-slate-900 text-sm">Send an Inquiry</h4>
          <input type="text" placeholder="Your Full Name" className="w-full px-3 py-2 border rounded-lg text-xs" />
          <input type="email" placeholder="Your Email Address" className="w-full px-3 py-2 border rounded-lg text-xs" />
          <textarea rows={3} placeholder="Your Question or Inquiry" className="w-full px-3 py-2 border rounded-lg text-xs" />
          <button type="submit" className="w-full py-2 bg-[#1e293b] hover:bg-slate-800 text-white text-xs font-semibold rounded-lg">
            Submit Inquiry
          </button>
        </form>
      </div>
    ),
  },
};

export const CollegePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const page = (slug && PAGE_DETAILS[slug]) || {
    title: "College Information",
    subtitle: "Official details and portal resources.",
    content: <p className="text-slate-600 text-sm">Information updating soon...</p>,
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <CollegeHeader />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-950 font-medium mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {page.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mb-6 pb-6 border-b border-slate-100">
            {page.subtitle}
          </p>

          {page.content}
        </div>
      </main>

      <CollegeFooter />
    </div>
  );
};
