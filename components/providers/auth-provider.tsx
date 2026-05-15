'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth-client';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const publicRoutes = ['/auth/login', '/auth/register', '/'];
    const isPublicRoute = publicRoutes.includes(pathname);

    if (!isPublicRoute && !isAuthenticated()) {
      router.push('/auth/login');
    } else if (isPublicRoute && isAuthenticated() && pathname !== '/') {
      router.push('/dashboard');
    }

    setIsChecking(false);
  }, [pathname, router]);

  if (isChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return <>{children}</>;
}
