import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, ShieldAlert, Award, Globe, Phone, Mail, MapPin } from "lucide-react";

export const CollegeFooter = () => {
  return (
    <footer className="bg-[#0f172a] text-slate-300 border-t border-slate-800">
      {/* Important Govt & Cell Links Banner */}
      <div className="bg-[#1e293b] border-b border-slate-800/80 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Important Official Quick Links:
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.education.gov.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-950/60 border border-blue-800/60 text-blue-200 text-xs hover:bg-blue-900/60 transition"
              >
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                Government Website 🔗
              </a>
              <a
                href="https://www.antiragging.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-red-950/60 border border-red-800/60 text-red-200 text-xs hover:bg-red-900/60 transition font-medium"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                Anti-Ragging Cell Link 🔗
              </a>
              <a
                href="https://scholarships.gov.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-950/60 border border-emerald-800/60 text-emerald-200 text-xs hover:bg-emerald-900/60 transition font-medium"
              >
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                Scholarship Portal Link 🔗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">Project College</h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Committed to academic rigor, state-of-the-art research, holistic student development and global career preparedness.
          </p>
          <div className="text-xs space-y-2 text-slate-400">
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-amber-400 shrink-0" /> Knowledge City, Campus Rd, Sector 4</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-amber-400 shrink-0" /> +91 (011) 2345-6789</div>
            <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-amber-400 shrink-0" /> admissions@projectcollege.edu.in</div>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Quick Navigation</h4>
          <ul className="text-xs space-y-2 text-slate-400">
            <li><Link to="/about-us" className="hover:text-amber-400">About College & Vision</Link></li>
            <li><Link to="/courses" className="hover:text-amber-400">Explore Courses & Degrees</Link></li>
            <li><Link to="/syllabus" className="hover:text-amber-400">Syllabus & Curriculum</Link></li>
            <li><Link to="/faculty" className="hover:text-amber-400">Distinguished Faculty</Link></li>
            <li><Link to="/library" className="hover:text-amber-400">Central Digital Library</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Campus & Student Life</h4>
          <ul className="text-xs space-y-2 text-slate-400">
            <li><Link to="/campus" className="hover:text-amber-400">Campus Facilities</Link></li>
            <li><Link to="/hostel" className="hover:text-amber-400">Hostel & Dining</Link></li>
            <li><Link to="/students" className="hover:text-amber-400">Student Affairs & Clubs</Link></li>
            <li><Link to="/gallery" className="hover:text-amber-400">College Photo Gallery</Link></li>
            <li><Link to="/contact-us" className="hover:text-amber-400">Admissions & Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Student Support</h4>
          <p className="text-xs text-slate-400 mb-3">
            National helpline for ragging prevention: 1800-180-5522 (Toll Free).
          </p>
          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 text-xs">
            <span className="font-semibold text-amber-400 block mb-1">Admissions 2026-27</span>
            Applications open for B.Tech, B.Sc, BCA, MBA & Diploma programs.
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Project College. All Rights Reserved.
      </div>
    </footer>
  );
};
