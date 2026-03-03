import React from 'react';

const Blog = () => {
  // Maqolalar ro'yxati
  const articles = [
    {
      id: 1,
      category: "Mindfulness",
      title: "The Science Behind Meditation and Stress Reduction",
      description: "Recent neurological studies show how consistent mindfulness practice re-patterns the brain's response to environmental stressors.",
      author: "Sarah Miller",
      readTime: "6 min",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=400"
    },
    {
      id: 2,
      category: "Relationships",
      title: "Boundaries: The Secret Ingredient to Healthy Connections",
      description: "Why saying 'no' is the most loving thing you can do for your personal and professional relationships.",
      author: "David Park",
      readTime: "10 min",
      img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=400"
    },
    {
      id: 3,
      category: "Productivity",
      title: "The Psychology of Flow State: Work Better, Not Harder",
      description: "How to design your environment to trigger deep focus and peak cognitive performance during the workday.",
      author: "Elena Rossi",
      readTime: "7 min",
      img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=400"
    },
    {
      id: 4,
      category: "Anxiety",
      title: "Calming the Storm: Grounding Techniques for Panic",
      description: "Immediate sensory exercises you can use anywhere to regain control during moments of intense anxiety.",
      author: "Dr. Marcus Chen",
      readTime: "5 min",
      img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=400"
    }
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen font-sans">
   

      <main className="max-w-7xl mx-auto px-6 md:px-10 py-8">
        {/* Category Tabs */}
        <div className="mb-8 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
          <div className="flex gap-8 whitespace-nowrap text-sm font-medium">
            {["Latest Feed", "Anxiety & Stress", "Emotional Intelligence", "Relationships", "Mindfulness"].map((tab, i) => (
              <a key={tab} className={`${i === 0 ? 'border-primary text-slate-900 dark:text-slate-100 font-bold' : 'border-transparent text-slate-500'} border-b-2 pb-3 hover:text-primary transition-all`} href="#">{tab}</a>
            ))}
          </div>
        </div>

        {/* Featured Section */}
        <section className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 group relative overflow-hidden rounded-2xl bg-slate-900 min-h-[450px] flex flex-col justify-end p-8 lg:p-12">
              <div 
                className="absolute inset-0 z-0 opacity-70 transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `linear-gradient(to top, rgba(16, 22, 34, 0.95), rgba(16, 22, 34, 0.2)), url('https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              ></div>
              <div className="relative z-10">
                <span className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">Featured Insight</span>
                <h1 className="text-white text-3xl md:text-5xl font-bold mb-4 leading-tight">Understanding Emotional Intelligence in Daily Life</h1>
                <p className="text-slate-300 text-lg mb-6 max-w-xl">Learn how mastering your emotions can transform your professional and personal life.</p>
                <div className="flex items-center gap-3 text-white text-sm">
                  <div className="size-10 rounded-full bg-slate-500 border border-white/20"></div>
                  <div>
                    <p className="font-bold">Dr. Marcus Chen</p>
                    <p className="opacity-60 text-xs">Clinical Psychologist • 8 min read</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex-1">
                <span className="text-primary text-[10px] font-bold uppercase">Top Story</span>
                <h3 className="text-xl font-bold mt-2 leading-tight">10 Practical Tips to Manage High-Functioning Anxiety</h3>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <span>May 12, 2024</span>
                  <a href="#" className="text-primary font-bold flex items-center gap-1">Read <span className="material-symbols-outlined text-sm">arrow_forward</span></a>
                </div>
              </div>
              <div className="bg-primary p-6 rounded-2xl text-white flex-1">
                <h3 className="text-xl font-bold">Join 50,000+ seeking mental clarity</h3>
                <p className="text-white/80 text-sm mt-2">Weekly insights from leading psychologists.</p>
                <button className="w-full bg-white text-primary font-bold py-2.5 rounded-xl mt-4 text-sm hover:bg-slate-100 transition-all">Subscribe</button>
              </div>
            </div>
          </div>
        </section>

        {/* Article Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Latest Articles</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((item) => (
              <ArticleCard key={item.id} {...item} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

// --- Yordamchi Komponentlar ---

const Logo = () => (
  <div className="flex items-center gap-2 text-primary">
    <div className="size-6 text-primary">
      <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
      </svg>
    </div>
    <h2 className="text-xl font-bold tracking-tight">MindWell</h2>
  </div>
);

const ArticleCard = ({ category, title, description, author, readTime, img }) => (
  <div className="group cursor-pointer">
    <div className="aspect-video rounded-2xl overflow-hidden mb-4 relative">
      <img src={img} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" alt={title} />
      <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-900">{category}</span>
    </div>
    <h3 className="text-lg font-bold group-hover:text-primary transition-colors leading-snug">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 text-sm mt-2 line-clamp-2">{description}</p>
    <div className="flex items-center gap-3 mt-4 text-xs font-medium text-slate-500">
      <div className="size-6 rounded-full bg-slate-200"></div>
      <span>{author} • {readTime}</span>
    </div>
  </div>
);

export default Blog;