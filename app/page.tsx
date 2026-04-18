// app/page.tsx
"use client";
import { useState } from 'react';
import SOSModal from '@/components/SOSModal';
import DonorCard from '@/components/DonorCard';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

// 1. Mock Data (Fake data for testing)
const MOCK_DONORS = [
  { id: 1, name: "Rahul Sharma", bloodGroup: "A+", distance: "0.8 km", lastDonated: "2 months ago" },
  { id: 2, name: "Amit Verma", bloodGroup: "O-", distance: "1.2 km", lastDonated: "5 months ago" },
  { id: 3, name: "Sanya Malhotra", bloodGroup: "B+", distance: "2.5 km", lastDonated: "1 month ago" },
  { id: 4, name: "Priya Singh", bloodGroup: "A+", distance: "3.1 km", lastDonated: "3 months ago" },
  { id: 5, name: "Arjun Kapoor", bloodGroup: "AB-", distance: "5.0 km", lastDonated: "Recently" },
  { id: 6, name: "Sneha Reddy", bloodGroup: "O+", distance: "1.5 km", lastDonated: "4 months ago" },
];

export default function Home() {
  // States for Modal and Filtering
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState("All");

  // Filtering Logic
  const filteredDonors = selectedGroup === "All" 
    ? MOCK_DONORS 
    : MOCK_DONORS.filter(d => d.bloodGroup === selectedGroup);

  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* --- NAVBAR --- */}
      <nav className="bg-white p-4 shadow-sm flex justify-between items-center px-8 sticky top-0 z-50">
        <h1 className="text-2xl font-black text-[#D32F2F] tracking-tighter">LIFELINK</h1>
        <div className="hidden md:flex space-x-6 text-sm font-bold text-gray-600">
          <a href="#donors" className="hover:text-red-500">Find Donors</a>
          <a href="#about" className="hover:text-red-500">About</a>
          <a href="#contact" className="hover:text-red-500">Contact</a>
        </div>
        <button className="text-sm font-bold text-white bg-black px-5 py-2 rounded-full hover:bg-gray-800 transition-all">
          DONOR LOGIN
        </button>
      </nav>

      {/* --- HERO SECTION (SOS) --- */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-4 bg-white border-b">
        <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
          Every Drop <span className="text-[#D32F2F]">Saves a Life.</span>
        </h2>
        <p className="text-gray-500 text-lg mb-12 max-w-xl">
          Connect with nearby blood donors instantly. In case of emergency, use the SOS button.
        </p>

        {/* Big SOS Pulse Button */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="relative group h-44 w-44"
        >
          <div className="absolute inset-0 bg-red-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 animate-pulse transition-all"></div>
          <div className="relative h-full w-full bg-[#D32F2F] rounded-full flex flex-col items-center justify-center border-8 border-white shadow-2xl hover:scale-105 transition-transform active:scale-90">
            <span className="text-5xl mb-1">🆘</span>
            <span className="text-white font-black tracking-widest text-xl">SOS</span>
          </div>
        </button>
        <p className="mt-6 text-red-500 font-bold text-xs uppercase tracking-widest animate-bounce">
          Tap for emergency alert
        </p>
      </section>

      {/* --- STATS SECTION --- */}
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4 px-4 -mt-10">
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-center">
          <p className="text-3xl font-black text-gray-800">1,240+</p>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Lives Saved</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-center">
          <p className="text-3xl font-black text-gray-800">850</p>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Active Donors</p>
        </div>
        <div className="hidden md:block bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-center">
          <p className="text-3xl font-black text-gray-800">10km</p>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Radius Covered</p>
        </div>
      </div>

      {/* --- DONOR LIST SECTION --- */}
      <section id="donors" className="max-w-5xl mx-auto py-20 px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h3 className="text-2xl font-black text-gray-900">Nearby Available Donors</h3>
            <p className="text-sm text-gray-500 font-medium">Verified donors within your city limits.</p>
          </div>
          
          {/* Dropdown for Filtering */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-400">FILTER:</span>
            <select 
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="bg-white border-2 border-gray-200 p-2.5 rounded-xl text-sm font-bold outline-none focus:border-[#D32F2F] transition-all cursor-pointer shadow-sm"
            >
              <option value="All">All Groups</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </div>
        </div>

        {/* Grid for Donors */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDonors.length > 0 ? (
            filteredDonors.map(donor => (
              <DonorCard key={donor.id} {...donor} />
            ))
          ) : (
            <div className="col-span-full bg-white py-20 rounded-3xl border-2 border-dashed border-gray-200 text-center">
              <p className="text-gray-400 font-bold italic">No donors found for group "{selectedGroup}" in your area.</p>
            </div>
          )}
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <div id="about">
        <AboutSection />
      </div>

      {/* --- CONTACT SECTION --- */}
      <div id="contact">
        <ContactSection />
      </div>

      {/* --- FOOTER --- */}
      <footer className="bg-white py-12 border-t text-center">
        <div className="text-[#D32F2F] font-black text-xl mb-4 tracking-tighter">LIFELINK</div>
        <p className="text-gray-400 text-sm mb-6">Connecting hearts to save lives, one drop at a time.</p>
        <div className="flex justify-center gap-6 text-gray-400 text-xs font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-red-500">Privacy Policy</a>
          <a href="#" className="hover:text-red-500">Terms of Service</a>
          <a href="#" className="hover:text-red-500">Volunteer</a>
        </div>
        <p className="mt-8 text-gray-300 text-[10px]">© 2024 LifeLink Project. Made with ❤️ for the community.</p>
      </footer>

      {/* --- MODAL --- */}
      <SOSModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </main>
  );
}