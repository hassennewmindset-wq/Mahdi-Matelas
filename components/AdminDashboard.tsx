
import React, { useState, useEffect } from 'react';
import { Product, Order, Category } from '../types';
import { useLang, useConfig } from '../App';
import { useData } from '../contexts/DataContext';

type Tab = 'products' | 'orders' | 'content';

const INITIAL_PRODUCT: Product = {
  id: '',
  category: 'orthopedique',
  title: { fr: '', ar: '' },
  description: { fr: '', ar: '' },
  price: 0,
  sizePrices: { '190x160': 0 },
  imageUrl: '',
  features: { fr: [], ar: [] }
};

const AdminDashboard: React.FC = () => {
  const { t, lang } = useLang();
  const { config, updateConfig } = useConfig();
  const { 
    orders, 
    products, 
    loading: dbLoading,
    deleteOrder, 
    updateOrderStatus, 
    deleteProduct, 
    addProduct,
    updateProduct,
    refreshData,
    seedDatabase
  } = useData();
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState<{question: string, answer: number}>({question: '', answer: 0});
  const [userAnswer, setUserAnswer] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('orders');
  
  // Content Edit State
  const [editConfig, setEditConfig] = useState(config);

  // Product Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product>(INITIAL_PRODUCT);
  const [isEditing, setIsEditing] = useState(false);
  
  // Helper for size prices management in modal
  const [sizeInput, setSizeInput] = useState('');
  const [priceInput, setPriceInput] = useState('');

  // UI States for Custom Modals (replacing window.confirm/alert)
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
      isOpen: boolean;
      title: string;
      message: string;
      onConfirm: () => Promise<void>;
  } | null>(null);

  useEffect(() => {
    generateCaptcha();
  }, []);

  // Sync editConfig when global config changes (e.g. after DB fetch)
  useEffect(() => {
      setEditConfig(config);
  }, [config]);

  // Automatic DB Refresh on Login
  useEffect(() => {
      if (isAuthenticated) {
          refreshData();
      }
  }, [isAuthenticated]);

  // Helper to show notifications
  const showToast = (message: string, type: 'success' | 'error') => {
      setToast({ message, type });
      setTimeout(() => setToast(null), 3000);
  };

  const generateCaptcha = () => {
      const a = Math.floor(Math.random() * 10) + 1;
      const b = Math.floor(Math.random() * 10) + 1;
      setCaptcha({
          question: `Combien font ${a} + ${b} ?`,
          answer: a + b
      });
      setUserAnswer('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(userAnswer) !== captcha.answer) {
        showToast("Vérification robot incorrecte. Réessayez.", 'error');
        generateCaptcha();
        return;
    }
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      showToast("Mot de passe incorrect", 'error');
      generateCaptcha();
    }
  };

  // --- ORDER ACTIONS ---
  const handleStatusChange = async (orderId: string, newStatus: Order['status']) => {
    try {
        await updateOrderStatus(orderId, newStatus);
        showToast("Statut mis à jour", 'success');
    } catch (e) {
        showToast("Erreur lors de la mise à jour", 'error');
    }
  };

  const handleDeleteOrder = (id: string) => {
    setConfirmModal({
        isOpen: true,
        title: "Supprimer la commande",
        message: "Voulez-vous vraiment supprimer cette commande ? Cette action est irréversible.",
        onConfirm: async () => {
            try {
                await deleteOrder(id);
                showToast("Commande supprimée avec succès", 'success');
            } catch (e) {
                console.error(e);
                showToast("Erreur lors de la suppression", 'error');
            }
        }
    });
  };

  // --- PRODUCT ACTIONS ---
  const handleSeedDatabase = () => {
      setConfirmModal({
          isOpen: true,
          title: "Charger la Démo",
          message: "Attention : Cette action va réinitialiser la base de données des produits avec le catalogue par défaut. Voulez-vous continuer ?",
          onConfirm: async () => {
              try {
                  await seedDatabase();
                  showToast("Produits chargés avec succès !", 'success');
              } catch (e) {
                  showToast("Erreur lors du chargement.", 'error');
              }
          }
      });
  };

  const openAddProductModal = () => {
      setCurrentProduct({
          ...INITIAL_PRODUCT,
          id: `prod-${Date.now()}` // Auto-gen ID for new products
      });
      setIsEditing(false);
      setIsProductModalOpen(true);
  };

  const openEditProductModal = (product: Product) => {
      setCurrentProduct({...product}); // Deep copy if needed, shallow is usually ok for simple edits
      setIsEditing(true);
      setIsProductModalOpen(true);
  };

  const handleSaveProduct = async () => {
      try {
          if (isEditing) {
              await updateProduct(currentProduct);
          } else {
              await addProduct(currentProduct);
          }
          setIsProductModalOpen(false);
          showToast(isEditing ? "Produit mis à jour !" : "Produit ajouté !", 'success');
      } catch (e) {
          console.error(e);
          showToast("Erreur lors de l'enregistrement", 'error');
      }
  };

  const handleDeleteProduct = (id: string) => {
    setConfirmModal({
        isOpen: true,
        title: "Supprimer le produit",
        message: "Êtes-vous sûr de vouloir supprimer ce produit ?",
        onConfirm: async () => {
            try {
                await deleteProduct(id);
                showToast("Produit supprimé", 'success');
            } catch (e) {
                console.error(e);
                showToast("Erreur lors de la suppression", 'error');
            }
        }
    });
  };

  // Product Form Helpers
  const addSizePrice = () => {
      if (sizeInput && priceInput) {
          setCurrentProduct(prev => ({
              ...prev,
              sizePrices: { ...prev.sizePrices, [sizeInput]: parseFloat(priceInput) }
          }));
          setSizeInput('');
          setPriceInput('');
      }
  };

  const removeSizePrice = (size: string) => {
      const newSizes = { ...currentProduct.sizePrices };
      delete newSizes[size];
      setCurrentProduct(prev => ({ ...prev, sizePrices: newSizes }));
  };

  const handleFeatureChange = (lang: 'fr' | 'ar', text: string) => {
      // Split by new line to create array
      const features = text.split('\n').filter(f => f.trim() !== '');
      setCurrentProduct(prev => ({
          ...prev,
          features: { ...prev.features, [lang]: features }
      }));
  };

  // --- CONFIG ACTIONS ---
  const handleSaveConfig = async () => {
      try {
        await updateConfig(editConfig);
        showToast("Configuration sauvegardée dans la BDD", 'success');
      } catch (e) {
        showToast("Erreur lors de la sauvegarde", 'error');
      }
  };

  // --- RENDER HELPERS ---
  const getProductName = (id: string) => {
      const p = products.find(prod => prod.id === id);
      return p ? p.title[lang] : id;
  };

  const getStatusColor = (status: Order['status']) => {
      switch(status) {
          case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
          case 'confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
          case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
          case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
          default: return 'bg-gray-100 text-gray-800';
      }
  };

  // --- LOGIN SCREEN ---
  if (!isAuthenticated) {
     return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50 relative">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-center text-brand-900">{t('adminLogin')}</h2>
          <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white text-gray-900 focus:ring-2 focus:ring-brand-500 outline-none transition" placeholder="admin123" />
          </div>
          <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Sécurité : {captcha.question}</label>
              <input type="number" value={userAnswer} onChange={(e) => setUserAnswer(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white text-gray-900 focus:ring-2 focus:ring-brand-500 outline-none transition" placeholder="Votre réponse" />
          </div>
          <button type="submit" className="w-full bg-brand-600 text-white py-3 rounded-lg font-bold hover:bg-brand-700 transition shadow-md">Entrer</button>
        </form>
        
        {/* Toast Container (for login errors) */}
        {toast && (
            <div className={`absolute bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white font-medium animate-bounce ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
                {toast.message}
            </div>
        )}
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen relative">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                {t('admin')}
                {dbLoading && <span className="text-sm font-normal text-brand-600 animate-pulse bg-brand-50 px-2 py-1 rounded-full">Syncronisation...</span>}
            </h1>
            <p className="text-gray-500 text-sm">Dashboard de gestion Super Siesta (Mode Connecté)</p>
        </div>
        <div className="flex bg-white p-1 rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
            <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 rounded-md font-medium transition-all whitespace-nowrap ${activeTab === 'orders' ? 'bg-brand-600 text-white shadow' : 'text-gray-600 hover:bg-gray-50'}`}>{t('tabOrders')}</button>
            <button onClick={() => setActiveTab('products')} className={`px-4 py-2 rounded-md font-medium transition-all whitespace-nowrap ${activeTab === 'products' ? 'bg-brand-600 text-white shadow' : 'text-gray-600 hover:bg-gray-50'}`}>{t('tabProducts')}</button>
            <button onClick={() => setActiveTab('content')} className={`px-4 py-2 rounded-md font-medium transition-all whitespace-nowrap ${activeTab === 'content' ? 'bg-brand-600 text-white shadow' : 'text-gray-600 hover:bg-gray-50'}`}>{t('tabContent')}</button>
             <button onClick={() => refreshData()} className={`px-4 py-2 rounded-md font-medium transition-all whitespace-nowrap text-brand-600 hover:bg-gray-50`} title="Forcer la mise à jour">🔄</button>
        </div>
      </div>

      {/* --- ORDERS TAB --- */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
             <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                <h2 className="font-bold text-gray-700">{t('manageOrders')}</h2>
                <span className="text-xs text-gray-400 font-mono">{orders.length} commandes trouvées</span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold tracking-wider">
                        <tr>
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Client</th>
                            <th className="px-6 py-4">Adresse</th>
                            <th className="px-6 py-4">Détails</th>
                            <th className="px-6 py-4">Total</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 font-mono text-xs text-gray-400">{order.id.slice(0,8)}...</td>
                                <td className="px-6 py-4">
                                    <div className="font-bold text-gray-900">{order.fullName}</div>
                                    <div className="text-gray-500 text-xs">{order.phone}</div>
                                </td>
                                <td className="px-6 py-4 max-w-xs">
                                    <div className="text-gray-600 text-xs break-words">{order.address}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-brand-700 font-medium">{getProductName(order.productId)}</div>
                                    <div className="text-gray-500 text-xs">{order.size} | x{order.quantity}</div>
                                </td>
                                <td className="px-6 py-4 font-bold text-gray-900">{order.totalPrice} DT</td>
                                <td className="px-6 py-4">
                                    <select value={order.status} onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])} className={`px-2 py-1 rounded-full text-xs font-bold border outline-none cursor-pointer appearance-none ${getStatusColor(order.status)} bg-white`}>
                                        <option value="pending">{t('statusPending')}</option>
                                        <option value="confirmed">{t('statusConfirmed')}</option>
                                        <option value="delivered">{t('statusDelivered')}</option>
                                        <option value="cancelled">{t('statusCancelled')}</option>
                                    </select>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button 
                                        onClick={() => handleDeleteOrder(order.id)} 
                                        className="text-red-400 hover:text-red-600 transition p-2 bg-red-50 hover:bg-red-100 rounded-full" 
                                        title="Supprimer"
                                    >
                                        🗑️
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {orders.length === 0 && <div className="p-10 text-center text-gray-400">Aucune commande pour le moment.</div>}
            </div>
        </div>
      )}

      {/* --- PRODUCTS TAB --- */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex flex-wrap justify-between items-center bg-gray-50/50 gap-4">
                <div className="flex items-center gap-4">
                    <h2 className="font-bold text-gray-700">{t('manageProducts')}</h2>
                    <button 
                        onClick={handleSeedDatabase}
                        className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded-full transition flex items-center gap-1"
                        title="Réinitialiser avec le catalogue par défaut (DB)"
                    >
                        ⚡ Reset DB
                    </button>
                </div>
                <button onClick={openAddProductModal} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2 text-sm font-bold shadow-sm">
                    <span>+</span> {t('addProduct')}
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold tracking-wider">
                    <tr>
                    <th className="px-6 py-4 w-20">Image</th>
                    <th className="px-6 py-4 w-48">Produit</th>
                    <th className="px-6 py-4 w-32">Catégorie</th>
                    <th className="px-6 py-4 w-32">Prix Base</th>
                    <th className="px-6 py-4 w-32">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                    {products.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50 transition group">
                        <td className="px-6 py-4">
                           <img src={product.imageUrl} alt="thumbnail" className="w-12 h-12 rounded-lg object-cover border border-gray-200 shadow-sm" />
                        </td>
                        <td className="px-6 py-4 font-bold text-gray-900">{product.title.fr}</td>
                        <td className="px-6 py-4 text-gray-500 text-xs uppercase">{product.category}</td>
                        <td className="px-6 py-4 font-medium text-brand-600">{product.price} DT</td>
                        <td className="px-6 py-4">
                            <div className="flex gap-2">
                                <button onClick={() => openEditProductModal(product)} className="text-blue-600 hover:text-blue-800 font-medium px-2 py-1 bg-blue-50 rounded hover:bg-blue-100 transition">Edit</button>
                                <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:text-red-800 font-medium px-2 py-1 bg-red-50 rounded hover:bg-red-100 transition">Delete</button>
                            </div>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
        </div>
      )}

      {/* --- CONTENT MANAGEMENT TAB (CMS) --- */}
      {activeTab === 'content' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-gray-700 text-xl">{t('manageContent')}</h2>
                <button onClick={handleSaveConfig} className="bg-accent-500 hover:bg-accent-400 text-white px-6 py-2 rounded-lg font-bold shadow-md transition transform hover:scale-105">Enregistrer les modifications</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Hero Config */}
                <div className="space-y-4">
                    <h3 className="font-bold text-brand-900 border-b pb-2 mb-4">Bannière Principale (Hero)</h3>
                    <div><label className="block text-sm font-medium text-gray-600 mb-1">Année Collection</label><input type="text" className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900" value={editConfig.hero.collectionYear} onChange={(e) => setEditConfig({...editConfig, hero: {...editConfig.hero, collectionYear: e.target.value}})}/></div>
                    <div><label className="block text-sm font-medium text-gray-600 mb-1">Titre (FR)</label><input type="text" className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900" value={editConfig.hero.title.fr} onChange={(e) => setEditConfig({...editConfig, hero: {...editConfig.hero, title: {...editConfig.hero.title, fr: e.target.value}}})}/></div>
                    <div><label className="block text-sm font-medium text-gray-600 mb-1">Titre (AR)</label><input type="text" className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 text-right" dir="rtl" value={editConfig.hero.title.ar} onChange={(e) => setEditConfig({...editConfig, hero: {...editConfig.hero, title: {...editConfig.hero.title, ar: e.target.value}}})}/></div>
                    <div><label className="block text-sm font-medium text-gray-600 mb-1">Sous-titre (FR)</label><textarea className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900" value={editConfig.hero.subtitle.fr} onChange={(e) => setEditConfig({...editConfig, hero: {...editConfig.hero, subtitle: {...editConfig.hero.subtitle, fr: e.target.value}}})}/></div>
                    <div><label className="block text-sm font-medium text-gray-600 mb-1">Image URL (Banner)</label><input type="text" className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 text-xs" value={editConfig.hero.imageUrl} onChange={(e) => setEditConfig({...editConfig, hero: {...editConfig.hero, imageUrl: e.target.value}})}/></div>
                </div>

                {/* Contact & Footer Config */}
                <div className="space-y-4">
                    <h3 className="font-bold text-brand-900 border-b pb-2 mb-4">Contact & Pied de page</h3>
                    <div><label className="block text-sm font-medium text-gray-600 mb-1">Logo URL</label><input type="text" className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 text-xs" value={editConfig.logoUrl} onChange={(e) => setEditConfig({...editConfig, logoUrl: e.target.value})}/></div>
                    <div><label className="block text-sm font-medium text-gray-600 mb-1">Description Footer (FR)</label><textarea className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900" value={editConfig.footer.description.fr} onChange={(e) => setEditConfig({...editConfig, footer: {...editConfig.footer, description: {...editConfig.footer.description, fr: e.target.value}}})}/></div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <h4 className="font-bold text-gray-700 mb-3 text-sm uppercase">Page Contact</h4>
                        <div className="mb-3"><label className="block text-sm font-medium text-gray-600 mb-1">Téléphone</label><input type="text" className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900" value={editConfig.contact.phone} onChange={(e) => setEditConfig({...editConfig, contact: {...editConfig.contact, phone: e.target.value}})}/></div>
                        <div className="mb-3"><label className="block text-sm font-medium text-gray-600 mb-1">Email</label><input type="text" className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900" value={editConfig.contact.email} onChange={(e) => setEditConfig({...editConfig, contact: {...editConfig.contact, email: e.target.value}})}/></div>
                        <div><label className="block text-sm font-medium text-gray-600 mb-1">Adresse Complète</label><textarea rows={3} className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900" value={editConfig.contact.address} onChange={(e) => setEditConfig({...editConfig, contact: {...editConfig.contact, address: e.target.value}})}/></div>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* --- PRODUCT ADD/EDIT MODAL --- */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col">
                <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
                    <h2 className="text-2xl font-bold text-gray-800">{isEditing ? "Modifier le Produit" : "Ajouter un Produit"}</h2>
                    <button onClick={() => setIsProductModalOpen(false)} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
                </div>
                
                <div className="p-6 space-y-6">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">ID Unique</label>
                            <input 
                                type="text" 
                                className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900" 
                                value={currentProduct.id} 
                                onChange={(e) => setCurrentProduct({...currentProduct, id: e.target.value})}
                                disabled={isEditing} // Prevent ID change on edit to avoid breaking relations
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Catégorie</label>
                            <select 
                                className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900"
                                value={currentProduct.category}
                                onChange={(e) => setCurrentProduct({...currentProduct, category: e.target.value as Category})}
                            >
                                <option value="orthopedique">Orthopédique</option>
                                <option value="ortho_medical">Ortho-Médical</option>
                                <option value="ergonomique">Ergonomique</option>
                                <option value="pillow_top">Pillow Top</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Titre (Français)</label>
                            <input 
                                type="text" 
                                className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900"
                                value={currentProduct.title.fr}
                                onChange={(e) => setCurrentProduct({...currentProduct, title: {...currentProduct.title, fr: e.target.value}})}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 text-right">Titre (Arabe)</label>
                            <input 
                                type="text" 
                                className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 text-right"
                                dir="rtl"
                                value={currentProduct.title.ar}
                                onChange={(e) => setCurrentProduct({...currentProduct, title: {...currentProduct.title, ar: e.target.value}})}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Description (Français)</label>
                        <textarea 
                            className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900"
                            rows={3}
                            value={currentProduct.description.fr}
                            onChange={(e) => setCurrentProduct({...currentProduct, description: {...currentProduct.description, fr: e.target.value}})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 text-right">Description (Arabe)</label>
                        <textarea 
                            className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 text-right"
                            rows={3}
                            dir="rtl"
                            value={currentProduct.description.ar}
                            onChange={(e) => setCurrentProduct({...currentProduct, description: {...currentProduct.description, ar: e.target.value}})}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Prix de Base (190x160)</label>
                            <input 
                                type="number" 
                                className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900"
                                value={currentProduct.price}
                                onChange={(e) => setCurrentProduct({...currentProduct, price: parseFloat(e.target.value)})}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">URL Image</label>
                            <input 
                                type="text" 
                                className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 text-xs"
                                value={currentProduct.imageUrl}
                                onChange={(e) => setCurrentProduct({...currentProduct, imageUrl: e.target.value})}
                            />
                        </div>
                    </div>

                    {/* Features Editor */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Caractéristiques (FR - 1 par ligne)</label>
                            <textarea 
                                className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 font-mono text-xs"
                                rows={5}
                                value={currentProduct.features.fr.join('\n')}
                                onChange={(e) => handleFeatureChange('fr', e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 text-right">Caractéristiques (AR - 1 par ligne)</label>
                            <textarea 
                                className="w-full border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 font-mono text-xs text-right"
                                rows={5}
                                dir="rtl"
                                value={currentProduct.features.ar.join('\n')}
                                onChange={(e) => handleFeatureChange('ar', e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Size Prices Manager */}
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <label className="block text-sm font-bold text-gray-700 mb-4">Prix par Taille</label>
                        <div className="flex gap-2 mb-4">
                            <input 
                                type="text" 
                                placeholder="Taille (ex: 190x90)" 
                                className="border border-gray-300 rounded px-3 py-2 flex-1 bg-white text-gray-900"
                                value={sizeInput}
                                onChange={(e) => setSizeInput(e.target.value)}
                            />
                            <input 
                                type="number" 
                                placeholder="Prix" 
                                className="border border-gray-300 rounded px-3 py-2 w-32 bg-white text-gray-900"
                                value={priceInput}
                                onChange={(e) => setPriceInput(e.target.value)}
                            />
                            <button onClick={addSizePrice} className="bg-green-600 text-white px-4 rounded font-bold hover:bg-green-700">+</button>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                            {Object.entries(currentProduct.sizePrices).map(([size, price]) => (
                                <div key={size} className="bg-white px-3 py-1 rounded border border-gray-300 flex justify-between items-center text-sm shadow-sm">
                                    <span className="text-gray-900"><b>{size}</b>: {price}</span>
                                    <button onClick={() => removeSizePrice(size)} className="text-red-500 font-bold ml-2 hover:bg-red-50 rounded px-1">&times;</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t bg-gray-50 sticky bottom-0 flex justify-end gap-4">
                    <button onClick={() => setIsProductModalOpen(false)} className="px-6 py-2 border border-gray-300 rounded text-gray-600 font-bold hover:bg-white bg-white">Annuler</button>
                    <button onClick={handleSaveProduct} className="px-6 py-2 bg-brand-600 text-white rounded font-bold hover:bg-brand-700 shadow-md">Enregistrer</button>
                </div>
            </div>
        </div>
      )}

      {/* --- CUSTOM CONFIRMATION MODAL --- */}
      {confirmModal && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full animate-fade-in-down">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{confirmModal.title}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">{confirmModal.message}</p>
                <div className="flex justify-end gap-3">
                    <button 
                        onClick={() => setConfirmModal(null)} 
                        className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50"
                    >
                        Annuler
                    </button>
                    <button 
                        onClick={async () => {
                            await confirmModal.onConfirm();
                            setConfirmModal(null);
                        }} 
                        className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 shadow-md"
                    >
                        Confirmer
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* --- TOAST NOTIFICATIONS --- */}
      {toast && (
          <div className={`fixed bottom-6 right-6 px-6 py-3 rounded-xl shadow-xl text-white font-medium flex items-center gap-2 animate-bounce z-[70] ${
              toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'
          }`}>
              <span>{toast.type === 'success' ? '✅' : '⚠️'}</span>
              {toast.message}
          </div>
      )}
    </div>
  );
};

export default AdminDashboard;
