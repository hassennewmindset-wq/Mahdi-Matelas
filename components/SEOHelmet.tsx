import React from 'react';
import { Product } from '../types';
import { useLang } from '../App';

interface SEOProps {
  product?: Product;
}

const SEOHelmet: React.FC<SEOProps> = ({ product }) => {
  const { lang, t } = useLang();

  // Basic Schema.org for Organization
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Super Siesta",
    "url": "https://supersiesta.tn",
    "logo": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=150&q=80",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+216-71-000-000",
      "contactType": "customer service"
    }
  };

  // Product Schema
  const productSchema = product ? {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.title[lang],
    "image": product.imageUrl,
    "description": product.description[lang],
    "brand": {
      "@type": "Brand",
      "name": "Super Siesta"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "TND",
      "price": product.price,
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition"
    }
  } : null;

  return (
    <div style={{display: 'none'}}>
      {/* In a real app with React Helmet, these would go in <head> */}
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      {productSchema && (
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
      )}
    </div>
  );
};

export default SEOHelmet;