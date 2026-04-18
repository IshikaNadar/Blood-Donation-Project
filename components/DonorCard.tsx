// components/DonorCard.tsx
import React from 'react';

interface DonorProps {
  name: string;
  bloodGroup: string;
  distance: string;
  lastDonated: string;
}

export default function DonorCard({ name, bloodGroup, distance, lastDonated }: DonorProps) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex justify-between items-center">
      <div>
        <h4 className="font-bold text-gray-800 text-lg">{name}</h4>
        <p className="text-sm text-gray-500">{distance} away</p>
        <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase italic">Last Donated: {lastDonated}</p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="bg-red-50 text-[#D32F2F] h-12 w-12 rounded-xl flex items-center justify-center font-black text-xl border border-red-100">
          {bloodGroup}
        </div>
        <button className="text-[10px] font-bold text-blue-600 hover:underline">CONTACT</button>
      </div>
    </div>
  );
}