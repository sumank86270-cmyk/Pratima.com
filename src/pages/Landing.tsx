import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CollegeHeader } from "@/components/CollegeHeader";
import { CollegeFooter } from "@/components/CollegeFooter";
import {
  GraduationCap,
  BookOpen,
  Award,
  ChevronLeft,
  ChevronRight,
  Star,
  Newspaper,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Users
} from "lucide-react";

const GOVERNING_BODY = [
  {
    name: "Dr. K. S. Mukherjee",
    role: "Chairman & Chancellor",
    bio: "Former Director at CSIR, Senior Educationist with 38+ years shaping national educational policies and higher learning.",
    badge: "Leadership",
  },
  {
    name: "Dr. Ananya Ray, Ph.D.",
    role: "Principal & Academic Director",
    bio: "Ph.D. from IISc Bangalore; author of 6 books on Emerging Nanotechnology and recipient of National Achievers Award.",
    badge: "Administration",
  },
  {
    name: "Er. Vikramaditya Rathore",
    role: "Head of Governing Council",
    bio: "Industrialist and Philanthropist, guiding our technical incubators and industry-partnered placement cells.",
    badge: "Industry Council",
  },
  {
    name: "Dr. Meenakshi Sundaram",
    role: "Dean of Research & Grants",
    bio: "Overseeing 12 government-funded DST and AICTE research grants totaling over ₹8.4 Crores.",
    badge: "Research Cell",
  },
];

const COURSES = [
  {
    title: "B.Tech Computer Science & AI",
    duration: "4 Years",
    seats: "180 Seats",
    tag: "Most Popular",
    desc: "AI/ML, Data Engineering, Cloud Infrastructure & Hands-on Capstone Projects.",
  },
  {
    title: "Bachelor of Business Admin (BBA)",
    duration: "3 Years",
    seats: "120 Seats",
    tag: "Management",
    desc: "Finance, Digital Marketing, Analytics with corporate internship modules.",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    duration: "3 Years",
    seats: "90 Seats",
    tag: "Technology",
    desc: "Full-stack development, mobile apps, database systems and UI/UX design.",
  },
  {
    title: "Master of Business Administration (MBA)",
    duration: "2 Years",
    seats: "60 Seats",
    tag: "Postgraduate",
    desc: "Executive leadership, startup incubation, global trade and supply chain.",
  },
];

const NEWS_UPDATES = [
  {
    date: "Dec 02, 2026",
    tag: "Achievement",
    title: "Project College secures Rank #18 in National Innovation Rankings 2026",
    desc: "Recognized for filing 24 patents and hosting 18 successful student-led tech startups.",
  },
  {
    date: "Nov 28, 2026",
    tag: "Campus Fest",
    title: "Annual Tech Fest 'Innovate 2026' sees 12,000+ registrations across India",
    desc: "Industry leaders from Microsoft, Infosys, and Google conducted workshops for undergraduates.",
  },
  {
    date: "Nov 15, 2026",
    tag: "Accreditation",
    title: "NAAC Peer Team renews Grade A+ with 3.62 Institutional CGPA Score",
    desc: "Praised campus digital infrastructure, central library, and student-to-teacher ratio.",
  },
];

