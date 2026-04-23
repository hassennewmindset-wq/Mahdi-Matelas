
import React, { useState } from 'react';
import { useLang, useConfig } from '../App';
import VoiceWidget from './VoiceWidget';
import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t, lang, setLang, dir } = useLang();
  const { config } = useConfig();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu when route changes
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <div className={`min-h-screen flex flex-col font-sans ${lang === 'ar' ? 'font-arabic' : ''}`}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img 
              src={config.logoUrl} 
              alt="Super Siesta" 
              className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 rtl:gap-8">
            <Link to="/" className="text-gray-600 hover:text-brand-600 font-bold transition-colors">{t('home')}</Link>
            <Link to="/shop" className="text-gray-600 hover:text-brand-600 font-bold transition-colors">{t('shop')}</Link>
            <Link to="/contact" className="text-gray-600 hover:text-brand-600 font-bold transition-colors">{t('contact')}</Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
              className="px-3 py-1 rounded-full border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <span>{lang === 'fr' ? '🇹🇳 AR' : '🇫🇷 FR'}</span>
            </button>
            <Link to="/admin" className="text-xs text-gray-400 hover:text-brand-600">
              Admin
            </Link>
          </div>

          {/* Mobile Menu Toggle (3 Dots) */}
          <div className="flex items-center gap-4 md:hidden">
             <button 
                onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
                className="px-2 py-1 rounded border border-gray-200 text-xs font-bold"
             >
                {lang === 'fr' ? 'AR' : 'FR'}
             </button>
             <button 
               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
               className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition"
               aria-label="Menu"
             >
               <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path>
               </svg>
             </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl py-4 px-6 flex flex-col gap-4 animate-fade-in-down origin-top z-40">
             <Link to="/" className="text-lg font-bold text-gray-800 py-2 border-b border-gray-50">{t('home')}</Link>
             <Link to="/shop" className="text-lg font-bold text-gray-800 py-2 border-b border-gray-50">{t('shop')}</Link>
             <Link to="/contact" className="text-lg font-bold text-gray-800 py-2 border-b border-gray-50">{t('contact')}</Link>
             <Link to="/admin" className="text-sm text-gray-400 py-2">Admin Dashboard</Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-brand-900 text-white pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-1">
              <div className="mb-4 bg-white p-2 rounded-lg w-fit">
                 <img 
                    src={config.logoUrl}
                    alt="Super Siesta Logo" 
                    className="h-12 w-auto object-contain"
                 />
              </div>
              <p className="text-brand-100 text-sm leading-relaxed">
                {config.footer.description[lang]}
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t('contact')}</h4>
              <ul className="space-y-2 text-brand-100 text-sm">
                <li>📞 {config.contact.phone}</li>
                <li>📧 {config.contact.email}</li>
                <li className="leading-relaxed">📍 {config.contact.address}</li>
              </ul>
            </div>
             <div>
              <h4 className="font-bold mb-4">{t('links')}</h4>
              <ul className="space-y-2 text-brand-100 text-sm flex flex-col">
                <Link to="/privacy" className="hover:text-white transition">{t('privacyPolicy')}</Link>
                <Link to="/terms" className="hover:text-white transition">{t('termsConditions')}</Link>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Social</h4>
              <div className="flex gap-4">
                {/* Social Placeholders */}
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition cursor-pointer">FB</div>
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition cursor-pointer">IG</div>
              </div>
            </div>
          </div>
          <div className="border-t border-brand-700 pt-6 text-center text-xs text-brand-300">
            &copy; {new Date().getFullYear()} Super Siesta. All rights reserved.
          </div>
        </div>
      </footer>

      {/* AI Chat Widget */}
      <VoiceWidget />
    </div>
  );
};

export default Layout;
