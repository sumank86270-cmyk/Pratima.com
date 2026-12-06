import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Menu, GraduationCap, BookOpen, Building2, Bed, FileText, 
  Users, Award, Image as ImageIcon, Phone, ExternalLink, ShieldCheck 
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const COLLEGE_NAV_ITEMS = [
  { label: "Home", href: "/", icon: GraduationCap },
  { label: "About Us", href: "/about", icon: Building2 },
  { label: "Library", href: "/library", icon: BookOpen },
  { label: "Campus", href: "/campus", icon: Award },
  { label: "Hostel", href: "/hostel", icon: Bed },
  { label: "Syllabus", href: "/syllabus", icon: FileText },
  { label: "Faculty", href: "/faculty", icon: Users },
  { label: "Facilities", href: "/facilities", icon: Building2 },
  { label: "Our Students", href: "/students", icon: GraduationCap },
  { label: "College Gallery", href: "/gallery", icon: ImageIcon },
  { label: "Contact Us", href: "/contact", icon: Phone },
];

export function CollegeLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased font-sans">
      
      {/* 1. Header (Halka Navy Blue + Logo + 3-Bar Dynamic Menu) */}
      <header className="sticky top-0 z-50 bg-[#162a45] text-white shadow-md border-b border-[#243e63]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Title */}
          <Link to="/" className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-sky-400" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight block leading-tight text-white">Project College</span>
              <span className="text-xs text-sky-200 tracking-wider uppercase font-medium">Affiliated & NAAC 'A+' Accredited</span>
            </div>
          </Link>

          {/* Right Action + 3-Bar Dynamic Drawer */}
          <div className="flex items-center gap-3">
            <Link to="/contact" className="hidden sm:inline-flex">
              <Button size="sm" className="bg-sky-500 hover:bg-sky-400 text-white font-semibold">
                Admissions 2026
              </Button>
            </Link>

            {/* Dynamic Drawer Sheet */}
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <button
                  aria-label="Open College Navigation"
                  className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-2 border border-white/20"
                >
                  <Menu className="h-6 w-6" />
                  <span className="hidden md:inline text-sm font-medium">Menu</span>
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[320px] sm:w-[380px] bg-[#102238] text-white border-l border-white/10 p-6 overflow-y-auto">
                <SheetHeader className="text-left pb-4 border-b border-white/10">
                  <SheetTitle className="text-white flex items-center gap-2 text-lg">
                    <GraduationCap className="h-5 w-5 text-sky-400" />
                    College Portal Menu
                  </SheetTitle>
                </SheetHeader>
                
                {/* Dynamic Links */}
                <div className="py-6 flex flex-col gap-1.5">
                  {COLLEGE_NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isActive 
                            ? "bg-sky-500 text-white font-semibold" 
                            : "text-slate-200 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <Icon className="h-4 w-4 text-sky-400" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Link to="/auth" onClick={() => setMenuOpen(false)}>
                    <Button className="w-full bg-sky-500 hover:bg-sky-400 text-white font-semibold">
                      Student / Staff Login
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Page Content Render Area */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 2. Official Footer (Govt Links + Anti-Ragging + Scholarship) */}
      <footer className="bg-[#0f1d30] text-slate-300 border-t border-slate-800 pt-16 pb-12 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-sky-400" />
              <span className="font-bold text-lg text-white">Project College</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Knowledge Park, Institutional Area, New Delhi - 110001<br />
              Email: admissions@projectcollege.edu<br />
              Helpline: +91 11 2345 6789
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/syllabus" className="hover:text-white">Syllabus & Curriculum</Link></li>
              <li><Link to="/faculty" className="hover:text-white">Faculty Directory</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact & Map</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Mandatory Government & Student Portals
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <a 
                href="https://www.ugc.gov.in" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-slate-200"
              >
                <span>Government Education Website 🔗</span>
                <ExternalLink className="h-3.5 w-3.5 text-sky-400" />
              </a>

              <a 
                href="https://www.antiragging.in" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-slate-200"
              >
                <span>Anti-Ragging Cell & Helpline 🔗</span>
                <ExternalLink className="h-3.5 w-3.5 text-rose-400" />
              </a>

              <a 
                href="https://scholarships.gov.in" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-slate-200 sm:col-span-2"
              >
                <span>National Scholarship Portal (NSP) 🔗</span>
                <ExternalLink className="h-3.5 w-3.5 text-amber-400" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Project College. All rights reserved. Approved by AICTE & UGC.
        </div>
      </footer>
    </div>
  );
}
