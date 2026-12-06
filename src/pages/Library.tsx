export default function Library() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Central Digital & Reference Library</h1>
      <p className="text-slate-600 mb-8">Access over 50,000+ print volumes, IEEE subscriptions, and 24/7 online journals.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border">
          <h3 className="font-bold text-lg mb-2">Digital Journals</h3>
          <p className="text-sm text-slate-600">Free access to IEEE, Springer, and ScienceDirect for enrolled students.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border">
          <h3 className="font-bold text-lg mb-2">Reading Halls</h3>
          <p className="text-sm text-slate-600">Air-conditioned 300+ seating study halls open from 7:00 AM to 11:00 PM.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border">
          <h3 className="font-bold text-lg mb-2">Book Lending</h3>
          <p className="text-sm text-slate-600">Easy RFID based issue and return system for students and faculty.</p>
        </div>
      </div>
    </div>
  );
}
