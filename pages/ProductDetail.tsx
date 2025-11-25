import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, Shield, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart } = useStore();
  const product = products.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string>('');
  
  if (!product) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <Link to="/shop" className="text-primary underline">Return to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/shop" className="inline-flex items-center text-sm text-gray-500 hover:text-primary mb-8">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Image Gallery (Simplified) */}
        <div className="space-y-4">
          <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">{product.name}</h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <p className="text-2xl font-medium text-gray-900">${product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-lg text-gray-400 line-through">${product.originalPrice.toFixed(2)}</p>
            )}
            <div className="flex items-center border-l border-gray-200 pl-4">
               <div className="flex text-yellow-400">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                 ))}
               </div>
               <span className="ml-2 text-sm text-gray-500">{product.reviews} reviews</span>
            </div>
          </div>

          <div className="prose prose-sm text-gray-500 mb-8">
            <p>{product.description}</p>
          </div>

          {/* Size Selector */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-medium text-gray-900">Size</h3>
              <button className="text-sm text-primary underline">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`
                    py-3 text-sm font-medium rounded-md border
                    ${selectedSize === size 
                      ? 'border-primary bg-primary text-white' 
                      : 'border-gray-200 text-gray-900 hover:bg-gray-50'
                    }
                  `}
                >
                  {size}
                </button>
              ))}
            </div>
            {selectedSize === '' && <p className="text-red-500 text-xs mt-2">Please select a size</p>}
          </div>

          <button
            onClick={() => selectedSize && addToCart(product, selectedSize)}
            disabled={!selectedSize}
            className={`
              w-full py-4 px-8 flex items-center justify-center text-base font-medium text-white
              ${selectedSize ? 'bg-primary hover:bg-gray-800' : 'bg-gray-300 cursor-not-allowed'}
              transition-colors rounded-sm mb-8
            `}
          >
            {selectedSize ? 'Add to Cart' : 'Select Size'}
          </button>

          <div className="border-t border-gray-100 pt-8 space-y-4">
             <div className="flex items-center text-sm text-gray-600">
               <Truck className="w-5 h-5 mr-3 text-gray-400" />
               <span>Free shipping on orders over $200</span>
             </div>
             <div className="flex items-center text-sm text-gray-600">
               <Shield className="w-5 h-5 mr-3 text-gray-400" />
               <span>2 year warranty included</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;