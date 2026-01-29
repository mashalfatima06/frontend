'use client';

import React from 'react';
import { useAuth } from '@/context/auth.context';
import { hasPermission, hasRole, UserRole, PermissionType } from '@/services/rbac';

interface CanAccessProps {
  permission?: PermissionType;
  role?: UserRole | UserRole[];
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * CanAccess Component
 * Conditionally renders children based on user permissions/roles
 * Usage:
 * <CanAccess permission="manage_team">
 *   <ManageTeamComponent />
 * </CanAccess>
 */
export function CanAccess({
  permission,
  role,
  fallback = null,
  children,
}: CanAccessProps) {
  const { user } = useAuth();

  if (!user) return fallback;

  // Check permission
  if (permission) {
    const permissions = hasPermission(user.role as UserRole, permission);
    if (!permissions) return fallback;
  }

  // Check role
  if (role) {
    const roles = Array.isArray(role) ? role : [role];
    if (!hasRole(user.role as UserRole, roles)) return fallback;
  }

  return <>{children}</>;
}

/**
 * CanAccessText Component
 * Inline text-based access control
 */
export function CanAccessText({
  permission,
  role,
  fallback = null,
  children,
}: Omit<CanAccessProps, 'children'> & { children: string }) {
  const { user } = useAuth();

  if (!user) return fallback;

  if (permission) {
    if (!hasPermission(user.role as UserRole, permission)) return fallback;
  }

  if (role) {
    const roles = Array.isArray(role) ? role : [role];
    if (!hasRole(user.role as UserRole, roles)) return fallback;
  }

  return <>{children}</>;
}
