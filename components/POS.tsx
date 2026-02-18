import React, { useEffect, useState } from 'react';
import { Product, CartItem } from '../types';
import { fetchProducts, logout, MOCK_PRODUCTS } from '../services/firebase';
import ProductCard from './ProductCard';
import CartSidebar from './CartSidebar';
import ManageProducts from './ManageProducts';

interface POSProps {
  user: any;
}

const POS: React.FC<POSProps> = ({ user }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [categories, setCategories] = useState<string[]>(['All']);
  
  // Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string>('');

  // QR Modal State
  const [qrOpen, setQrOpen] = useState(false);

  // Manage Modal State
  const [isManagerOpen, setIsManagerOpen] = useState(false);

  const loadData = async () => {
    let data = await fetchProducts();
    
    // Fallback to mock data if Firestore is empty (for demo purposes)
    if (data.length === 0) {
      console.warn("Firestore returned no data, using mock data for demo.");
      data = MOCK_PRODUCTS;
    }

    setProducts(data);
    
    // Extract unique categories
    const cats = Array.from(new Set(data.map(p => p.category)));
    setCategories(['All', ...cats]);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    if(window.confirm('Clear all items?')) {
      setCart([]);
    }
  };

  const handleCharge = () => {
    setQrOpen(true);
  };

  const handleImageClick = (imgUrl: string) => {
    setLightboxImage(imgUrl);
    setLightboxOpen(true);
  };

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-gray-50">
      
      {/* Main Content Area */}
      <div className="flex-grow flex flex-col h-full overflow-hidden relative">
        
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm z-20">
          <div className="flex items-center gap-4">
             <div>
                <h1 className="text-2xl font-bold text-gray-800">Shopping Zone</h1>
                <p className="text-sm text-gray-500">Welcome, {user.displayName || user.email}</p>
             </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsManagerOpen(true)}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Manage Menu
            </button>
            <button 
              onClick={logout}
              className="text-sm font-medium text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors border border-transparent hover:border-red-100"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Category Filter */}
        <div className="px-6 py-4 bg-gray-50/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-gray-800 text-white shadow-lg shadow-gray-300 scale-105'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-grow overflow-y-auto p-6 pt-0">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-20">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={handleAddToCart}
                onImageClick={handleImageClick}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar (Cart) */}
      <div className="w-[400px] flex-shrink-0 h-full">
        <CartSidebar 
          cart={cart}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
          onCharge={handleCharge}
        />
      </div>

      {/* Image Lightbox Modal */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in cursor-zoom-out"
          onClick={() => setLightboxOpen(false)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-gray-300 p-2"
            onClick={() => setLightboxOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img 
            src={lightboxImage} 
            alt="Preview" 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl animate-scale-up object-contain"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

      {/* QR Code / Payment Modal */}
      {qrOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center relative animate-scale-up">
            <button 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              onClick={() => {
                setQrOpen(false);
                setCart([]); // Simulate successful payment
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Scan to Pay</h3>
            <p className="text-gray-500 mb-6">Total Amount: <span className="text-blue-600 font-bold text-lg">{cart.reduce((s,i) => s + i.price * i.quantity, 0).toFixed(2)} ฿</span></p>
            
            <div className="bg-gray-100 p-4 rounded-xl inline-block mb-6 border border-gray-200">
              {/* Placeholder QR Code - using a standard placeholder or API */}
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PAYMENT_DEMO_AMOUNT_${cart.reduce((s,i) => s + i.price * i.quantity, 0)}`} 
                alt="QR Code" 
                className="w-48 h-48 mix-blend-multiply"
              />
            </div>
            
            <p className="text-xs text-gray-400 mb-6">PromptPay / Banking App Supported</p>
            
            <button 
              onClick={() => {
                setQrOpen(false);
                setCart([]);
                alert("Payment Successful!");
              }}
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Confirm Payment
            </button>
          </div>
        </div>
      )}

      {/* Product Manager Modal */}
      <ManageProducts 
        isOpen={isManagerOpen}
        onClose={() => setIsManagerOpen(false)}
        products={products}
        onRefresh={loadData}
      />
    </div>
  );
};

export default POS;