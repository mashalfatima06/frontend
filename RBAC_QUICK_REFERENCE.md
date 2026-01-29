# RBAC Quick Reference Card

## 🎯 Demo Accounts

```
Manager     → manager@example.com     / password123
Team Lead   → lead@example.com        / password123
Team Member → member@example.com      / password123
```

## 🔐 What Each Role Can Access

### Manager 🔑
- ✅ Dashboard (full KPIs)
- ✅ Reports (analytics)
- ✅ Team (management)
- ✅ Tasks (all)
- ✅ Settings
- ✅ Documents

### Team Lead 👔
- ✅ Dashboard (team KPIs)
- ✅ Reports (analytics)
- ✅ Team (management)
- ✅ Tasks (all)
- ❌ Settings
- ✅ Documents

### Team Member 👤
- ✅ Dashboard (personal)
- ✅ Tasks (own only)
- ✅ Documents
- ❌ Reports
- ❌ Team
- ❌ Settings

## 📝 Code Usage

### Protect a Page
```typescript
<ProtectedRoute requiredRole="manager">
  <PageContent />
</ProtectedRoute>

<ProtectedRoute requiredPermission="manage_team">
  <PageContent />
</ProtectedRoute>
```

### Show/Hide Components
```typescript
<CanAccess permission="manage_team">
  <DeleteButton />
</CanAccess>

<CanAccess role={['manager', 'team-lead']}>
  <LeadFeature />
</CanAccess>
```

### Check Permissions Manually
```typescript
import { hasPermission } from '@/services/rbac';
import { useAuth } from '@/context/auth.context';

const { user } = useAuth();
if (hasPermission(user.role, 'manage_settings')) {
  // Show setting management UI
}
```

## 📊 8 Core Permissions

1. **view_dashboard** - See KPI cards
2. **view_reports** - Access analytics
3. **view_team** - View team members
4. **manage_team** - Add/edit/delete team
5. **manage_settings** - Configure system
6. **view_analytics** - View metrics
7. **edit_tasks** - Create/edit tasks
8. **approve_tasks** - Approve task completion

## 🔀 Permission Matrix

```
Permission         | Manager | Lead | Member
view_dashboard     |    ✓    |  ✓   |   ✓
view_reports       |    ✓    |  ✓   |   ✗
view_team          |    ✓    |  ✓   |   ✗
manage_team        |    ✓    |  ✓   |   ✗
manage_settings    |    ✓    |  ✗   |   ✗
view_analytics     |    ✓    |  ✓   |   ✗
edit_tasks         |    ✓    |  ✓   |   ✓
approve_tasks      |    ✓    |  ✓   |   ✗
```

## 🗂️ Key Files

| File | Purpose |
|------|---------|
| `src/services/rbac.ts` | RBAC definitions |
| `src/components/ProtectedRoute.tsx` | Route protection |
| `src/components/ui/CanAccess.tsx` | Component control |
| `src/components/layout/Sidebar.tsx` | Smart navigation |
| `src/app/team/page.tsx` | Team management |
| `src/app/reports/page.tsx` | Analytics |
| `src/app/tasks/page.tsx` | Task management |

## 🧪 Testing URLs

```
/login          - Login page
/dashboard      - Home (all roles)
/team           - Team mgmt (manager/lead only)
/reports        - Analytics (manager/lead only)
/tasks          - Tasks (all roles)
/documents      - Documents (all roles)
```

## ⚡ Helper Functions

```typescript
// From rbac.ts
hasPermission(role, 'permission_name')
hasRole(role, ['role1', 'role2'])
getRoleDisplayName(role)      // "Manager", "Team Lead", etc
getRoleColor(role)             // "blue", "orange", "gray"
```

## 🎨 Role Colors

- **Manager** → Blue
- **Team Lead** → Orange  
- **Team Member** → Gray

## ✅ Testing Checklist

- [ ] Login as manager → see all menus
- [ ] Login as team lead → Settings hidden
- [ ] Login as team member → Team/Reports hidden
- [ ] Team member cannot access /team
- [ ] Team member cannot access /reports
- [ ] Manager can access /team
- [ ] Manager can access /reports
- [ ] Sidebar shows correct badge color
- [ ] Logout works for all roles
- [ ] Redirects work for unauthorized access

---

**Start testing:** http://localhost:3000/login
