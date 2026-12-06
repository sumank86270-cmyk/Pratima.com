import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  GraduationCap,
  Menu,
  X,
  BookOpen,
  Building2,
  Home,
  FileText,
  Users,
  Sparkles,
  UserCheck,
  Image as GalleryIcon,
  PhoneCall,
  ExternalLink,
  ShieldAlert,
  Award
} from "lucide-react";

export const COLLEGE_NAV_ITEMS = [
  { name: "About Us", path: "/about-us", icon: Building2, desc: "History, Vision & Accreditation" },
  { name: "Library", path: "/library", icon: BookOpen, desc: "Digital & Physical Resources" },
  { name: "Campus", path: "/campus", icon: Building2, desc: "Labs, Green Spaces & Smart Classes" },
  { name: "Hostel", path: "/hostel", icon: Home, desc: "Boys & Girls Accommodation" },
  { name: "Syllabus", path: "/syllabus", icon: FileText, desc: "Curriculum, Notes & Regulations" },
  { name: "Faculty", path: "/faculty", icon: Users, desc: "Professors & Department Heads" },
  { name: "Facilities", path: "/facilities", icon: Sparkles, desc: "Sports, Gym, Wi-Fi & Canteen" },
  { name: "Our Students", path: "/students", icon: UserCheck, desc: "Clubs, Achievements & Alumni" },
  { name: "College Gallery", path: "/gallery", icon: GalleryIcon, desc: "Campus Photos, Events & Fests" },
  { name: "Contact Us", path: "/contact-us", icon: PhoneCall, desc: "Admissions, Location & Helpdesk" },
];

export const CollegeHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Top Halka Navy Blue Header */}
      <header className="sticky top-0 z-40 bg-[#1e293b] text-white shadow-md border-b border-slate-700/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo + Project College Title */}
          <Link to="/" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white block leading-tight">
                Project College
              </span>
              <span className="text-xs text-slate-300 font-medium tracking-wide">
                Govt. Recognized & NAAC Accredited
              </span>
            </div>
          </Link>

          {/* Quick links & Side Drawer Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/auth"
              className="hidden sm:inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-700/80 hover:bg-slate-700 text-slate-100 transition"
            >
              Staff / Student Login
            </Link>

            {/* 3-Bar Dynamic Hamburger Menu Button */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open College Menu"
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-medium text-sm transition focus:outline-none"
            >
              <Menu className="w-5 h-5 text-amber-400" />
              <span className="hidden md:inline font-semibold">Explore Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Side Dynamic Drawer / Slide-Over Bar */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMenuOpen(false)}
          />

          <div className="relative w-full max-w-md bg-[#0f172a] text-slate-100 h-full shadow-2xl flex flex-col z-10 border-l border-slate-800 animate-in slide-in-from-right duration-200">
            {/* Drawer Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-[#1e293b]">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-amber-400" />
                <div>
                  <h3 className="font-bold text-white text-lg">College Navigation</h3>
                  <p className="text-xs text-slate-400">Explore campus departments & resources</p>
                </div>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
              {COLLEGE_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-start gap-3.5 p-3 rounded-xl transition ${
                      active
                        ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        : "hover:bg-slate-800/80 text-slate-200"
                    }`}
                  >
                    <div className={`p-2 rounded-lg mt-0.5 ${active ? "bg-amber-400 text-slate-900" : "bg-slate-800 text-amber-400"}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm leading-snug">{item.name}</div>
                      <div className="text-xs text-slate-400 leading-snug mt-0.5">{item.desc}</div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Drawer Footer with Quick Official Links */}
            <div className="p-4 border-t border-slate-800 bg-[#1e293b]/50 space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Official Portals
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href="https://www.education.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                  Govt. Portal
                </a>
                <a
                  href="https://scholarships.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white"
                >
                  <Award className="w-3.5 h-3.5 text-emerald-400" />
                  Scholarship
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
  