export default function Landing() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? GOVERNING_BODY.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === GOVERNING_BODY.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* 1. Header (Halka Navy Blue + Logo + 3-Bar dynamic menu) */}
      <CollegeHeader />

      {/* 2. Hero Banner */}
      <section className="relative bg-gradient-to-br from-[#1e293b] via-[#0f172a] to-[#1e1e38] text-white py-16 sm:py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30 mb-4">
              <ShieldCheck className="w-3.5 h-3.5" /> Admissions Open 2026-27
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Empowering Minds, Shaping Tomorrow at <span className="text-amber-400">Project College</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 mb-8 leading-relaxed">
              A premier hub for higher education, cutting-edge technical labs, vibrant student culture, and 100% placement assistance with top global recruiters.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/about-us"
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-amber-500/20"
              >
                About Our College
              </Link>
              <Link
                to="/courses"
                className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-semibold text-sm transition"
              >
                Explore Courses
              </Link>
              <Link
                to="/contact-us"
                className="px-6 py-3 rounded-xl bg-transparent hover:bg-white/10 text-slate-200 border border-slate-600 font-semibold text-sm transition"
              >
                Admissions Helpdesk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. College Ke Bare Me (About Section) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 block mb-2">
                About Project College
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                Dedicated to Academic Distinction & Holistic Student Evolution
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                Since our inception, Project College has been a pioneer in transforming students into industry-ready leaders. With modern classrooms, research incubators, and extensive cultural clubs, we nurture intellectual curiosity and professional ethics.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-2xl font-bold text-slate-900">4,500+</div>
                  <div className="text-xs text-slate-600 font-medium mt-1">Full-time Students</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-2xl font-bold text-slate-900">92%</div>
                  <div className="text-xs text-slate-600 font-medium mt-1">Placement Rate</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-2xl font-bold text-slate-900">140+</div>
                  <div className="text-xs text-slate-600 font-medium mt-1">Expert Faculty</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-2xl font-bold text-slate-900">45 Acres</div>
                  <div className="text-xs text-slate-600 font-medium mt-1">Lush Green Campus</div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <h3 className="font-bold text-slate-900 text-lg">Institutional Highlights</h3>
              <div className="space-y-3">
                {[
                  "Recognized by UGC and Approved by AICTE, New Delhi",
                  "NAAC 'A+' Grade Institutional Accreditation",
                  "MOU signed with 40+ national and multinational corporate partners",
                  "Zero-Tolerance Anti-Ragging compliant safe educational campus",
                  "Merit and government scholarship aid for eligible candidates",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Governing Body & Bio with Slide Bar */}
      <section className="py-14 sm:py-20 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 block mb-2">
                Leadership & Vision
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Governing Body & Distinguished Mentors
              </h2>
            </div>
            {/* Slide Bar Controls */}
            <div className="flex items-center gap-2 mt-4 md:mt-0">
              <button
                onClick={prevSlide}
                className="p-2.5 rounded-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 shadow-sm transition"
                aria-label="Previous Profile"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2.5 rounded-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 shadow-sm transition"
                aria-label="Next Profile"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Slider Content */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="max-w-3xl">
              <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold bg-amber-100 text-amber-800 mb-3">
                {GOVERNING_BODY[currentSlide].badge}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mb-1">
                {GOVERNING_BODY[currentSlide].name}
              </h3>
              <div className="text-sm font-semibold text-slate-500 mb-4">
                {GOVERNING_BODY[currentSlide].role}
              </div>
              <p className="text-slate-700 text-base leading-relaxed mb-6">
                "{GOVERNING_BODY[currentSlide].bio}"
              </p>
              <div className="flex items-center gap-2">
                {GOVERNING_BODY.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all ${
                      currentSlide === idx ? "w-8 bg-amber-500" : "w-2 bg-slate-200"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. College Reviews / Reputation */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 block mb-2">
              Institutional Accolades
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              College Reviews & Ratings
            </h2>
            <p className="text-slate-600 text-sm">
              Recognized with 4.8/5 average student reviews for campus safety, academic excellence, and career placements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-1 text-amber-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                "The curriculum is updated to industry standards. The coding labs and robotics workshops gave me hands-on confidence to clear top campus interviews."
              </p>
              <div className="font-bold text-slate-900 text-sm">Aditya Saxena</div>
              <div className="text-xs text-slate-500">B.Tech CSE Alumni (Placed at Amazon)</div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-1 text-amber-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                "Clean hostel living, safe environment for girls, and round-the-clock digital library made my four years of college extremely rewarding."
              </p>
              <div className="font-bold text-slate-900 text-sm">Pooja Sharma</div>
              <div className="text-xs text-slate-500">Hostel Resident & Final Year Student</div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-1 text-amber-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                "Faculty members are very approachable. Mentorship helped me publish my first Scopus journal paper in my 3rd year."
              </p>
              <div className="font-bold text-slate-900 text-sm">Rohan Kulkarni</div>
              <div className="text-xs text-slate-500">MBA Scholar & Researcher</div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Explore Our Courses */}
      <section className="py-14 sm:py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-2">
                Degree Programs
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Explore Our Courses
              </h2>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold mt-3 md:mt-0"
            >
              View Full Course Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES.map((course, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-amber-400/50 transition flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase px-2.5 py-1 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30 inline-block mb-3">
                    {course.tag}
                  </span>
                  <h3 className="font-bold text-white text-base mb-2">{course.title}</h3>
                  <p className="text-xs text-slate-300 mb-4 leading-relaxed">{course.desc}</p>
                </div>
                <div className="pt-4 border-t border-slate-700 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>{course.duration}</span>
                  <span className="text-amber-400">{course.seats}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our College in News */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 block mb-2">
              Media & Press
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              Our College in News
            </h2>
            <p className="text-slate-600 text-sm">
              Highlights, achievements, and press reports celebrating our faculty and students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_UPDATES.map((news, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="font-semibold text-amber-600">{news.tag}</span>
                    <span>{news.date}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-2 leading-snug">{news.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{news.desc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-200">
                  <span className="text-xs font-semibold text-slate-900 hover:text-amber-600 cursor-pointer inline-flex items-center gap-1">
                    Read Coverage <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Footer (Government Links + Anti-Ragging Cell + Scholarship Portal) */}
      <CollegeFooter />
    </div>
  );
}
