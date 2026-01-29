/**
 * Role-Based Access Control (RBAC)
 * Defines roles, permissions, and access levels
 */

export type UserRole = 'manager' | 'team-lead' | 'team-member';

export type PermissionType =
  | 'view_dashboard'
  | 'view_reports'
  | 'view_team'
  | 'manage_team'
  | 'manage_settings'
  | 'view_analytics'
  | 'edit_tasks'
  | 'approve_tasks';

export interface Permission {
  view_dashboard: boolean;
  view_reports: boolean;
  view_team: boolean;
  manage_team: boolean;
  manage_settings: boolean;
  view_analytics: boolean;
  edit_tasks: boolean;
  approve_tasks: boolean;
}

export const rolePermissions: Record<UserRole, Permission> = {
  manager: {
    view_dashboard: true,
    view_reports: true,
    view_team: true,
    manage_team: true,
    manage_settings: true,
    view_analytics: true,
    edit_tasks: true,
    approve_tasks: true,
  },
  'team-lead': {
    view_dashboard: true,
    view_reports: true,
    view_team: true,
    manage_team: true,
    manage_settings: false,
    view_analytics: true,
    edit_tasks: true,
    approve_tasks: true,
  },
  'team-member': {
    view_dashboard: true,
    view_reports: false,
    view_team: true,
    manage_team: false,
    manage_settings: false,
    view_analytics: false,
    edit_tasks: true,
    approve_tasks: false,
  },
};

/**
 * Check if a user has a specific permission
 */
export function hasPermission(role: UserRole, permission: PermissionType): boolean {
  return rolePermissions[role][permission];
}

/**
 * Check if a user has any of the specified roles
 */
export function hasRole(userRole: UserRole, allowedRoles: UserRole[]): boolean {
  return allowedRoles.includes(userRole);
}

/**
 * Get role display name
 */
export function getRoleDisplayName(role: UserRole): string {
  const roleNames: Record<UserRole, string> = {
    manager: 'Manager',
    'team-lead': 'Team Lead',
    'team-member': 'Team Member',
  };
  return roleNames[role];
}

/**
 * Get role color for UI
 */
export function getRoleColor(role: UserRole): string {
  const colors: Record<UserRole, string> = {
    manager: '#1890ff',      // Blue
    'team-lead': '#faad14',   // Orange
    'team-member': '#52c41a', // Green
  };
  return colors[role];
}
