// components/SOSModal.tsx
"use client";
import React from 'react';

interface SOSModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SOSModal({ isOpen, onClose }: SOSModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#D32F2F]">Urgent Request</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-800 text-3xl">&times;</button>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1 text-gray-700">Blood Group Needed</label>
            <select className="w-full border-2 border-gray-100 p-3 rounded-xl bg-gray-50 focus:border-[#D32F2F] outline-none transition-all">
              <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
              <option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold mb-1 text-gray-700">Hospital & Location</label>
            <input 
              type="text" 
              placeholder="E.g. AIIMS, Delhi" 
              className="w-full border-2 border-gray-100 p-3 rounded-xl bg-gray-50 focus:border-[#D32F2F] outline-none transition-all"
            />
          </div>

          <button 
            type="button" 
            onClick={() => { alert("SOS Alert Sent!"); onClose(); }}
            className="w-full bg-[#D32F2F] hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95"
          >
            CONFIRM EMERGENCY ALERT
          </button>
        </form>
      </div>
    </div>
  );
}