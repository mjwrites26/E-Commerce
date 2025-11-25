import React from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Users, LogOut, Tags } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const AdminLayout = () => {
  const { logout } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path ? "bg-gray-100 text-primary font-medium" : "text-gray-600 hover:bg-gray-50 hover:text-primary";

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 fixed inset-y-0 left-0">
        <div className="h-16 flex items-center justify-center border-b border-gray-200">
           <span className="font-serif text-xl font-bold text-primary">Luxe Admin</span>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/admin" className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin')}`}>
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
          <Link to="/admin/products" className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/products')}`}>
            <Package className="w-5 h-5" />
            <span>Products</span>
          </Link>
          <Link to="/admin/categories" className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/categories')}`}>
            <Tags className="w-5 h-5" />
            <span>Categories</span>
          </Link>
          <Link to="/admin/orders" className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/orders')}`}>
            <ShoppingBag className="w-5 h-5" />
            <span>Orders</span>
          </Link>
          <Link to="/admin/customers" className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/customers')}`}>
            <Users className="w-5 h-5" />
            <span>Customers</span>
          </Link>
          <div className="pt-8 mt-8 border-t border-gray-100">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-md transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;