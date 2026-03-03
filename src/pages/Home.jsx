import React from 'react';
import { Link } from 'react-router-dom';
const Home = () => {
  return (
    <div className="bg-white dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          
          {/* Header/Navigation */}
        
          <main className="flex-1">
            {/* Hero Section */}
            <section className="px-6 md:px-20 lg:px-40 py-12 md:py-20 bg-white dark:bg-slate-900">
              <div className="flex flex-col lg:flex-row gap-12 items-center">
                <div className="flex flex-col gap-8 flex-1">
                  <div className="flex flex-col gap-4">
                    <h1 className="text-slate-900 dark:text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
                      Your mental well-being is our priority
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-normal leading-relaxed max-w-xl">
                      Connect with licensed therapists from the comfort of your home. Professional support tailored to your unique journey toward happiness and clarity.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <Link to={"/register"}>
                    <button  className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-blue-600 text-white text-lg font-bold shadow-xl shadow-blue-600/30 hover:scale-[1.02] transition-transform">
                      Consult a Specialist
                    </button>
                    </Link>
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-3">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-300"></div>
                        ))}
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        <span className="font-bold text-slate-900 dark:text-white">5,000+</span> Trust our platform
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <div 
                    className="aspect-[4/3] bg-cover bg-center rounded-3xl shadow-2xl relative overflow-hidden" 
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000')" }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent"></div>
                  </div>
                </div>
              </div>
            </section>

            {/* Why Choose Us */}
            <section className="px-6 md:px-20 lg:px-40 py-20 bg-slate-50 dark:bg-slate-800/30">
              <div className="flex flex-col gap-4 mb-12">
                <span className="text-blue-600 font-bold tracking-widest text-xs uppercase">Features</span>
                <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold leading-tight">Why Choose PsycheCare</h2>
                <p className="text-slate-500 dark:text-slate-400 text-base max-w-xl">
                  We provide a safe, accessible, and professional environment designed for your personal growth.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <FeatureCard icon="verified_user" title="Verified Experts" desc="Every specialist is vetted and licensed with years of clinical experience." />
                <FeatureCard icon="lock" title="100% Confidential" desc="Your privacy is our top concern. All sessions use bank-grade encryption." />
                <FeatureCard icon="calendar_today" title="Flexible Scheduling" desc="Book sessions that fit your busy lifestyle, including weekends." />
              </div>
            </section>

            {/* Testimonials */}
            <section className="px-6 md:px-20 lg:px-40 py-20 bg-white dark:bg-slate-900">
              <div className="text-center mb-16 flex flex-col items-center gap-4">
                <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold">What Our Clients Say</h2>
                <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <TestimonialCard name="Sarah Jenkins" year="2022" text="The platform made it so easy to find a therapist who actually understood my specific anxiety triggers." />
                <TestimonialCard name="Michael Chen" year="2023" text="I was skeptical about online therapy, but the professionalism of Dr. Marcus changed my mind completely." />
                <TestimonialCard name="Jessica Thompson" year="2021" text="The flexibility of booking sessions after my kids go to bed has been a lifesaver." />
              </div>
            </section>

            {/* Final CTA */}
            <section className="px-6 md:px-20 lg:px-40 py-20 bg-blue-600">
              <div className="flex flex-col items-center text-center gap-8 text-white">
                <h2 className="text-3xl md:text-5xl font-black max-w-3xl leading-tight">Ready to start your journey towards a healthier mind?</h2>
               <Link to={"/register"}>
                <button className="flex min-w-[240px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-white text-blue-600 text-lg font-bold shadow-2xl hover:bg-slate-50 transition-colors">
                  Book Free Consult
                </button>
               </Link>
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="bg-slate-900 text-slate-400 px-6 md:px-20 lg:px-40 py-16 border-t border-slate-800">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3 text-white">
                  <span className="material-symbols-outlined text-blue-600">psychology</span>
                  <h2 className="text-white text-xl font-bold">PsycheCare</h2>
                </div>
                <p className="text-sm">Modern psychology for a modern world. Professional therapy accessible to everyone.</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Services</h4>
                <ul className="flex flex-col gap-4 text-sm">
                  <li className="hover:text-white cursor-pointer">Individual Therapy</li>
                  <li className="hover:text-white cursor-pointer">Couple Counseling</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Support</h4>
                <ul className="flex flex-col gap-4 text-sm">
                  <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                  <li className="hover:text-white cursor-pointer">Terms of Service</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Contact</h4>
                <p className="text-sm">support@psychecare.com</p>
                <p className="text-sm">+1 (800) 555-HELP</p>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-800 text-xs text-center">
              © 2026 PsycheCare Inc. All rights reserved.
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

// Yordamchi komponentlar (Feature va Testimonial uchun)
const FeatureCard = ({ icon, title, desc }) => (
  <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-md transition-shadow">
    <div className="text-blue-600 bg-blue-600/10 w-12 h-12 rounded-xl flex items-center justify-center">
      <span className="material-symbols-outlined">{icon}</span>
    </div>
    <h3 className="text-slate-900 dark:text-white text-xl font-bold">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const TestimonialCard = ({ name, year, text }) => (
  <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl flex flex-col gap-6 italic text-slate-600 dark:text-slate-300 relative">
    <span className="material-symbols-outlined text-blue-600/20 text-6xl absolute top-4 left-4">format_quote</span>
    <p className="relative z-10 pt-4">"{text}"</p>
    <div className="flex items-center gap-4 not-italic">
      <div className="w-12 h-12 rounded-full bg-slate-200"></div>
      <div>
        <p className="font-bold text-slate-900 dark:text-white">{name}</p>
        <p className="text-xs text-slate-500">Member since {year}</p>
      </div>
    </div>
  </div>
);

export default Home;