# Role-Based Access Control (RBAC) Implementation Guide

## Overview

This ERP system implements a comprehensive Role-Based Access Control (RBAC) system with three distinct user roles, each with specific permissions and access levels.

## User Roles

### 1. **Manager** 🔑
**Full System Access**
- All permissions enabled
- Can manage team members
- Can view all reports and analytics
- Can manage system settings
- Can approve tasks
- Can edit and delete any content

**Demo Credential:**
- Email: `manager@example.com`
- Password: `password123`

### 2. **Team Lead** 👔
**Elevated Permissions**
- Can view and manage team
- Can view reports and analytics
- Can edit tasks
- Can approve tasks from team members
- **Cannot:** Manage system settings

**Demo Credential:**
- Email: `lead@example.com`
- Password: `password123`

### 3. **Team Member** 👤
**Limited Permissions**
- Can view dashboard
- Can edit only their own tasks
- **Cannot:** View reports, manage team, manage settings, approve tasks

**Demo Credential:**
- Email: `member@example.com`
- Password: `password123`

## Permission Matrix

| Permission | Manager | Team Lead | Team Member |
|-----------|---------|-----------|------------|
| `view_dashboard` | ✅ | ✅ | ✅ |
| `view_reports` | ✅ | ✅ | ❌ |
| `view_team` | ✅ | ✅ | ❌ |
| `manage_team` | ✅ | ✅ | ❌ |
| `manage_settings` | ✅ | ❌ | ❌ |
| `view_analytics` | ✅ | ✅ | ❌ |
| `edit_tasks` | ✅ | ✅ | ✅ |
| `approve_tasks` | ✅ | ✅ | ❌ |

## System Architecture

### Files and Components

#### 1. **src/services/rbac.ts**
Core RBAC system definition

```typescript
// User roles
type UserRole = 'manager' | 'team-lead' | 'team-member';

// Permissions interface
interface Permission {
  view_dashboard: boolean;
  view_reports: boolean;
  view_team: boolean;
  manage_team: boolean;
  manage_settings: boolean;
  view_analytics: boolean;
  edit_tasks: boolean;
  approve_tasks: boolean;
}

// Helper functions
hasPermission(role: UserRole, permission: key): boolean
hasRole(role: UserRole, roles: UserRole[]): boolean
getRoleDisplayName(role: UserRole): string
getRoleColor(role: UserRole): string
```

#### 2. **src/context/auth.context.tsx**
Authentication context now includes user role

```typescript
User {
  id: string;
  email: string;
  name: string;
  role: UserRole;  // New field
}
```

#### 3. **src/components/ProtectedRoute.tsx** (NEW)
Enforces role-based route access

```typescript
<ProtectedRoute requiredRole="manager">
  <AdminPage />
</ProtectedRoute>

<ProtectedRoute requiredPermission="manage_team">
  <TeamManagement />
</ProtectedRoute>
```

#### 4. **src/components/ui/CanAccess.tsx** (NEW)
Conditional rendering based on permissions

```typescript
<CanAccess permission="manage_team">
  <ManageButton />
</CanAccess>

<CanAccess role={['manager', 'team-lead']}>
  <AdvancedFeature />
</CanAccess>
```

#### 5. **src/components/layout/Sidebar.tsx** (UPDATED)
Navigation menu filtered by user role and permissions

Menu items shown based on role:
- **Dashboard**: All roles
- **Reports**: Team Lead, Manager only
- **Documents**: All roles
- **Team**: Team Lead, Manager only
- **Tasks**: All roles
- **Settings**: Manager only

#### 6. **Role-Based Pages**

- **src/app/team/page.tsx** - Team management (requires `manage_team` permission)
- **src/app/reports/page.tsx** - Analytics and reports (requires `view_reports` permission)
- **src/app/tasks/page.tsx** - Task management (accessible to all, with role-based editing)

## Usage Examples

### Protecting Routes

```typescript
// pages/admin/page.tsx
export default function AdminPage() {
  return (
    <ProtectedRoute requiredRole="manager">
      <AdminContent />
    </ProtectedRoute>
  );
}

// Redirect to /dashboard if user lacks permission
<ProtectedRoute requiredPermission="manage_settings" fallbackUrl="/dashboard">
  <SettingsPage />
</ProtectedRoute>
```

### Conditional Rendering

```typescript
// Show content only to managers
<CanAccess role="manager">
  <SystemSettings />
</CanAccess>

// Show content to team leads and managers
<CanAccess role={['manager', 'team-lead']}>
  <AdvancedFeatures />
</CanAccess>

// Show content based on permission
<CanAccess permission="manage_team">
  <TeamManagementButton />
</CanAccess>

// Show text only to authorized users
<CanAccessText 
  permission="view_reports"
  fallback="Reports unavailable"
>
  View Detailed Reports
</CanAccessText>
```

