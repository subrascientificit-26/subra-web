'use client';

import { useEffect, useState } from 'react';

import { Bell, Menu } from 'lucide-react';

interface HeaderProps {
  setSidebarOpen: (value: boolean) => void;
}

interface UserData {
  name: string;
  profile: string;
}

export default function Header({
  setSidebarOpen,
}: HeaderProps) {
  const [notificationCount, setNotificationCount] = useState(6);

  const [user, setUser] = useState<UserData>({
    name: '',
    profile: '',
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/user/profile');

        const data = await res.json();

        setUser({
          name: data.name,
          profile: data.profile,
        });
      } catch (error) {
        console.error('Failed to fetch user:', error);
      }
    };

    fetchUser();
  }, []);

  return (
    <header
      className="
        fixed top-0 right-0 left-0 lg:left-[250px]
        z-50 h-[75px]
        bg-[#020817]/95 backdrop-blur-md
        border-b border-[#11213b]
        flex items-center justify-between
        px-4 lg:px-8
      "
    >
      <div className="flex items-center gap-5">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden text-[22px] cursor-pointer"
        >
          <Menu />
        </button>

        <div>
          <h1 className="text-[24px] font-bold">
            Dashboard
          </h1>

          <p className="text-[#aebbd1] text-[12px]">
            Welcome back, {user.name || 'Admin User'}!
          </p>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative cursor-pointer">
          <Bell size={17} />

          {notificationCount > 0 && (
            <span
              className="
                absolute -top-2 -right-2
                w-[18px] h-[18px]
                rounded-full bg-red-500
                text-[10px]
                flex items-center justify-center
              "
            >
              {notificationCount}
            </span>
          )}
        </div>

        <div className="hidden md:block text-right">
          <p className="text-[12px]">
            {new Date().toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>

          <p className="text-[#b7c3d7] text-[11px]">
            {new Date().toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true,
            })}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {user.profile ? (
            <img
              src={user.profile}
              alt="Profile"
              className="
                w-[34px] h-[34px]
                rounded-full
                object-cover
              "
            />
          ) : (
            <div
              className="
                w-[34px] h-[34px]
                rounded-full bg-[#2563eb]
                flex items-center justify-center
                text-white font-semibold
              "
            >
              {user.name?.charAt(0).toUpperCase() || 'A'}
            </div>
          )}

          <span className="hidden md:block text-[13px]">
            {user.name || 'Admin User'}
          </span>
        </div>
      </div>
    </header>
  );
}