
import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import AIStylist from './components/AIStylist';
import { MOCK_PRODUCTS } from './constants';
import { Product, CartItem } from './types';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const menProducts = useMemo(() => MOCK_PRODUCTS.filter(p => p.category === 'Men'), []);
  const womenProducts = useMemo(() => MOCK_PRODUCTS.filter(p => p.category === 'Women'), []);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <main className="pt-16">
        <Hero />

        {/* Collections Section */}
        <section id="men" className="max-w-7xl mx-auto px-4 py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2 block">Premium Select</span>
              <h2 className="text-4xl font-serif text-slate-900">The Men's Collection</h2>
            </div>
            <a href="#" className="text-slate-900 font-bold border-b-2 border-slate-900 hover:text-blue-600 hover:border-blue-600 transition-all">View All</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {menProducts.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
            ))}
          </div>
        </section>

        {/* Mid-page Promotional Banner */}
        <section className="bg-slate-50 py-20 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6 relative z-10">
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">
                Style Advisor: <br />
                <span className="italic text-slate-400">Personalized by AI</span>
              </h2>
              <p className="text-slate-600 text-lg max-w-md">
                Don't know what to wear? Our proprietary BS32 AI Styling engine 
                is here to suggest the perfect ensemble for any occasion.
              </p>
              <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
                Try AI Stylist
              </button>
            </div>
            <div className="flex-1 relative">
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=400" 
                  className="rounded-2xl shadow-xl transform -rotate-3"
                  alt="Style 1"
                />
                <img 
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400" 
                  className="rounded-2xl shadow-xl transform rotate-6 translate-y-8"
                  alt="Style 2"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-100 rounded-full blur-3xl -z-0 opacity-50"></div>
            </div>
          </div>
        </section>

        <section id="women" className="max-w-7xl mx-auto px-4 py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2 block">Curated Styles</span>
              <h2 className="text-4xl font-serif text-slate-900">The Women's Collection</h2>
            </div>
            <a href="#" className="text-slate-900 font-bold border-b-2 border-slate-900 hover:text-blue-600 hover:border-blue-600 transition-all">View All</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {womenProducts.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-slate-900 text-white py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <i className="fa-solid fa-quote-left text-blue-500 text-6xl mb-8 opacity-50"></i>
            <h3 className="text-3xl md:text-4xl font-serif italic mb-8 leading-relaxed">
              "BS32 STORE has completely transformed my wardrobe. The quality of the fabrics 
              is unparalleled, and the AI stylist actually suggested an outfit I wouldn't 
              have picked but now absolutely love."
            </h3>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img src="https://picsum.photos/seed/alex/100/100" alt="Customer" />
              </div>
              <div className="text-left">
                <p className="font-bold">Alexander Vance</p>
                <p className="text-slate-500 text-xs uppercase tracking-widest">Verified Customer</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="text-2xl font-black tracking-tighter text-slate-900 mb-6 block">
              BS32 <span className="text-blue-600">STORE</span>
            </a>
            <p className="text-slate-500 mb-6">
              Exclusive fashion curated for the modern individual. Quality, design, and innovation in every stitch.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"><i className="fa-brands fa-facebook"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"><i className="fa-brands fa-x-twitter"></i></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Shop</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-blue-600">New Arrivals</a></li>
              <li><a href="#" className="hover:text-blue-600">Men's Collection</a></li>
              <li><a href="#" className="hover:text-blue-600">Women's Collection</a></li>
              <li><a href="#" className="hover:text-blue-600">Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-blue-600">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-blue-600">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-blue-600">FAQs</a></li>
              <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-slate-500 mb-4">Join our inner circle for exclusive drops.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 flex-1 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold hover:bg-slate-800 transition-colors">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-slate-100 text-center text-slate-400 text-sm">
          <p>&copy; 2024 BS32 STORE. All rights reserved. Designed for excellence.</p>
        </div>
      </footer>

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
      />

      <AIStylist />
    </div>
  );
};

export default App;
