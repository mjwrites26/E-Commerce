import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, RefreshCcw, ShieldCheck, Clock, TrendingUp, Tag, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { products, categories, addToCart } = useStore();
  const [timeLeft, setTimeLeft] = useState({ hours: 10, minutes: 25, seconds: 30 });

  // Filter Data
  const dealOfTheDayProduct = products.find(p => p.id === '1') || products[0];
  const lowPriceDeals = products.filter(p => p.price < 50).slice(0, 4);
  const popularProducts = products.filter(p => p.rating >= 4.7).slice(0, 4);

  // Timer Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev; // Timer done
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] bg-gray-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop" 
          alt="Fashion Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <span className="text-accent font-bold tracking-[0.2em] uppercase mb-6 block animate-fade-in-up">New Season 2024</span>
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight animate-fade-in-up delay-100">
              Redefine Your<br/>Style Statement
            </h1>
            <p className="text-xl text-gray-200 mb-10 font-light max-w-2xl mx-auto animate-fade-in-up delay-200">
              Explore the latest trends in high-end fashion, curated for those who dare to be different.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
              <Link to="/shop" className="bg-white text-primary px-10 py-4 font-bold hover:bg-gray-100 transition-colors uppercase tracking-widest text-sm">
                Shop Collection
              </Link>
              <Link to="/about" className="border-2 border-white text-white px-10 py-4 font-bold hover:bg-white hover:text-primary transition-colors uppercase tracking-widest text-sm">
                Explore Trends
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Shop By Category</h2>
            <div className="w-20 h-1 bg-accent mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat) => (
              <Link to={`/shop?category=${cat.name}`} key={cat.id} className="group cursor-pointer">
                <div className="relative aspect-square overflow-hidden rounded-full border-4 border-white shadow-lg mb-4">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                </div>
                <h3 className="text-center font-bold text-gray-800 group-hover:text-accent transition-colors">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Deal of the Day Section */}
      <section className="py-20 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <Clock className="w-4 h-4" /> Deal of the Day
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Flash Sale Alert</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-lg">
                Get the {dealOfTheDayProduct.name} at an unbeatable price. Limited stock available for this exclusive offer.
              </p>
              
              <div className="flex gap-4 justify-center lg:justify-start mb-10">
                 <div className="bg-gray-800 p-4 rounded-lg w-20 text-center border border-gray-700">
                   <span className="block text-3xl font-bold font-serif">{formatTime(timeLeft.hours)}</span>
                   <span className="text-xs text-gray-400 uppercase">Hours</span>
                 </div>
                 <div className="bg-gray-800 p-4 rounded-lg w-20 text-center border border-gray-700">
                   <span className="block text-3xl font-bold font-serif">{formatTime(timeLeft.minutes)}</span>
                   <span className="text-xs text-gray-400 uppercase">Mins</span>
                 </div>
                 <div className="bg-gray-800 p-4 rounded-lg w-20 text-center border border-gray-700">
                   <span className="block text-3xl font-bold font-serif">{formatTime(timeLeft.seconds)}</span>
                   <span className="text-xs text-gray-400 uppercase">Secs</span>
                 </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => addToCart(dealOfTheDayProduct, dealOfTheDayProduct.sizes[0])}
                  className="bg-white text-primary px-8 py-4 font-bold hover:bg-gray-200 transition-colors rounded-sm flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" /> Add to Cart - ${(dealOfTheDayProduct.price * 0.8).toFixed(2)}
                </button>
                <Link to={`/product/${dealOfTheDayProduct.id}`} className="border border-gray-600 text-white px-8 py-4 font-medium hover:bg-gray-800 transition-colors rounded-sm text-center">
                  View Details
                </Link>
              </div>
            </div>
            
            <div className="flex-1 relative">
              <div className="aspect-[4/5] max-w-md mx-auto relative rounded-lg overflow-hidden border-8 border-white/10 shadow-2xl">
                <img 
                  src={dealOfTheDayProduct.image} 
                  alt="Deal of the Day" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white text-lg font-bold px-4 py-2 rounded-full animate-pulse shadow-lg">
                  -20% OFF
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Low Price Deals */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between mb-12">
           <div className="flex items-center gap-3">
             <div className="bg-green-100 p-3 rounded-full text-green-600">
               <Tag className="w-6 h-6" />
             </div>
             <div>
               <h2 className="text-2xl font-bold font-serif text-gray-900">Budget Buys</h2>
               <p className="text-gray-500 text-sm">Amazing styles under $50</p>
             </div>
           </div>
           <Link to="/shop?maxPrice=50" className="text-primary font-medium hover:text-accent flex items-center">
             View All <ArrowRight className="w-4 h-4 ml-1" />
           </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {lowPriceDeals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
             <div className="flex items-center gap-3">
               <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                 <TrendingUp className="w-6 h-6" />
               </div>
               <div>
                 <h2 className="text-2xl font-bold font-serif text-gray-900">Trending Now</h2>
                 <p className="text-gray-500 text-sm">Our most loved items this week</p>
               </div>
             </div>
             <Link to="/shop?sort=popular" className="text-primary font-medium hover:text-accent flex items-center">
               View All <ArrowRight className="w-4 h-4 ml-1" />
             </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {popularProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="flex flex-col items-center p-4">
              <div className="bg-gray-50 p-4 rounded-full mb-4">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Free Worldwide Shipping</h3>
              <p className="text-gray-500 text-sm">On all orders over $200</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="bg-gray-50 p-4 rounded-full mb-4">
                <RefreshCcw className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">30-Day Returns</h3>
              <p className="text-gray-500 text-sm">No questions asked return policy</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="bg-gray-50 p-4 rounded-full mb-4">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Secure Payment</h3>
              <p className="text-gray-500 text-sm">100% secure payment processing</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;