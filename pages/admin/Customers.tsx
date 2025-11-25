import React from 'react';
import { Mail, Calendar, ShoppingBag, DollarSign } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const Customers = () => {
  const { customers } = useStore();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Customers</h1>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-500">Customer</th>
              <th className="px-6 py-4 font-medium text-gray-500">Joined Date</th>
              <th className="px-6 py-4 font-medium text-gray-500">Orders</th>
              <th className="px-6 py-4 font-medium text-gray-500">Total Spent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {customers.map(customer => (
              <tr key={customer.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-bold mr-3">
                      {customer.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{customer.name}</div>
                      <div className="text-sm text-gray-500 flex items-center">
                        <Mail className="w-3 h-3 mr-1" /> {customer.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    {customer.joinDate ? new Date(customer.joinDate).toLocaleDateString() : 'N/A'}
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  <div className="flex items-center">
                    <ShoppingBag className="w-4 h-4 mr-2 text-gray-400" />
                    {customer.totalOrders}
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-1 text-gray-400" />
                    {customer.totalSpent?.toFixed(2)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;