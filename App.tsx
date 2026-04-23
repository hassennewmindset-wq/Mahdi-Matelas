
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './components/HomePage';
import Shop from './components/Shop';
import ProductDetail from './components/ProductDetail';
import AdminDashboard from './components/AdminDashboard';
import ContactPage from './components/ContactPage';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import { TRANSLATIONS, DEFAULT_SITE_CONFIG } from './constants';
import { LangContextType, Language, VoiceContextType, ConfigContextType, SiteConfig } from './types';
import { DataProvider, useData } from './contexts/DataContext';

const LangContext = createContext<LangContextType | undefined>(undefined);
const VoiceContext = createContext<VoiceContextType | undefined>(undefined);
const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const useLang = () => {
  const context = useContext(LangContext);
  if (!context) throw new Error("useLang must be used within a LangProvider");
  return context;
};

export const useVoice = () => {
  const context = useContext(VoiceContext);
  if (!context) throw new Error("useVoice must be used within a VoiceProvider");
  return context;
};

export const useConfig = () => {
    const context = useContext(ConfigContext);
    if (!context) throw new Error("useConfig must be used within a ConfigProvider");
    return context;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Wrapper component to provide contexts that depend on DataContext
const AppContent: React.FC = () => {
    const { saveSiteConfig } = useData();
    const { config, updateConfig } = useConfig();
    
    // We override the updateConfig from ConfigContext to also save to DB
    const handleConfigUpdate = async (newConfig: SiteConfig) => {
        updateConfig(newConfig); // Update local state
        await saveSiteConfig(newConfig); // Save to Supabase
    };

    return (
        <ConfigContext.Provider value={{ config, updateConfig: handleConfigUpdate }}>
             <Router>
                <ScrollToTop />
                <Layout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                    <Route path="/terms" element={<TermsConditions />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                </Routes>
                </Layout>
            </Router>
        </ConfigContext.Provider>
    );
}

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('fr');
  const [hasApiKey, setHasApiKey] = useState(false);
  
  // Site Configuration State
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  
  // Voice State Management
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [voiceTriggerCount, setVoiceTriggerCount] = useState(0);

  useEffect(() => {
    const checkApiKey = async () => {
      if (window.aistudio && window.aistudio.hasSelectedApiKey) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(hasKey);
      } else {
        // If not in AI Studio environment, assume true or handle differently
        setHasApiKey(true);
      }
    };
    checkApiKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  const openVoice = () => setIsVoiceOpen(true);
  const closeVoice = () => setIsVoiceOpen(false);
  
  const triggerVoice = () => {
      setIsVoiceOpen(true);
      setVoiceTriggerCount(prev => prev + 1);
  };

  const t = (key: string) => {
    return (TRANSLATIONS[lang] as any)[key] || key;
  };

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.body.dir = dir; 
  }, [lang, dir]);

  if (!hasApiKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">API Key Required</h1>
          <p className="text-gray-600 mb-6">
            This application uses the Gemini Live API, which requires a paid Google Cloud project API key.
            Please select your API key to continue.
          </p>
          <button
            onClick={handleSelectKey}
            className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Select API Key
          </button>
          <p className="mt-4 text-sm text-gray-500">
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Learn more about billing
            </a>
          </p>
        </div>
      </div>
    );
  }

  return (
    // DataProvider manages fetching Config from Supabase and calling setConfig
    <DataProvider onConfigLoad={setConfig}>
        <ConfigContext.Provider value={{ config, updateConfig: setConfig }}>
            <LangContext.Provider value={{ lang, setLang, t, dir }}>
            <VoiceContext.Provider value={{ 
                isOpen: isVoiceOpen, 
                setIsOpen: setIsVoiceOpen, 
                openVoice, 
                closeVoice,
                triggerVoice,
                voiceTriggerCount
            }}>
                <AppContent />
            </VoiceContext.Provider>
            </LangContext.Provider>
        </ConfigContext.Provider>
    </DataProvider>
  );
};

export default App;
