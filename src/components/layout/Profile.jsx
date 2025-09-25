import { useState, useEffect } from 'react';
import {
  UserIcon,
  ShoppingBagIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  PencilIcon,
} from '@heroicons/react/24/outline';

const user = {
  name: 'Alexandre',
  email: 'alexandre@shophub.com',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  joinDate: 'Joined in March 2024',
};

// Mock order data
const orders = [
  { id: 'SH-84321', date: 'March 25, 2024', total: '$250.75', status: 'Delivered', items: 3 },
  { id: 'SH-84199', date: 'March 18, 2024', total: '$120.00', status: 'Delivered', items: 1 },
  { id: 'SH-83954', date: 'February 29, 2024', total: '$45.50', status: 'Cancelled', items: 2 },
];

const ProfileDetails = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-text-primary">My Profile</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
      <div className="bg-surface-secondary p-6 rounded-2xl">
        <label className="text-sm text-text-muted">Full Name</label>
        <p className="font-semibold text-text-primary">{user.name}</p>
      </div>
      <div className="bg-surface-secondary p-6 rounded-2xl">
        <label className="text-sm text-text-muted">Email Address</label>
        <p className="font-semibold text-text-primary">{user.email}</p>
      </div>
      <div className="bg-surface-secondary p-6 rounded-2xl">
        <label className="text-sm text-text-muted">Member Since</label>
        <p className="font-semibold text-text-primary">{user.joinDate}</p>
      </div>
    </div>
  </div>
);

const OrderHistory = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-text-primary">Order History</h2>
    <div className="space-y-6">
      {orders.map(order => (
        <div key={order.id} className="bg-surface-secondary p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <p className="font-bold text-text-primary">Order #{order.id}</p>
            <p className="text-sm text-text-muted">{order.date} • {order.items} items</p>
          </div>
          <div className="flex items-center gap-4">
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${
              order.status === 'Delivered' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
            }`}>{order.status}</span>
            <p className="font-bold text-xl text-text-primary">{order.total}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const AccountSettings = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-text-primary">Account Settings</h2>
    <form className="space-y-6">
      <div>
        <label className="block text-lg font-medium text-text-secondary mb-2">Change Password</label>
        <input type="password" placeholder="Current Password" className="w-full h-12 px-4 bg-surface-secondary border border-border-light rounded-2xl mb-4" />
        <input type="password" placeholder="New Password" className="w-full h-12 px-4 bg-surface-secondary border border-border-light rounded-2xl" />
      </div>
      <button type="submit" className="px-8 py-3 bg-brand-accent text-luxury-black font-bold rounded-2xl">Save Changes</button>
    </form>
  </div>
);

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return <ProfileDetails />;
      case 'orders': return <OrderHistory />;
      case 'settings': return <AccountSettings />;
      default: return <ProfileDetails />;
    }
  };

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: UserIcon },
    { id: 'orders', label: 'Order History', icon: ShoppingBagIcon },
    { id: 'settings', label: 'Settings', icon: Cog6ToothIcon },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-surface-primary rounded-3xl p-6 shadow-luxury-soft space-y-6">
              <div className="flex flex-col items-center space-y-4 border-b border-border-light pb-6">
                <div className="relative">
                  <img src={user.avatar} alt={user.name} className="w-28 h-28 rounded-full shadow-luxury-medium" />
                  <button className="absolute bottom-0 right-0 p-2 bg-brand-accent rounded-full shadow-md">
                    <PencilIcon className="h-4 w-4 text-luxury-black" />
                  </button>
                </div>
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-text-primary">{user.name}</h2>
                  <p className="text-text-secondary">{user.email}</p>
                </div>
              </div>
              <nav className="space-y-2">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl font-medium text-lg transition-colors duration-300 ${
                      activeTab === tab.id
                        ? 'bg-brand-accent text-luxury-black'
                        : 'text-text-primary hover:bg-surface-secondary'
                    }`}
                  >
                    <tab.icon className="h-6 w-6" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
              <div className="border-t border-border-light pt-4">
                <button className="w-full flex items-center space-x-4 px-4 py-3 rounded-xl font-medium text-lg text-text-primary hover:bg-surface-secondary transition-colors duration-300">
                  <ArrowRightOnRectangleIcon className="h-6 w-6" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <div className="bg-surface-primary rounded-3xl p-8 shadow-luxury-soft min-h-[60vh]">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Profile;