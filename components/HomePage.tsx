
import React from 'react';
import { Link } from 'react-router-dom';
import { useLang, useVoice, useConfig } from '../App';
import { useData } from '../contexts/DataContext';

const HomePage: React.FC = () => {
  const { t, lang } = useLang();
  const { triggerVoice } = useVoice();
  const { config } = useConfig();
  const { products } = useData();
  
  // Feature highest priced items
  // Create a copy before sorting to avoid mutating state
  const featuredProducts = [...products].sort((a, b) => b.price - a.price).slice(0, 3);

  const categories = [
    { id: 'pillow_top', title: t('catPillowTop'), img: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 'ergonomique', title: t('catErgonomique'), img: 'https://images.unsplash.com/photo-1512918760513-95f19297d7c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 'ortho_medical', title: t('catOrthoMedical'), img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 'orthopedique', title: t('catOrthopedique'), img: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
  ];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://placehold.co/800x600/e2e8f0/475569?text=Nano+Banana";
  };

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Inline Styles for Text Animation */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-600 { animation-delay: 0.6s; }
      `}</style>

      {/* Professional Banner */}
      <div className="relative bg-gradient-to-r from-gray-900 to-brand-900 h-[600px] flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-500/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-white space-y-8">
                <div className="space-y-4">
                  <span className="inline-block px-4 py-1 bg-accent-500/20 text-accent-500 border border-accent-500/30 rounded-full text-sm font-semibold tracking-wider animate-fade-in-up uppercase">
                    NOUVELLE COLLECTION {config.hero.collectionYear}
                  </span>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in-up delay-200">
                     {config.hero.title[lang]}
                  </h1>
                  <p className="text-xl text-gray-300 max-w-lg leading-relaxed animate-fade-in-up delay-400">
                     {config.hero.subtitle[lang]}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-4 animate-fade-in-up delay-600">
                  <Link 
                      to="/shop" 
                      className="bg-accent-500 hover:bg-accent-400 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-accent-500/30 transform hover:-translate-y-1"
                  >
                      {t('heroCTA')}
                  </Link>
                  <button 
                      onClick={triggerVoice}
                      className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center gap-3 hover:gap-4"
                  >
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                      </span>
                      {t('heroVoiceBtn')}
                      <span className="text-xl group-hover:rotate-12 transition-transform">🎙️</span>
                  </button>
                </div>
            </div>

            {/* Hero Image */}
            <div className="hidden lg:flex justify-center relative animate-fade-in-up delay-400">
                 <div className="relative w-full max-w-lg aspect-square">
                     {/* Decorative circle */}
                     <div className="absolute inset-4 border-2 border-white/10 rounded-full animate-spin-slow" style={{ animationDuration: '30s' }}></div>
                     <img 
                        src={config.hero.imageUrl} 
                        alt="Matelas Premium Super Siesta" 
                        className="relative z-10 w-full h-full object-cover rounded-2xl shadow-2xl transform hover:scale-105 transition duration-700 ease-out"
                        style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}
                        onError={handleImageError}
                    />
                 </div>
            </div>
        </div>
      </div>

      {/* Categories Grid - Shifted up slightly less */}
      <div className="container mx-auto px-4 -mt-16 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat) => (
                  <Link 
                    to={`/shop?cat=${cat.id}`} 
                    key={cat.id} 
                    className="group relative h-64 rounded-xl overflow-hidden shadow-xl cursor-pointer transform hover:-translate-y-2 transition-all duration-300 bg-white"
                  >
                      <img 
                        src={cat.img} 
                        alt={`nano banana ${cat.title}`} 
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                        onError={handleImageError} 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                          <h3 className="text-white text-lg font-bold border-l-4 border-accent-500 pl-3 leading-tight mb-2">{cat.title}</h3>
                          <span className="text-accent-500 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">Découvrir &rarr;</span>
                      </div>
                  </Link>
              ))}
          </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-white py-16">
          <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4">{t('whyChooseUs')}</h2>
                  <div className="w-24 h-1 bg-accent-500 mx-auto rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div className="p-8 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                      <div className="text-5xl mb-6 bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto text-brand-600 shadow-sm group-hover:scale-110 transition-transform">🚚</div>
                      <h3 className="font-bold text-xl mb-3 text-brand-900">{t('feature1Title')}</h3>
                      <p className="text-gray-500 leading-relaxed">{t('feature1Desc')}</p>
                  </div>
                  <div className="p-8 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                      <div className="text-5xl mb-6 bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto text-brand-600 shadow-sm group-hover:scale-110 transition-transform">🛡️</div>
                      <h3 className="font-bold text-xl mb-3 text-brand-900">{t('feature2Title')}</h3>
                      <p className="text-gray-500 leading-relaxed">{t('feature2Desc')}</p>
                  </div>
                  <div className="p-8 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                      <div className="text-5xl mb-6 bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto text-brand-600 shadow-sm group-hover:scale-110 transition-transform">💵</div>
                      <h3 className="font-bold text-xl mb-3 text-brand-900">{t('feature3Title')}</h3>
                      <p className="text-gray-500 leading-relaxed">{t('feature3Desc')}</p>
                  </div>
              </div>
          </div>
      </div>

      {/* Featured Products */}
      <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-gray-100 pb-6 gap-4">
             <div>
                <span className="text-accent-500 font-bold uppercase tracking-wider text-sm mb-2 block">Top Sélection</span>
                <h2 className="text-3xl md:text-4xl font-bold text-brand-900">Nos Recommandations</h2>
             </div>
             <Link to="/shop" className="group flex items-center gap-2 text-brand-600 font-bold hover:text-brand-800 transition">
                {t('shop')} 
                <span className="bg-brand-50 p-2 rounded-full group-hover:bg-brand-100 transition">&rarr;</span>
             </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((p) => (
               <Link to={`/product/${p.id}`} key={p.id} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="h-72 overflow-hidden relative">
                     <img 
                        src={p.imageUrl} 
                        alt={`nano banana - ${p.title[lang]}`} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                        onError={handleImageError}
                     />
                     <div className="absolute top-4 left-4 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-md">
                        Promo
                     </div>
                  </div>
                  <div className="p-6">
                     <div className="flex justify-between items-start mb-3">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider border border-gray-200 px-2 py-1 rounded">{t(
                            p.category === 'pillow_top' ? 'catPillowTop' : 
                            p.category === 'ergonomique' ? 'catErgonomique' :
                            p.category === 'ortho_medical' ? 'catOrthoMedical' : 'catOrthopedique'
                        )}</span>
                     </div>
                     <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-brand-600 transition-colors h-14 line-clamp-2 leading-snug">{p.title[lang]}</h3>
                     <p className="text-gray-500 text-sm line-clamp-2 mb-6 h-10">{p.description[lang]}</p>
                     <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-400 font-medium">À partir de</span>
                            <span className="text-2xl font-bold text-brand-900">{p.price} <span className="text-sm font-normal text-gray-500">{t('currency')}</span></span>
                        </div>
                        <span className="bg-brand-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-brand-200 group-hover:bg-brand-700 transition transform group-hover:-translate-y-0.5">
                            {t('buyNow')}
                        </span>
                     </div>
                  </div>
               </Link>
            ))}
         </div>
      </div>
    </div>
  );
};

export default HomePage;
