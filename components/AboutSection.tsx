// components/AboutSection.tsx
export default function AboutSection() {
  const steps = [
    { title: "Request", desc: "SOS alert trigger karein aur apni zaroorat batayein.", icon: "📱" },
    { title: "Notify", desc: "Hamara system turant 10km ke donors ko message bhejta hai.", icon: "🔔" },
    { title: "Donate", desc: "Donors hospital pahunch kar jaan bachate hain.", icon: "🤝" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-black text-gray-900 mb-4">Connecting Hearts, Saving Lives</h2>
        <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
          LifeLink ka maksad hai khoon ki kami ki wajah se kisi ki jaan na jaye. 
          Hum technology ka use karke donors aur patients ko jodte hain.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-red-100 transition-colors">
              <div className="text-4xl mb-4">{step.icon}</div>
              <h4 className="text-xl font-bold mb-2">{step.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}