import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User, Order, Coupon, Category } from '../types';

// Mock Initial Data
const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic Beige Trench Coat',
    category: 'Women',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    description: 'A timeless trench coat made from water-resistant cotton gabardine. Perfect for transitional weather.',
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.8,
    reviews: 124,
    newArrival: true
  },
  {
    id: '2',
    name: 'Slim Fit Navy Suit',
    category: 'Men',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c47e356?q=80&w=1000&auto=format&fit=crop',
    description: 'Sharp tailoring meets modern comfort. 100% wool Italian fabric.',
    sizes: ['38R', '40R', '42R', '44R'],
    rating: 4.9,
    reviews: 89
  },
  {
    id: '3',
    name: 'Floral Summer Dress',
    category: 'Women',
    price: 49.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop',
    description: 'Lightweight rayon dress with a vibrant floral print. Features a wrap silhouette.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.5,
    reviews: 45
  },
  {
    id: '4',
    name: 'Kids Denim Jacket',
    category: 'Kids',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=1000&auto=format&fit=crop',
    description: 'Durable and stylish denim jacket for the little ones.',
    sizes: ['4T', '6T', '8', '10'],
    rating: 4.7,
    reviews: 30
  },
  {
    id: '5',
    name: 'Leather Weekend Bag',
    category: 'Accessories',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop',
    description: 'Premium full-grain leather bag for short getaways.',
    sizes: ['One Size'],
    rating: 4.9,
    reviews: 210
  },
  {
    id: '6',
    name: 'Oxford Cotton Shirt',
    category: 'Men',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop',
    description: 'Essential white oxford shirt. Breathable and versatile.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.6,
    reviews: 150
  },
  {
    id: '7',
    name: 'Silk Evening Scarf',
    category: 'Accessories',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1601924994987-69e2c8e6f90d?q=80&w=1000&auto=format&fit=crop',
    description: '100% Mulberry silk scarf to add a touch of elegance.',
    sizes: ['One Size'],
    rating: 4.8,
    reviews: 67
  },
  {
    id: '8',
    name: 'Chunky Knit Sweater',
    category: 'Women',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
    description: 'Cozy oversized sweater made from a wool blend.',
    sizes: ['S', 'M', 'L'],
    rating: 4.7,
    reviews: 215,
    newArrival: true
  },
  {
    id: '9',
    name: 'Graphic Print Tee',
    category: 'Casual',
    price: 29.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
    description: 'Soft cotton tee with abstract art print.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.4,
    reviews: 56
  },
  {
    id: '10',
    name: 'Running Performance Shorts',
    category: 'Men',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1000&auto=format&fit=crop',
    description: 'Lightweight shorts with moisture-wicking fabric.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.6,
    reviews: 88
  }
];

const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Men', image: 'https://images.unsplash.com/photo-1488161628813-99c974c5c88c?q=80&w=500&auto=format&fit=crop' },
  { id: '2', name: 'Women', image: 'https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=500&auto=format&fit=crop' },
  { id: '3', name: 'Kids', image: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?q=80&w=500&auto=format&fit=crop' },
  { id: '4', name: 'Accessories', image: 'https://images.unsplash.com/photo-1523206485973-005df3832ba6?q=80&w=500&auto=format&fit=crop' },
  { id: '5', name: 'Casual', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500&auto=format&fit=crop' },
  { id: '6', name: 'Formal', image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=500&auto=format&fit=crop' }
];

const INITIAL_CUSTOMERS: User[] = [
  { id: '101', name: 'John Doe', email: 'john@example.com', role: 'customer', joinDate: '2023-01-15', totalOrders: 5, totalSpent: 450.50 },
  { id: '102', name: 'Jane Smith', email: 'jane@example.com', role: 'customer', joinDate: '2023-03-22', totalOrders: 3, totalSpent: 1250.00 },
  { id: '103', name: 'Mike Brown', email: 'mike@example.com', role: 'customer', joinDate: '2023-06-10', totalOrders: 1, totalSpent: 45.00 },
  { id: '104', name: 'Sarah Wilson', email: 'sarah@example.com', role: 'customer', joinDate: '2023-08-05', totalOrders: 8, totalSpent: 890.25 },
];

const INITIAL_COUPONS: Coupon[] = [
  { code: 'WELCOME10', discountPercent: 10 },
  { code: 'SUMMER20', discountPercent: 20 },
];

interface StoreContextType {
  products: Product[];
  categories: Category[];
  customers: User[];
  cart: CartItem[];
  user: User | null;
  orders: Order[];
  addProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateCartQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  login: (email: string, role: 'customer' | 'admin') => void;
  logout: () => void;
  placeOrder: (shippingDetails: any) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  coupons: Coupon[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children?: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [customers] = useState<User[]>(INITIAL_CUSTOMERS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons] = useState<Coupon[]>(INITIAL_COUPONS);

  // Load from local storage on mount (simulated persistence)
  useEffect(() => {
    const savedOrders = localStorage.getItem('luxe_orders');
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  useEffect(() => {
    localStorage.setItem('luxe_orders', JSON.stringify(orders));
  }, [orders]);

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addCategory = (category: Category) => {
    setCategories(prev => [...prev, category]);
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === productId && item.selectedSize === size)));
  };

  const updateCartQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => 
      item.id === productId && item.selectedSize === size
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => setCart([]);

  const login = (email: string, role: 'customer' | 'admin') => {
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      email,
      role,
      joinDate: new Date().toISOString(),
      totalOrders: 0,
      totalSpent: 0
    });
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const placeOrder = (shippingDetails: any) => {
    if (!user) return;
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userId: user.id,
      customerName: shippingDetails.fullName,
      items: [...cart],
      total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      status: 'Pending',
      date: new Date().toISOString(),
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  return (
    <StoreContext.Provider value={{
      products,
      categories,
      customers,
      cart,
      user,
      orders,
      addProduct,
      deleteProduct,
      addCategory,
      deleteCategory,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      login,
      logout,
      placeOrder,
      updateOrderStatus,
      coupons
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};