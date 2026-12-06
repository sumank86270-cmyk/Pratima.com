export default function AboutUs() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-6">About Project College</h1>
      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
        Established with the commitment to provide top-tier academic training, state-of-the-art research laboratories, and student-first culture.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Our Vision</h2>
          <p className="text-slate-600 text-sm">To be a globally recognized institution fostering innovation, ethical values, and technological leadership.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h2>
          <p className="text-slate-600 text-sm">Empowering students through industry-aligned curriculum, research facilities, and experienced faculties.</p>
        </div>
      </div>
    </div>
  );
}
