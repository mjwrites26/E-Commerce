import React, { useState } from 'react';
import { Plus, Trash, Edit } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';

const Products = () => {
  const { products, deleteProduct, addProduct } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: 'Men',
    price: 0,
    image: 'https://picsum.photos/500/750', // Default placeholder
    description: '',
    sizes: ['S', 'M', 'L']
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      ...newProduct,
      id: Math.random().toString(36).substr(2, 9),
      rating: 0,
      reviews: 0
    } as Product);
    setIsModalOpen(false);
    // Reset form
    setNewProduct({ name: '', category: 'Men', price: 0, image: 'https://picsum.photos/500/750', description: '', sizes: ['S', 'M', 'L'] });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Products</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-800"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-500">Product</th>
              <th className="px-6 py-4 font-medium text-gray-500">Category</th>
              <th className="px-6 py-4 font-medium text-gray-500">Price</th>
              <th className="px-6 py-4 font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <img src={product.image} alt="" className="w-10 h-10 rounded-md object-cover mr-3" />
                    <span className="font-medium text-gray-900">{product.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{product.category}</td>
                <td className="px-6 py-4 text-gray-600">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => deleteProduct(product.id)} className="text-red-600 hover:text-red-800"><Trash className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add New Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                placeholder="Product Name" 
                className="w-full border p-2 rounded" 
                value={newProduct.name} 
                onChange={e => setNewProduct({...newProduct, name: e.target.value})} 
                required 
              />
              <select 
                className="w-full border p-2 rounded" 
                value={newProduct.category} 
                onChange={e => setNewProduct({...newProduct, category: e.target.value as any})}
              >
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
                <option value="Accessories">Accessories</option>
              </select>
              <input 
                type="number" 
                placeholder="Price" 
                className="w-full border p-2 rounded" 
                value={newProduct.price || ''} 
                onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} 
                required 
              />
              <textarea 
                placeholder="Description" 
                className="w-full border p-2 rounded" 
                value={newProduct.description} 
                onChange={e => setNewProduct({...newProduct, description: e.target.value})} 
              />
              <div className="flex justify-end space-x-2 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;