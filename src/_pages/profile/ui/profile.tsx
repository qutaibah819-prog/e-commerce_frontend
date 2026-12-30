'use client';

import React, { useContext, useState } from 'react';
import { User as UserIcon, Package, Heart, PieChart } from 'lucide-react';
import { ProfileForm } from '../menuProfile/me/formProfile';

import { LogOut } from '../menuProfile/logout/logout';

type TabType = 'me' | 'orders' | 'favorites' | 'overview';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<TabType>('me');

  const menuItems = [
    { id: 'me' as TabType, label: 'Profile', icon: UserIcon },
    { id: 'orders' as TabType, label: 'Orders', icon: Package },
    { id: 'favorites' as TabType, label: 'Favorites', icon: Heart },
    { id: 'overview' as TabType, label: 'Overview', icon: PieChart },
  ];

  return (
    <div dir="ltr" className="min-h-screen bg-gray-50/50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <aside className="w-full md:w-64 bg-white rounded-2xl border border-gray-100 shadow-xs p-3 shrink-0">
            <nav className="space-y-1.5">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition cursor-pointer ${
                      isActive
                        ? 'bg-indigo-100/80 text-indigo-700 font-semibold'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        isActive ? 'text-indigo-600' : 'text-gray-400'
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}

             <LogOut/>
            </nav>
          </aside>

          <main className="flex-1 w-full bg-white rounded-2xl border border-gray-100 shadow-xs p-6 sm:p-8">
            {activeTab === 'me' && (
              <ProfileForm />
            )}

            {activeTab === 'orders' && (
              <div className="py-12 text-center text-gray-500">
                Orders tracking section (Coming soon)
              </div>
            )}

            {activeTab === 'favorites' && (
              <div className="py-12 text-center text-gray-500">
                Favorite products section (Coming soon)
              </div>
            )}

            {activeTab === 'overview' && (
              <div className="py-12 text-center text-gray-500">
                Spending overview & analytics section (Coming soon)
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
