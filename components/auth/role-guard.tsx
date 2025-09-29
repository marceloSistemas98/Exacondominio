'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: ('admin' | 'propietario' | 'inquilino')[];
  fallbackPath?: string;
}

export function RoleGuard({ children, allowedRoles, fallbackPath = '/dashboard' }: RoleGuardProps) {
  const { state } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!state.isLoading && state.isAuthenticated && state.user) {
      if (!allowedRoles.includes(state.user.role)) {
        // Redirigir según el rol del usuario
        switch (state.user.role) {
          case 'admin':
            router.push('/dashboard');
            break;
          case 'propietario':
            router.push('/dashboard/propietario');
            break;
          case 'inquilino':
            router.push('/dashboard/inquilino');
            break;
          default:
            router.push('/');
        }
      }
    }
  }, [state.isLoading, state.isAuthenticated, state.user, allowedRoles, router]);

  // Mostrar loading mientras se verifica la autenticación
  if (state.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  // Si no está autenticado, redirigir al login
  if (!state.isAuthenticated) {
    router.push('/');
    return null;
  }

  // Si no tiene el rol adecuado, no mostrar el contenido
  if (state.user && !allowedRoles.includes(state.user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Acceso Denegado</h1>
          <p className="text-muted-foreground">No tienes permisos para acceder a esta página.</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
