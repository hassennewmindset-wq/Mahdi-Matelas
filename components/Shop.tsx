
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../App';
import { useData } from '../contexts/DataContext';
import { Category } from '../types';

const Shop: React.FC = () => {
  const { t, lang } = useLang();
  const { products } = useData();
  const location = useLocation();
  const [filter, setFilter] = useState<Category | 'all'>('all');

  // Handle query param filtering
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat');
    if (cat && ['pillow_top', 'ergonomique', 'ortho_medical', 'orthopedique'].includes(cat)) {
        setFilter(cat as Category);
    }
  }, [location]);

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  const categories: { id: Category | 'all', label: string }[] = [
    { id: 'all', label: t('filterAll') },
    { id: 'pillow_top', label: t('catPillowTop') },
    { id: 'ergonomique', label: t('catErgonomique') },
    { id: 'ortho_medical', label: t('catOrthoMedical') },
    { id: 'orthopedique', label: t('catOrthopedique') },
  ];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://placehold.co/600x400/e2e8f0/475569?text=Nano+Banana";
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-brand-900 mb-4">{t('shop')}</h1>
            <div className="flex flex-wrap justify-center gap-3">
                {categories.map((c) => (
                    <button
                        key={c.id}
                        onClick={() => setFilter(c.id)}
                        className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                            filter === c.id 
                            ? 'bg-brand-600 text-white shadow-lg transform scale-105' 
                            : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                        }`}
                    >
                        {c.label}
                    </button>
                ))}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((p) => (
               <Link to={`/product/${p.id}`} key={p.id} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
                  <div className="h-64 overflow-hidden relative bg-gray-100">
                     <img 
                        src={p.imageUrl} 
                        alt={`nano banana - ${p.title[lang]}`} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                        onError={handleImageError}
                     />
                     <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-sm font-bold shadow text-brand-900 z-10">
                        {p.price} {t('currency')}
                     </div>
                     {p.category === 'ortho_medical' && (
                         <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase z-10">
                             Medical
                         </div>
                     )}
                     {p.category === 'pillow_top' && (
                         <div className="absolute top-4 left-4 bg-accent-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase z-10">
                             Luxury
                         </div>
                     )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                     <div className="mb-4 flex-1">
                        <h3 className="font-bold text-lg mb-3 text-gray-900 group-hover:text-brand-600 transition-colors leading-snug">{p.title[lang]}</h3>
                        <p className="text-gray-500 text-sm line-clamp-2">{p.description[lang]}</p>
                     </div>
                     <div className="pt-4 border-t border-gray-100 mt-auto">
                         <button className="w-full bg-brand-50 hover:bg-brand-600 hover:text-white text-brand-700 font-bold py-3 rounded-xl transition text-sm">
                             {t('viewDetails')}
                         </button>
                     </div>
                  </div>
               </Link>
            ))}
            {filteredProducts.length === 0 && (
                <div className="col-span-full text-center py-20 text-gray-400">
                    <p className="text-xl">Aucun produit trouvé dans cette catégorie.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
