'use client';

import { useContext } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/shared/store/user-store';
import { AppContext } from '@/shared/providers/context';
import { logout } from '../api/logout';

export const useLogoutAction = () => {
  const router = useRouter();
  const ctx = useContext(AppContext);
  const { clearUser } = useUserStore();

  const submitLogout = async () => {
    try {
      ctx?.setIsLoading(true);
      await logout();
    } finally {
      clearUser();
      router.replace('/login');
      router.refresh();
      ctx?.setIsLoading(false);
    }
  };

  return { submitLogout };
};
