import React, { useState } from 'react';

const Psychologists = () => {
  // Mutaxassislar ro'yxati (Ma'lumotlar bazasidan kelayotgandek)
  const specialists = [
    {
      id: 1,
      name: "Dr. Sarah Jenkins",
      role: "CBT Specialist & Family Therapist",
      rating: 4.9,
      experience: 12,
      languages: ["English", "Spanish"],
      price: 120,
      status: "Available Now",
      statusColor: "bg-green-500"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      role: "Gestalt Therapy & Addiction Specialist",
      rating: 4.8,
      experience: 8,
      languages: ["English", "Mandarin"],
      price: 95,
      status: "Next: Tomorrow",
      statusColor: "bg-slate-500"
    },
    {
      id: 3,
      name: "Dr. Elena Rodriguez",
      role: "Child & Adolescent Psychologist",
      rating: 5.0,
      experience: 20,
      languages: ["English", "Portuguese"],
      price: 150,
      status: "Available Now",
      statusColor: "bg-green-500"
    },
    {
      id: 4,
      name: "Dr. David Miller",
      role: "Psychoanalytic Psychotherapist",
      rating: 4.7,
      experience: 15,
      languages: ["English", "German"],
      price: 110,
      status: "Next: Fri, 2:00 PM",
      statusColor: "bg-slate-500"
    }
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">


      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight">Our Specialists</h1>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">Find the right psychologist for your mental well-being journey.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-primary text-xl">filter_list</span> Filters
              </h3>
              
              <FilterSection title="Specialty">
                <Checkbox label="Cognitive Behavioral (CBT)" checked />
                <Checkbox label="Family Counseling" />
                <Checkbox label="Psychoanalysis" />
              </FilterSection>

              <FilterSection title="Experience Level">
                <Radio label="1-5 years" name="exp" />
                <Radio label="5-10 years" name="exp" />
                <Radio label="10+ years" name="exp" checked />
              </FilterSection>

              <button className="w-full py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all">
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Specialists Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {specialists.map((doc) => (
                <SpecialistCard key={doc.id} {...doc} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- Kichik Komponentlar ---

const FilterSection = ({ title, children }) => (
  <div className="space-y-3">
    <p className="text-sm font-semibold">{title}</p>
    <div className="space-y-2">{children}</div>
    <hr className="mt-4 border-slate-200 dark:border-slate-800" />
  </div>
);

const Checkbox = ({ label, checked }) => (
  <label className="flex items-center gap-3 group cursor-pointer">
    <input type="checkbox" defaultChecked={checked} className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" />
    <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{label}</span>
  </label>
);

const Radio = ({ label, name, checked }) => (
  <label className="flex items-center gap-3 group cursor-pointer">
    <input type="radio" name={name} defaultChecked={checked} className="border-slate-300 text-primary focus:ring-primary h-4 w-4" />
    <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{label}</span>
  </label>
);

const SpecialistCard = ({ name, role, rating, experience, languages, price, status, statusColor }) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
    <div className="relative h-64 w-full bg-slate-200 dark:bg-slate-800">
      {/* Rasm joyi */}
      <div className={`absolute top-4 right-4 ${statusColor} text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase`}>
        {status}
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold">{name}</h3>
        <div className="flex items-center text-amber-500">
          <span className="material-symbols-outlined text-lg fill-1">star</span>
          <span className="text-sm font-bold ml-1">{rating}</span>
        </div>
      </div>
      <p className="text-primary text-sm font-semibold mb-4">{role}</p>
      
      <div className="space-y-2 mb-6">
        <IconInfo icon="work" text={`${experience} years of experience`} />
        <IconInfo icon="language" text={languages.join(", ")} />
        <IconInfo icon="payments" text={`$${price} / session`} />
      </div>

      <div className="mt-auto flex gap-2">
        <button className="flex-1 bg-primary text-white py-2.5 px-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors">Book Session</button>
        <button className="w-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors">
          <span className="material-symbols-outlined">favorite</span>
        </button>
      </div>
    </div>
  </div>
);

const IconInfo = ({ icon, text }) => (
  <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
    <span className="material-symbols-outlined text-base">{icon}</span>
    <span>{text}</span>
  </div>
);

export default Psychologists;