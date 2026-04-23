
import React from 'react';
import { useLang, useConfig } from '../App';

const PrivacyPolicy: React.FC = () => {
  const { t, lang } = useLang();
  const { config } = useConfig();

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-brand-900 mb-8">{t('privacyPolicy')}</h1>
        
        {/* Render HTML content from Config */}
        <div 
            className="text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: config.pages.privacyPolicy[lang] }} 
        />
      </div>
    </div>
  );
};

export default PrivacyPolicy;
