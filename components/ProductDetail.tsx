
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLang } from '../App';
import { useData } from '../contexts/DataContext';
import SEOHelmet from './SEOHelmet';

const ProductDetail: React.FC = () => {
  const { t, lang } = useLang();
  const { products, placeOrder } = useData();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // Find product based on URL param
  const product = products.find(p => p.id === id);

  useEffect(() => {
      // Only redirect if we have loaded products and still can't find it
      if (products.length > 0 && !product && id) {
          navigate('/shop');
      }
  }, [product, products, id, navigate]);

  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    phone: ''
  });
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('190x160'); // Default size
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Initialize size if default doesn't exist
  useEffect(() => {
    if (product && !product.sizePrices[selectedSize]) {
        // If default preference not found, try to pick 190x160, else first available
        const keys = Object.keys(product.sizePrices);
        if (keys.includes('190x160')) {
             setSelectedSize('190x160');
        } else if (keys.length > 0) {
             setSelectedSize(keys[0]);
        }
    }
  }, [product, selectedSize]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setIsSubmitting(true);
    
    try {
        const unitPrice = product.sizePrices[selectedSize] || product.price;
        const totalPrice = unitPrice * quantity;

        await placeOrder({
            id: `ORD-${Date.now()}`,
            productId: product.id,
            size: selectedSize,
            quantity,
            totalPrice,
            status: 'pending',
            createdAt: Date.now(),
            ...formData
        });
        
        setOrderSuccess(true);
        setFormData({ fullName: '', address: '', phone: '' });
        setQuantity(1);
    } catch (err) {
        console.error("Failed to place order:", err);
        alert("Erreur lors de la commande. Veuillez réessayer.");
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://placehold.co/800x600/e2e8f0/475569?text=Nano+Banana";
  };

  if (!product) return <div className="min-h-screen flex items-center justify-center">{t('loading')}</div>;

  // Determine current unit price based on selected size
  const unitPrice = product.sizePrices[selectedSize] || product.price;
  const totalPrice = unitPrice * quantity;

  // Sort sizes numerically (Width x Length)
  const availableSizes = Object.keys(product.sizePrices).sort((a, b) => {
      const [lenA, widA] = a.split('x').map(Number);
      const [lenB, widB] = b.split('x').map(Number);
      
      // Sort by Length first, then Width
      if (lenA !== lenB) return lenA - lenB;
      return widA - widB;
  });

  return (
    <div className="pb-20">
      <SEOHelmet product={product} />
      
      {/* Hero Section */}
      <div className="relative bg-brand-50 pt-6 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="container mx-auto px-4">
          
          {/* Mobile Title (Visible only on mobile/tablet) */}
          <div className="block lg:hidden mb-6">
            <h1 className="text-3xl font-bold text-gray-900 leading-tight">
              {product.title[lang]}
            </h1>
            <p className="text-brand-600 font-bold mt-2 text-xl">
               {unitPrice} {t('currency')}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
            
            {/* Product Image */}
            <div className="w-full lg:w-1/2 relative lg:sticky lg:top-24">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
                <img 
                  src={product.imageUrl} 
                  alt={`supersiesta product - ${product.title[lang]}`} 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition duration-700 max-h-[500px]"
                  onError={handleImageError}
                />
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur text-brand-900 px-6 py-3 rounded-lg font-bold shadow-lg text-xl hidden lg:block">
                  {unitPrice} {t('currency')}
                </div>
              </div>
            </div>

            {/* Product Details & Form */}
            <div className="w-full lg:w-1/2 pt-4 lg:pt-0">
              
              {/* Desktop Title (Hidden on mobile) */}
              <h1 className="hidden lg:block text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {product.title[lang]}
              </h1>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {product.description[lang]}
              </p>

              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-accent-500">★</span> {t('featuresTitle')}
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.features[lang].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-md shadow-sm border border-gray-100">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Simplified "One-Page" Checkout Form */}
              <div id="order-form" className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100 ring-4 ring-brand-50/50">
                <h2 className="text-xl font-bold text-brand-900 mb-4 border-b pb-2">
                  {t('orderTitle')}
                </h2>
                
                {orderSuccess ? (
                  <div className="bg-green-50 text-green-800 p-8 rounded-lg text-center animate-pulse border border-green-200">
                    <span className="text-5xl block mb-4">🎉</span>
                    <h3 className="font-bold text-xl mb-2">Merci !</h3>
                    <p className="">{t('successOrder')}</p>
                    <button 
                        onClick={() => setOrderSuccess(false)}
                        className="mt-4 text-sm underline text-green-700 hover:text-green-900"
                    >
                        Nouvelle commande
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    
                    {/* Size Selector */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">{t('size')}</label>
                        <select
                            value={selectedSize}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition outline-none bg-white text-gray-900"
                        >
                            {availableSizes.map(size => (
                                <option key={size} value={size}>
                                    {size} cm - {product.sizePrices[size]} {t('currency')}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Quantity & Total Row */}
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-2 flex items-center justify-between">
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-bold text-gray-700">{t('quantity')}</label>
                            <div className="flex items-center">
                                <button 
                                    type="button" 
                                    onClick={decrementQuantity}
                                    className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 transition text-gray-600 font-bold shadow-sm"
                                >
                                    -
                                </button>
                                <div className="w-14 h-10 flex items-center justify-center bg-white border-y border-gray-300 font-bold text-gray-900 text-lg">
                                    {quantity}
                                </div>
                                <button 
                                    type="button" 
                                    onClick={incrementQuantity}
                                    className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 transition text-gray-600 font-bold shadow-sm"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider font-semibold">{t('total')}</div>
                            <div className="text-2xl font-bold text-brand-600 leading-none">
                                {totalPrice} <span className="text-sm text-gray-400">{t('currency')}</span>
                            </div>
                        </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('nameLabel')}</label>
                      <input 
                        type="text" 
                        name="fullName"
                        required 
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition outline-none bg-white text-gray-900 placeholder-gray-400"
                        placeholder="Ex: Mohamed Ben Salah"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('phoneLabel')}</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required 
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition outline-none text-left bg-white text-gray-900 placeholder-gray-400" 
                        dir="ltr"
                        placeholder="+216 00 000 000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('addressLabel')}</label>
                      <textarea 
                        name="address"
                        required 
                        value={formData.address}
                        onChange={handleInputChange}
                        rows={2}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition outline-none bg-white text-gray-900 placeholder-gray-400"
                        placeholder="Ex: 12 Rue de la Liberté, Tunis"
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-500/30 transform hover:-translate-y-1 transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 text-lg"
                    >
                      {isSubmitting ? (
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      ) : (
                        <span>🛒 {t('buyNow')} • {totalPrice} {t('currency')}</span>
                      )}
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-2 flex justify-center items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                      Paiement à la livraison sécurisé / الدفع عند الاستلام
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
