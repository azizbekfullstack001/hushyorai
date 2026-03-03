import React from 'react';

const Services = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-sans text-slate-900 dark:text-slate-100">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">

          <main className="flex-1">
            {/* Hero Section */}
            <section className="px-6 md:px-20 py-12 md:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-center">
              <div className="max-w-4xl mx-auto">
                <span className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-4 block">Professional Support</span>
                <h1 className="text-slate-900 dark:text-white text-4xl md:text-6xl font-black leading-tight tracking-tight mb-6">
                  Psychological Services
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                  We provide evidence-based therapeutic approaches tailored to your unique journey toward mental well-being and personal growth.
                </p>
              </div>
            </section>

            {/* Services Grid */}
            <section className="px-6 md:px-20 py-16 max-w-[1200px] mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ServiceCard 
                  icon="person" 
                  title="Individual Therapy" 
                  description="Personalized one-on-one sessions focused on your specific challenges. We help you explore your thoughts, emotions, and behaviors."
                />
                <ServiceCard 
                  icon="groups" 
                  title="Family Counseling" 
                  description="Strengthen bonds and resolve conflicts within your family unit. Our sessions provide a neutral space for every voice to be heard."
                />
                <ServiceCard 
                  icon="child_care" 
                  title="Child Psychology" 
                  description="Specialized support for children's emotional and behavioral development. We use age-appropriate techniques like play therapy."
                />
                <ServiceCard 
                  icon="air" 
                  title="Stress Management" 
                  description="Practical techniques to manage daily pressures and prevent burnout. Learn mindfulness and cognitive reframing strategies."
                />
              </div>
            </section>

            {/* CTA Section */}
            <section className="px-6 md:px-20 py-20 bg-blue-600/5">
              <div className="max-w-[800px] mx-auto text-center flex flex-col items-center gap-8">
                <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold leading-tight">
                  Not sure which service is right for you?
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-normal">
                  Take a brief assessment or book a free 15-minute consultation to find the best therapist for your needs.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <button className="bg-blue-600 text-white h-14 px-8 rounded-xl font-bold text-base hover:shadow-lg hover:shadow-blue-600/20 transition-all">
                    Take the Assessment
                  </button>
                  <button className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 h-14 px-8 rounded-xl font-bold text-base hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                    Free Consultation
                  </button>
                </div>
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="bg-white dark:bg-slate-950 px-6 md:px-20 py-16 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-col items-center gap-12 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-3 text-blue-600">
                  <span className="material-symbols-outlined text-3xl">psychology</span>
                  <span className="text-xl font-bold text-slate-900 dark:text-white">MindWell</span>
                </div>
                <p className="text-slate-500 max-w-sm">Compassionate care for your mental health, whenever and wherever you need it.</p>
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-sm font-medium text-slate-500">
                <a className="hover:text-blue-600 transition-colors" href="#">Privacy Policy</a>
                <a className="hover:text-blue-600 transition-colors" href="#">Terms of Service</a>
                <a className="hover:text-blue-600 transition-colors" href="#">Contact Us</a>
              </div>

              <div className="flex justify-center gap-6">
                <SocialIcon icon="social_leaderboard" />
                <SocialIcon icon="brand_family" />
                <SocialIcon icon="alternate_email" />
              </div>
              
              <p className="text-slate-400 text-sm">© 2026 MindWell Psychology Platform. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

// --- Yordamchi Komponentlar ---

const ServiceCard = ({ icon, title, description }) => (
  <div className="group flex flex-col gap-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 hover:shadow-xl hover:border-blue-600/30 transition-all">
    <div className="size-14 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </div>
    <div className="flex flex-col gap-3 text-left">
      <h2 className="text-slate-900 dark:text-white text-2xl font-bold leading-tight">{title}</h2>
      <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
        {description}
      </p>
    </div>
    <div className="mt-auto text-left">
      <a className="inline-flex items-center text-blue-600 font-semibold text-sm hover:underline" href="#">
        Learn more <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
      </a>
    </div>
  </div>
);

const SocialIcon = ({ icon }) => (
  <a className="size-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all" href="#">
    <span className="material-symbols-outlined text-xl">{icon}</span>
  </a>
);

export default Services;