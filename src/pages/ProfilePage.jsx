
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { User, ShoppingBag, LogOut } from 'lucide-react';

const ProfilePage = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  // Sample order history
  const orderHistory = [
    {
      id: 'ORD12345',
      date: '2023-11-15',
      total: 2599,
      status: 'Delivered',
      items: [
        { id: 2, name: 'Wireless Bluetooth Earbuds', price: 2499, quantity: 1 }
      ]
    },
    {
      id: 'ORD12344',
      date: '2023-10-22',
      total: 1798,
      status: 'Delivered',
      items: [
        { id: 1, name: 'Premium Cotton T-Shirt', price: 799, quantity: 2 },
        { id: 5, name: 'Handcrafted Ceramic Mug', price: 499, quantity: 1 }
      ]
    }
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-tendora-primary rounded-xl p-6 md:p-10 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">My Profile</h1>
        <p className="text-gray-600">Manage your account and view your orders</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* User Information */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-center mb-6">
              <div className="h-24 w-24 rounded-full bg-tendora-secondary flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
            </div>
            
            <h2 className="text-xl font-semibold text-center mb-6">{currentUser.name}</h2>
            
            <div className="space-y-4">
              <div>
                <span className="text-sm text-gray-500">Email</span>
                <p className="font-medium">{currentUser.email}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Age</span>
                <p className="font-medium">{currentUser.age}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Gender</span>
                <p className="font-medium">{currentUser.gender}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">User ID</span>
                <p className="font-medium">#{currentUser.id}</p>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="mt-8 w-full btn-secondary flex items-center justify-center"
            >
              <LogOut className="h-4 w-4 mr-2" /> Log out
            </button>
          </div>
        </div>
        
        {/* Order History */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <ShoppingBag className="h-5 w-5 mr-2" /> Order History
            </h2>
            
            {orderHistory.length > 0 ? (
              <div className="space-y-6">
                {orderHistory.map(order => (
                  <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex flex-wrap justify-between items-center mb-4">
                      <div>
                        <h3 className="font-medium">{order.id}</h3>
                        <p className="text-sm text-gray-500">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                          {order.status}
                        </span>
                        <p className="font-medium mt-1">₹{order.total}</p>
                      </div>
                    </div>
                    
                    <div className="divide-y divide-gray-100">
                      {order.items.map(item => (
                        <div key={item.id} className="py-2 flex justify-between">
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p>₹{item.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">You haven't placed any orders yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
