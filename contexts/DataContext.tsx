
import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import { Product, Order, SiteConfig } from '../types';
import { MOCK_PRODUCTS, MOCK_ORDERS } from '../constants';

interface DataContextType {
  products: Product[];
  orders: Order[];
  loading: boolean;
  addProduct: (product: Product) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  placeOrder: (order: Order) => Promise<void>;
  updateOrderStatus: (id: string, status: Order['status']) => Promise<void>;
  deleteOrder: (id: string) => Promise<void>;
  refreshData: () => Promise<void>;
  saveSiteConfig: (config: SiteConfig) => Promise<void>;
  seedDatabase: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// --- MAPPERS ---

const mapProductFromDB = (p: any): Product => ({
  id: p.id,
  category: p.category,
  title: p.title,
  description: p.description,
  price: p.price,
  sizePrices: p.size_prices || {}, 
  imageUrl: p.image_url || '',
  features: typeof p.features === 'string' ? JSON.parse(p.features) : (p.features || { fr: [], ar: [] })
});

const mapProductToDB = (p: Product) => ({
  id: p.id,
  category: p.category,
  title: p.title,
  description: p.description,
  price: p.price,
  size_prices: p.sizePrices,
  image_url: p.imageUrl,
  features: p.features
});

const mapOrderFromDB = (o: any): Order => ({
  id: o.id,
  fullName: o.full_name,
  address: o.address,
  phone: o.phone,
  productId: o.product_id,
  size: o.size,
  quantity: o.quantity,
  totalPrice: o.total_price,
  status: o.status,
  // Convert Postgres ISO string back to Timestamp (number)
  createdAt: o.created_at ? new Date(o.created_at).getTime() : Date.now()
});

const mapOrderToDB = (o: Order) => ({
  id: o.id,
  full_name: o.fullName,
  address: o.address,
  phone: o.phone,
  product_id: o.productId,
  size: o.size,
  quantity: o.quantity,
  total_price: o.totalPrice,
  status: o.status,
  // Convert Timestamp (number) to Postgres ISO string
  created_at: new Date(o.createdAt).toISOString()
});


export const DataProvider: React.FC<{ children: React.ReactNode, onConfigLoad: (config: SiteConfig) => void }> = ({ children, onConfigLoad }) => {
  // Initialize from LocalStorage to ensure data persists across refreshes and offline states
  const [products, setProducts] = useState<Product[]>(() => {
      const saved = localStorage.getItem('local_products');
      return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });
  
  const [orders, setOrders] = useState<Order[]>(() => {
      const saved = localStorage.getItem('local_orders');
      return saved ? JSON.parse(saved) : MOCK_ORDERS;
  });

  const [loading, setLoading] = useState(true);

  // Persistence Helpers
  const persistOrders = (newOrders: Order[]) => {
      setOrders(newOrders);
      localStorage.setItem('local_orders', JSON.stringify(newOrders));
  };
  
  const persistProducts = (newProducts: Product[]) => {
      setProducts(newProducts);
      localStorage.setItem('local_products', JSON.stringify(newProducts));
  };

  const refreshData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Products
      const { data: productsData, error: prodError } = await supabase.from('products').select('*');
      if (prodError) throw prodError;
      
      if (productsData) {
          const mappedProducts = productsData.map(mapProductFromDB);
          persistProducts(mappedProducts);
      }

      // 2. Fetch Orders
      const { data: ordersData, error: ordError } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (ordError) throw ordError;
      if (ordersData) {
        const mappedOrders = ordersData.map(mapOrderFromDB);
        persistOrders(mappedOrders);
      }

      // 3. Fetch Config (Handle independently to avoid blocking main data)
      try {
          const { data: configData, error: confError } = await supabase.from('site_config').select('config').eq('id', 1).single();
          if (confError && confError.code !== 'PGRST116') throw confError;
          if (configData?.config) {
            onConfigLoad(configData.config);
          }
      } catch (configErr) {
          console.warn("Config fetch warning (using defaults):", configErr);
      }

    } catch (e) {
      console.warn("Supabase unavailable (Offline Mode): Using local/mock data.", e);
      // In offline mode, we keep existing state (loaded from LS or Mocks)
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // --- Actions ---

  const seedDatabase = async () => {
      console.log("Seeding database...");
      try {
        const dbProducts = MOCK_PRODUCTS.map(mapProductToDB);
        
        // Clear existing products to avoid duplicates or stale data
        const { error: deleteError } = await supabase.from('products').delete().neq('id', 'placeholder_impossible_id'); 
        if (deleteError) console.warn("Seed clear failed (ignoring):", deleteError);

        // Batch insert the defaults
        const { error } = await supabase.from('products').upsert(dbProducts, { onConflict: 'id' });
        if (error) throw error;
        
        await refreshData();
      } catch (e) {
          console.error("Seed failed:", e);
          throw e; // Propagate error to Admin Dashboard for toast
      }
  };

  const addProduct = async (product: Product) => {
    // Optimistic Update with Persistence
    const newProducts = [...products, product];
    persistProducts(newProducts);
    
    try {
        const dbProduct = mapProductToDB(product);
        const { error } = await supabase.from('products').insert([dbProduct]);
        if (error) throw error;
    } catch (e) {
        console.error("DB addProduct failed (Offline Mode):", e);
    }
  };

  const updateProduct = async (product: Product) => {
    const newProducts = products.map(p => p.id === product.id ? product : p);
    persistProducts(newProducts);

    try {
        const dbProduct = mapProductToDB(product);
        const { error } = await supabase.from('products').update(dbProduct).eq('id', product.id);
        if (error) throw error;
    } catch (e) {
        console.error("DB updateProduct failed (Offline Mode):", e);
    }
  };

  const deleteProduct = async (id: string) => {
    const newProducts = products.filter(p => p.id !== id);
    persistProducts(newProducts);

    try {
        const { error } = await supabase.from('products').delete().eq('id', id);
        if (error) throw error;
    } catch (e) {
        console.error("DB deleteProduct failed (Offline Mode):", e);
    }
  };

  const placeOrder = async (order: Order) => {
    // Note: We removed Optimistic Update here to strictly validate connectivity
    try {
        const dbOrder = mapOrderToDB(order);
        const { error } = await supabase.from('orders').insert([dbOrder]);
        if (error) throw error;
        
        // Update local state ONLY on success
        const newOrders = [order, ...orders];
        persistOrders(newOrders);
    } catch (e) {
        console.error("DB placeOrder failed:", e);
        // Throw error so the calling component can notify the user
        throw new Error("Erreur de connexion serveur. Commande non sauvegardée.");
    }
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    const newOrders = orders.map(o => o.id === id ? { ...o, status } : o);
    persistOrders(newOrders);

    try {
        const { error } = await supabase.from('orders').update({ status }).eq('id', id);
        if (error) throw error;
    } catch (e) {
        console.error("DB updateOrderStatus failed (Offline Mode):", e);
    }
  };

  const deleteOrder = async (id: string) => {
    const newOrders = orders.filter(o => o.id !== id);
    persistOrders(newOrders);

    try {
        const { error } = await supabase.from('orders').delete().eq('id', id);
        if (error) throw error;
    } catch (e) {
        console.error("DB deleteOrder failed (Offline Mode):", e);
    }
  };

  const saveSiteConfig = async (newConfig: SiteConfig) => {
      try {
        const { error } = await supabase.from('site_config').upsert({ id: 1, config: newConfig });
        if (error) throw error;
      } catch (e) {
          console.error("DB saveSiteConfig failed (Offline Mode):", e);
      }
      onConfigLoad(newConfig);
  };

  return (
    <DataContext.Provider value={{ 
        products, 
        orders, 
        loading, 
        addProduct, 
        updateProduct, 
        deleteProduct, 
        placeOrder, 
        updateOrderStatus, 
        deleteOrder, 
        refreshData,
        saveSiteConfig,
        seedDatabase
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within a DataProvider");
  return context;
};
