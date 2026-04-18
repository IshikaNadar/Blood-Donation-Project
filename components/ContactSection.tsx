// components/ContactSection.tsx
"use client";
import { useState } from 'react';

export default function ContactSection() {
  const [msg, setMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! Hum aapse jald hi sampark karenge.");
    setMsg("");
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-600 mb-6">Koi sawal hai ya madad chahiye? Humein likhein.</p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="bg-red-100 p-3 rounded-full text-red-600">📞</span>
              <p className="font-bold">+91 911-BLOOD-HELP</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="bg-red-100 p-3 rounded-full text-red-600">📧</span>
              <p className="font-bold">support@lifelink.com</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <input 
            type="text" placeholder="Your Name" 
            className="w-full border-2 border-gray-50 p-3 rounded-xl mb-4 outline-none focus:border-red-200 transition-all"
            required
          />
          <textarea 
            placeholder="How can we help?" 
            rows={4}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className="w-full border-2 border-gray-50 p-3 rounded-xl mb-4 outline-none focus:border-red-200 transition-all"
            required
          ></textarea>
          <button className="w-full bg-black text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition-all">
            SEND MESSAGE
          </button>
        </form>
      </div>
    </section>
  );
}