### Checking Permissions in Components

```typescript
import { hasPermission, hasRole } from '@/services/rbac';

export function MyComponent() {
  const { user } = useAuth();
  const userRole = user?.role as UserRole;

  if (hasPermission(userRole, 'manage_team')) {
    // Show team management UI
  }

  if (hasRole(userRole, ['manager', 'team-lead'])) {
    // Show advanced UI
  }
}
```

## Testing the RBAC System

### Test as Different Roles

1. **Manager Account**
   ```
   Email: manager@example.com
   Password: password123
   ```
   - Access to all pages
   - See all menu items
   - Can manage teams, view reports, manage settings

2. **Team Lead Account**
   ```
   Email: lead@example.com
   Password: password123
   ```
   - Access to dashboard, team, reports, tasks
   - Settings menu hidden
   - Cannot manage system settings

3. **Team Member Account**
   ```
   Email: member@example.com
   Password: password123
   ```
   - Access only to dashboard and tasks
   - Limited to viewing own data
   - Cannot edit other users' tasks

### Navigation Tests

| Page | Manager | Team Lead | Team Member |
|------|---------|-----------|------------|
| `/` (Dashboard) | ✅ | ✅ | ✅ |
| `/team` | ✅ | ✅ | ❌ → `/dashboard` |
| `/reports` | ✅ | ✅ | ❌ → `/dashboard` |
| `/tasks` | ✅ | ✅ | ✅ |
| `/settings` | ✅ | ❌ → `/dashboard` | ❌ → `/dashboard` |

## Advanced Features

### Custom Permission Hooks

```typescript
// Create custom hook for reusable permission checks
function usePermission(permission: Permission) {
  const { user } = useAuth();
  return hasPermission(user?.role as UserRole, permission);
}

// Usage
const canManageTeam = usePermission('manage_team');
```

### Permission-Based UI States

```typescript
<Button 
  disabled={!hasPermission(userRole, 'manage_team')}
>
  Delete Member
</Button>
```

### Role-Specific Dashboard

```typescript
export function Dashboard() {
  const { user } = useAuth();

  if (user?.role === 'manager') return <ManagerDashboard />;
  if (user?.role === 'team-lead') return <LeadDashboard />;
  return <MemberDashboard />;
}
```

## Security Considerations

1. **Backend Validation**: Always validate permissions on the backend - RBAC provides UI-level access control
2. **Token Validation**: Tokens stored securely in cookies with httpOnly flag
3. **Route Protection**: All routes with `ProtectedRoute` redirect unauthenticated users to `/login`
4. **Permission Caching**: Permission checks use memoized functions for performance

## Future Enhancements

1. **Dynamic Permissions**: Load permissions from backend API
2. **Granular Access Control**: Add department-specific restrictions
3. **Activity Logging**: Track permission-based actions
4. **Permission Requests**: Allow users to request elevated permissions
5. **Time-Based Access**: Temporary elevated permissions for specific tasks

## Troubleshooting

### User Can't Access Page
- Check `ProtectedRoute` wrapper and required role/permission
- Verify user's role in authentication context
- Check browser console for redirect logs

### Menu Items Not Showing
- Verify `useAuth()` hook is returning user with role
- Check `Sidebar.tsx` permission checks
- Confirm role values match RBAC definitions

### Permission Check Not Working
- Ensure `hasPermission()` function is imported from `rbac.ts`
- Verify role is cast to `UserRole` type
- Check permission name spelling matches `Permission` interface

## Demo Workflow

1. **Start Dev Server**
   ```bash
   npm run dev
   ```

2. **Login as Manager**
   - See all menu items
   - Access all pages
   - Can manage teams and settings

3. **Logout and Login as Team Lead**
   - Settings menu hidden
   - Can access reports and team management
   - Cannot access system settings

4. **Logout and Login as Team Member**
   - Limited navigation
   - Dashboard and tasks only
   - Cannot create/delete tasks for others

## References

- RBAC Service: [src/services/rbac.ts](src/services/rbac.ts)
- Protected Routes: [src/components/ProtectedRoute.tsx](src/components/ProtectedRoute.tsx)
- Conditional Rendering: [src/components/ui/CanAccess.tsx](src/components/ui/CanAccess.tsx)
- Updated Sidebar: [src/components/layout/Sidebar.tsx](src/components/layout/Sidebar.tsx)
