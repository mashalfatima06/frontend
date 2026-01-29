'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/auth.context';
import { hasPermission, hasRole, UserRole, PermissionType } from '@/services/rbac';
import { Spin } from 'antd';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole | UserRole[];
  requiredPermission?: PermissionType;
  fallbackUrl?: string;
}

/**
 * ProtectedRoute Component
 * Wraps pages to enforce role-based access control
 * Redirects to /login if user lacks required permissions
 * 
 * Usage in page.tsx:
 * <ProtectedRoute requiredRole="manager">
 *   <PageContent />
 * </ProtectedRoute>
 */
export function ProtectedRoute({
  children,
  requiredRole,
  requiredPermission,
  fallbackUrl = '/dashboard',
}: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading } = useAuth();
  const [hasAccess, setHasAccess] = React.useState(false);
  const [isChecking, setIsChecking] = React.useState(true);

  React.useEffect(() => {
    // Check if user is authenticated
    if (isLoading) return;

    if (!user) {
      // Not authenticated, redirect to login
      router.push(`/login?redirect=${pathname}`);
      return;
    }

    const userRole = user.role as UserRole;
    let canAccess = true;

    // Check role requirement
    if (requiredRole) {
      const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
      canAccess = hasRole(userRole, roles);
    }

    // Check permission requirement
    if (canAccess && requiredPermission) {
      canAccess = hasPermission(userRole, requiredPermission);
    }

    if (!canAccess) {
      // Access denied, redirect to fallback
      router.push(fallbackUrl);
      return;
    }

    setHasAccess(true);
    setIsChecking(false);
  }, [user, isLoading, router, pathname, requiredRole, requiredPermission, fallbackUrl]);

  if (isLoading || isChecking) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" tip="Loading..." />
      </div>
    );
  }

  if (!hasAccess) {
    return null; // Redirecting...
  }

  return <>{children}</>;
}
