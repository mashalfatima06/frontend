# RBAC Testing Guide - Quick Reference

## Demo Accounts

### Manager Account
```
Email: manager@example.com
Password: password123
Badge: Manager (Blue)
Access: Everything
```

### Team Lead Account
```
Email: lead@example.com
Password: password123
Badge: Team Lead (Orange)
Access: Dashboard, Reports, Team, Tasks (but not Settings)
```

### Team Member Account
```
Email: member@example.com
Password: password123
Badge: Team Member (Gray)
Access: Dashboard and Tasks only
```

## Access Tests

### Test 1: Sidebar Menu Items
**Manager Login:**
- ✅ Dashboard
- ✅ Reports
- ✅ Documents
- ✅ Team
- ✅ Tasks
- ✅ Settings

**Team Lead Login:**
- ✅ Dashboard
- ✅ Reports
- ✅ Documents
- ✅ Team
- ✅ Tasks
- ❌ Settings (Hidden)

**Team Member Login:**
- ✅ Dashboard
- ✅ Documents
- ✅ Tasks
- ❌ Reports (Hidden)
- ❌ Team (Hidden)
- ❌ Settings (Hidden)

### Test 2: Page Access
| Page | Manager | Team Lead | Team Member |
|------|---------|-----------|------------|
| `/dashboard` | ✅ | ✅ | ✅ |
| `/reports` | ✅ | ✅ | ❌ Redirects |
| `/team` | ✅ | ✅ | ❌ Redirects |
| `/tasks` | ✅ | ✅ | ✅ |

### Test 3: Button Availability
**Team Management Page (/team)**
- Manager: Can add/edit/delete members ✅
- Team Lead: Can add/edit/delete members ✅
- Team Member: Cannot access page ❌

**Reports Page (/reports)**
- Manager: Can view and export ✅
- Team Lead: Can view and export ✅
- Team Member: Cannot access page ❌

**Tasks Page (/tasks)**
- Manager: Can manage all tasks ✅
- Team Lead: Can manage all tasks ✅
- Team Member: Can manage only own tasks ⚠️

## Step-by-Step Test Process

### 1. Test Manager Role

```
1. Open http://localhost:3000/login
2. Enter: manager@example.com / password123
3. Click Login → Should redirect to /dashboard
4. Verify:
   - Sidebar shows "Manager" badge (blue)
   - All menu items visible
   - Can click "Team" → Team management page loads
   - Can click "Reports" → Reports page loads
   - Can click "Settings" (if available) → Settings page loads
5. Try /team page → Should load ✅
6. Try /reports page → Should load ✅
```

### 2. Test Team Lead Role

```
1. Click "Settings" dropdown → "Logout"
2. Enter: lead@example.com / password123
3. Click Login → Should redirect to /dashboard
4. Verify:
   - Sidebar shows "Team Lead" badge (orange)
   - "Settings" menu item is HIDDEN
   - Can click "Team" → Team management page loads ✅
   - Can click "Reports" → Reports page loads ✅
   - Try /settings directly → Should redirect to dashboard ❌
```

### 3. Test Team Member Role

```
1. Click "Settings" dropdown → "Logout"
2. Enter: member@example.com / password123
3. Click Login → Should redirect to /dashboard
4. Verify:
   - Sidebar shows "Team Member" badge (gray)
   - "Team" menu item is HIDDEN
   - "Reports" menu item is HIDDEN
   - "Settings" menu item is HIDDEN
   - Can click "Dashboard" → Loads ✅
   - Can click "Tasks" → Loads ✅
   - Try /team directly → Shows 404/redirects ❌
   - Try /reports directly → Shows 404/redirects ❌
```

## Expected Behavior Details

### Sidebar Display

**Manager sees:**
```
[ERP System Logo]
    Dashboard
    Reports ← Only visible
    Documents
    Team ← Only visible
    Tasks
    Settings ← Only visible
    
[Avatar] Manager (blue badge)
```

**Team Lead sees:**
```
[ERP System Logo]
    Dashboard
    Reports ← Visible
    Documents
    Team ← Visible
    Tasks
    (No Settings)
    
[Avatar] Team Lead (orange badge)
```

**Team Member sees:**
```
[ERP System Logo]
    Dashboard
    Documents
    Tasks
    (No Reports)
    (No Team)
    (No Settings)
    
[Avatar] Team Member (gray badge)
```

### Permission Checks

**view_dashboard:**
- Manager: ✅
- Team Lead: ✅
- Team Member: ✅

**view_reports:**
- Manager: ✅
- Team Lead: ✅
- Team Member: ❌

**view_team:**
- Manager: ✅
- Team Lead: ✅
- Team Member: ❌

**manage_team:**
- Manager: ✅
- Team Lead: ✅
- Team Member: ❌

**manage_settings:**
- Manager: ✅
- Team Lead: ❌
- Team Member: ❌

**view_analytics:**
- Manager: ✅
- Team Lead: ✅
- Team Member: ❌

**edit_tasks:**
- Manager: ✅
- Team Lead: ✅
- Team Member: ✅ (own only)

**approve_tasks:**
- Manager: ✅
- Team Lead: ✅
- Team Member: ❌

## Console Debugging

Open browser DevTools (F12) and check:

```javascript
// Check current user in console
// (after logging in)

// This should show the current user with role
// Look for:
// {
//   id: "...",
//   email: "...",
//   name: "...",
//   role: "manager" | "team-lead" | "team-member"
// }
```

## Common Issues & Solutions

### Issue: Settings visible for Team Lead
**Solution:** Check `Sidebar.tsx` - hasPermission call should be checking `manage_settings`

### Issue: Team Member can access /team page
**Solution:** ProtectedRoute wrapper in `/team/page.tsx` should require `manage_team` permission

### Issue: Can't see color-coded badges
**Solution:** Check that `getRoleColor()` function is imported in `Sidebar.tsx`

### Issue: Menu items not filtering
**Solution:** Make sure auth context is loaded before Sidebar renders (check `useMemo` dependency array)

## Performance Testing

### Cold Start (First Load)
- Manager: Should load in ~1-2s
- Team Lead: Should load in ~1-2s (fewer menu items)
- Team Member: Should load slightly faster (minimal menu)

### Navigation
- Switching pages should be instant
- Permission checks happen in-browser (no API calls)

### Permission Checks
- All permission checks are synchronous
- No performance impact from RBAC system

## Completion Checklist

- [ ] Manager can access all pages
- [ ] Team Lead cannot access Settings
- [ ] Team Member cannot access Team or Reports
- [ ] Sidebar shows correct badge color for each role
- [ ] Menu items filter correctly
- [ ] ProtectedRoute redirects unauthorized users
- [ ] CanAccess components hide unauthorized buttons
- [ ] Tasks show role-based edit restrictions
- [ ] Team page loads with team data
- [ ] Reports page loads with analytics

---

All tests passing? Your RBAC system is ready for production! 🎉
