import React, { useState } from 'react';
import { Plus, Trash, Image as ImageIcon } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Category } from '../../types';

const Categories = () => {
  const { categories, addCategory, deleteCategory } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCategory, setNewCategory] = useState<Partial<Category>>({
    name: '',
    image: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCategory({
      ...newCategory,
      id: Math.random().toString(36).substr(2, 9),
      image: newCategory.image || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=500&auto=format&fit=crop'
    } as Category);
    setIsModalOpen(false);
    setNewCategory({ name: '', image: '', description: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Categories</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-800"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(category => (
          <div key={category.id} className="bg-white rounded-lg shadow-sm overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
               <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
               <div className="absolute top-2 right-2">
                 <button 
                  onClick={() => deleteCategory(category.id)}
                  className="bg-white/90 p-2 rounded-full text-red-600 hover:text-red-800 shadow-sm"
                 >
                   <Trash className="w-4 h-4" />
                 </button>
               </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1">{category.name}</h3>
              <p className="text-sm text-gray-500">{category.description || 'No description provided.'}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add New Category</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
                <input 
                  type="text"
                  className="w-full border p-2 rounded focus:ring-primary focus:border-primary" 
                  value={newCategory.name} 
                  onChange={e => setNewCategory({...newCategory, name: e.target.value})} 
                  required 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                    <ImageIcon className="w-4 h-4" />
                  </span>
                  <input 
                    type="text"
                    className="flex-1 w-full border p-2 rounded-r-md focus:ring-primary focus:border-primary" 
                    placeholder="https://..."
                    value={newCategory.image} 
                    onChange={e => setNewCategory({...newCategory, image: e.target.value})} 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                  className="w-full border p-2 rounded focus:ring-primary focus:border-primary" 
                  value={newCategory.description} 
                  onChange={e => setNewCategory({...newCategory, description: e.target.value})} 
                />
              </div>
              <div className="flex justify-end space-x-2 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded hover:bg-gray-800">Save Category</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;