"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface AdminRouteProps {
  isAdmin: boolean;
  children: React.ReactNode;
}

const checkLocalAdmin = () => {
  if (typeof window === 'undefined') return false;
  try {
    const userStr = localStorage.getItem('user');
    if (!userStr) return false;
    const user = JSON.parse(userStr);
    const userRole = user.role ? String(user.role).trim().toLowerCase() : '';
    return !!user.isAdmin || userRole === 'admin' || userRole === 'seo';
  } catch {
    return false;
  }
};

const AdminRoute: React.FC<AdminRouteProps> = ({ isAdmin, children }) => {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(isAdmin);

  useEffect(() => {
    const hasAccess = isAdmin || checkLocalAdmin();
    setAuthorized(hasAccess);
    if (!hasAccess) {
      router.replace('/login');
    }

    const handleAuthChange = () => {
      if (!checkLocalAdmin()) {
        setAuthorized(false);
        router.replace('/login');
      }
    };

    window.addEventListener('storage', handleAuthChange);
    window.addEventListener('auth_updated', handleAuthChange);
    return () => {
      window.removeEventListener('storage', handleAuthChange);
      window.removeEventListener('auth_updated', handleAuthChange);
    };
  }, [isAdmin, router]);

  if (!authorized) {
    return null;
  }

  return <>{children}</>;
};

export default AdminRoute;
