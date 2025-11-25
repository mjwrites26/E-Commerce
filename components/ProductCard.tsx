import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useStore();

  return (
    <div className="group relative">
      <div className="aspect-[2/3] w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none lg:h-96 relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center lg:h-full lg:w-full transition-transform duration-300 group-hover:scale-105"
        />
        {product.newArrival && (
          <span className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 uppercase tracking-widest font-bold">New</span>
        )}
        {product.originalPrice && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 uppercase tracking-widest font-bold">Sale</span>
        )}
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-white/90 backdrop-blur-sm">
           <button 
             onClick={(e) => {
               e.preventDefault();
               addToCart(product, product.sizes[0]);
             }}
             className="w-full bg-primary text-white py-2 rounded-sm text-sm uppercase tracking-wide hover:bg-gray-800 flex items-center justify-center gap-2"
           >
             <ShoppingCart className="w-4 h-4" /> Quick Add
           </button>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-gray-700">
            <Link to={`/product/${product.id}`}>
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-gray-500">{product.category}</p>
        </div>
        <div className="text-right">
            <p className="text-sm font-medium text-gray-900">${product.price.toFixed(2)}</p>
            {product.originalPrice && (
                <p className="text-xs font-medium text-gray-400 line-through">${product.originalPrice.toFixed(2)}</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;