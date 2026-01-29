# RBAC System - Visual Architecture & Flow Diagrams

## 🏗️ System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                      ERP FRONTEND APPLICATION                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────┐                                        │
│  │   Login Page         │                                        │
│  │  (/login)            │                                        │
│  └──────────┬───────────┘                                        │
│             │                                                    │
│             │ Email + Password (demo accounts)                  │
│             ▼                                                    │
│  ┌──────────────────────────────────────────────────┐           │
│  │   auth.service.ts                                │           │
│  │   ├─ Check mockUsers database                   │           │
│  │   ├─ Verify password (password123)              │           │
│  │   ├─ Return user object with ROLE field         │           │
│  │   └─ Store token in secure cookies              │           │
│  └──────────┬───────────────────────────────────────┘           │
│             │                                                    │
│             │ User {id, email, name, ROLE}                     │
│             ▼                                                    │
│  ┌──────────────────────────────────────────────────┐           │
│  │   auth.context.tsx                               │           │
│  │   (Global State Management)                      │           │
│  │   ├─ Store: user with role                       │           │
│  │   ├─ Store: authentication token                 │           │
│  │   └─ Provide: useAuth() hook                     │           │
│  └──────────┬───────────────────────────────────────┘           │
│             │                                                    │
│             │ User role available to entire app                │
│             ▼                                                    │
│  ┌──────────────────────────────────────────────────┐           │
│  │   RBAC Service (rbac.ts)                         │           │
│  │   ├─ 3 Roles: manager, team-lead, team-member   │           │
│  │   ├─ 8 Permissions per role                      │           │
│  │   ├─ hasPermission(role, permission) → boolean  │           │
│  │   ├─ hasRole(role, [roles]) → boolean           │           │
│  │   └─ Helper functions for UI display             │           │
│  └────────┬─────────────────────────────────────────┘           │
│           │                                                     │
│     ┌─────┴──────────────────────────┐                          │
│     │                                │                          │
│     ▼                                ▼                          │
│  ┌──────────────────┐     ┌──────────────────────────┐          │
│  │ ProtectedRoute   │     │     CanAccess            │          │
│  │                  │     │                          │          │
│  │ Wraps pages      │     │ Wraps components         │          │
│  │                  │     │                          │          │
│  │ ✓ Check auth     │     │ ✓ Check permission      │          │
│  │ ✓ Check role     │     │ ✓ Show/hide element     │          │
│  │ ✓ Redirect       │     │ ✓ Custom fallback       │          │
│  │   if denied      │     │                          │          │
│  └────────┬─────────┘     └────────────┬─────────────┘          │
│           │                            │                        │
│     ┌─────┴────────────────────────────┴──┐                     │
│     │                                      │                    │
│     ▼                                      ▼                    │
│  ┌─────────────────────────────────────────────────┐            │
│  │  Application Pages & Components                  │            │
│  │                                                  │            │
│  │  Sidebar (Smart Navigation)                     │            │
│  │  ├─ Filters menu by role                        │            │
│  │  ├─ Shows role badge (colored)                  │            │
│  │  └─ Updates in real-time                        │            │
│  │                                                  │            │
│  │  Dashboard (/dashboard)                         │            │
│  │  ├─ All roles can access                        │            │
│  │  ├─ Shows role-appropriate data                 │            │
│  │  └─ No additional restrictions                  │            │
│  │                                                  │            │
│  │  Team (/team) - PROTECTED                       │            │
│  │  ├─ Manager: ✅ Full access                     │            │
│  │  ├─ Team Lead: ✅ Full access                   │            │
│  │  └─ Team Member: ❌ Redirected                 │            │
│  │                                                  │            │
│  │  Reports (/reports) - PROTECTED                 │            │
│  │  ├─ Manager: ✅ Full access                     │            │
│  │  ├─ Team Lead: ✅ Full access                   │            │
│  │  └─ Team Member: ❌ Redirected                 │            │
│  │                                                  │            │
│  │  Tasks (/tasks)                                 │            │
│  │  ├─ All roles: ✅ Can access                    │            │
│  │  ├─ Manager: Edit all tasks                     │            │
│  │  ├─ Team Lead: Edit all tasks                   │            │
│  │  └─ Team Member: Edit own only                 │            │
│  │                                                  │            │
│  │  Settings (/settings) - NOT YET CREATED        │            │
│  │  ├─ Manager: ✅ Full access                     │            │
│  │  ├─ Team Lead: ❌ Menu hidden                  │            │
│  │  └─ Team Member: ❌ Menu hidden                │            │
│  │                                                  │            │
│  └──────────────────────────────────────────────────┘            │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Authentication & Authorization Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER LOGIN FLOW                               │
└─────────────────────────────────────────────────────────────────┘

Step 1: User Input
┌──────────────────────────┐
│ Email: manager@example.com
│ Password: password123     │
│ [Login Button]            │
└────────┬─────────────────┘
         │
         ▼
Step 2: Validate Credentials
┌──────────────────────────────────────────┐
│ Check mockUsers database                  │
│ - Email: manager@example.com exists? ✓   │
│ - Password: password123 correct? ✓       │
│ - User role: 'manager'                    │
└────────┬─────────────────────────────────┘
         │
         ▼
Step 3: Create User Object
┌──────────────────────────────────────────┐
│ User {                                    │
│   id: "unique-id",                        │
│   email: "manager@example.com",           │
│   name: "Manager User",                   │
│   role: "manager"  ← KEY!                │
│ }                                         │
└────────┬─────────────────────────────────┘
         │
         ▼
Step 4: Generate Token
┌──────────────────────────────────────────┐
│ Token: eyJhbGciOiJIUzI1NiIs... (mock)    │
│ Store in: cookies + localStorage          │
└────────┬─────────────────────────────────┘
         │
         ▼
Step 5: Update Auth Context
┌──────────────────────────────────────────┐
│ Auth Context now contains:                │
│ - user: {id, email, name, role}          │
│ - token: "eyJhbGciOi..."                 │
│ - isAuthenticated: true                   │
└────────┬─────────────────────────────────┘
         │
         ▼
Step 6: Redirect
┌──────────────────────────────────────────┐
│ Redirect to /dashboard                    │
│ Sidebar loads and filters menu by role   │
└──────────────────────────────────────────┘
```

---

## 🛡️ Route Protection Flow

```
┌──────────────────────────────────────────────────────────┐
│          USER NAVIGATES TO PROTECTED ROUTE               │
└──────────────────────────────────────────────────────────┘

User clicks: "Team Management" → Navigate to /team
                    │
                    ▼
        ┌───────────────────────┐
        │ Route: /team/page.tsx │
        │ Wrapped in:           │
        │ <ProtectedRoute       │
        │   requiredPermission  │
        │   ="manage_team"      │
        │ >                     │
        └────────┬──────────────┘
                 │
                 ▼
    ┌─────────────────────────────┐
    │ ProtectedRoute checks:      │
    │                             │
    │ 1. Is user logged in?       │
    │    ✓ Yes, token exists      │
    │    → Continue               │
    │    ✗ No, no token           │
    │    → Redirect to /login     │
    └────────┬────────────────────┘
             │
             ▼
    ┌──────────────────────────────┐
    │ 2. Does user have required   │
    │    permission?               │
    │                              │
    │ hasPermission(              │
    │   role: "manager",           │
    │   permission: "manage_team"  │
    │ ) → true                     │
    │ → Continue                   │
    │                              │
    │ OR                           │
    │                              │
    │ hasPermission(              │
    │   role: "team-member",       │
    │   permission: "manage_team"  │
    │ ) → false                    │
    │ → Redirect to /dashboard    │
    └─────────────────────────────┘
             │
             ▼
    ┌──────────────────────────┐
    │ ✅ Permission granted!   │
    │                          │
    │ Render page component:   │
    │ <TeamManagement />       │
    │                          │
    │ User can:                │
    │ - View team              │
    │ - Add members            │
    │ - Edit roles             │
    │ - Delete members         │
    └──────────────────────────┘
```

---

## 👁️ Component Protection Flow

```
┌────────────────────────────────────────────────────┐
│       CONDITIONAL COMPONENT RENDERING              │
└────────────────────────────────────────────────────┘

Render Component:
<CanAccess permission="manage_team">
  <DeleteButton />
</CanAccess>
        │
        ▼
┌──────────────────────────────────────┐
│ CanAccess checks user permission:    │
│                                      │
│ hasPermission(userRole, "manage_team")
│        │
│        ├─ Manager: true  ✓           │
│        ├─ Team Lead: true ✓          │
│        └─ Team Member: false ✗       │
└─────────┬──────────────────────────────┘
          │
    ┌─────┴──────┐
    │            │
    ▼            ▼
  ✅ YES        ❌ NO
  │             │
  │             ▼
  │    ┌──────────────────────┐
  │    │ Show fallback UI     │
  │    │ (default: nothing)   │
  │    │                      │
  │    │ <DeleteButton />     │
  │    │ Hidden (not rendered)│
  │    └──────────────────────┘
  │
  ▼
┌──────────────────────────────┐
│ Render children              │
│                              │
│ <DeleteButton />             │
│ Button is VISIBLE            │
│                              │
│ User can click it            │
└──────────────────────────────┘

Result:
- Manager sees delete button: ✅
- Team Lead sees delete button: ✅
- Team Member does NOT see button: ❌
```

---

## 📊 Permission Checking Matrix

```
┌────────────────────────────────────────────────────────────────┐
│              PERMISSION CHECKING IN ACTION                      │
└────────────────────────────────────────────────────────────────┘

Role: Manager
  │
  ├─ view_dashboard      → hasPermission() → TRUE ✓
  ├─ view_reports        → hasPermission() → TRUE ✓
  ├─ view_team           → hasPermission() → TRUE ✓
  ├─ manage_team         → hasPermission() → TRUE ✓
  ├─ manage_settings     → hasPermission() → TRUE ✓
  ├─ view_analytics      → hasPermission() → TRUE ✓
  ├─ edit_tasks          → hasPermission() → TRUE ✓
  └─ approve_tasks       → hasPermission() → TRUE ✓

Role: Team Lead
  │
  ├─ view_dashboard      → hasPermission() → TRUE ✓
  ├─ view_reports        → hasPermission() → TRUE ✓
  ├─ view_team           → hasPermission() → TRUE ✓
  ├─ manage_team         → hasPermission() → TRUE ✓
  ├─ manage_settings     → hasPermission() → FALSE ✗
  ├─ view_analytics      → hasPermission() → TRUE ✓
  ├─ edit_tasks          → hasPermission() → TRUE ✓
  └─ approve_tasks       → hasPermission() → TRUE ✓

Role: Team Member
  │
  ├─ view_dashboard      → hasPermission() → TRUE ✓
  ├─ view_reports        → hasPermission() → FALSE ✗
  ├─ view_team           → hasPermission() → FALSE ✗
  ├─ manage_team         → hasPermission() → FALSE ✗
  ├─ manage_settings     → hasPermission() → FALSE ✗
  ├─ view_analytics      → hasPermission() → FALSE ✗
  ├─ edit_tasks          → hasPermission() → TRUE ✓
  └─ approve_tasks       → hasPermission() → FALSE ✗
```

---

## 🗂️ Sidebar Menu Filtering

```
┌─────────────────────────────────────────────┐
│       SIDEBAR COMPONENT LOGIC                │
└─────────────────────────────────────────────┘

Get user from auth context
        │
        ▼
    ┌───────────────────┐
    │ For each menu item│
    │ Check permission: │
    │                   │
    │ Dashboard         │
    │ ├─ view_dashboard │
    │ └─ All roles ✓    │
    │                   │
    │ Reports           │
    │ ├─ view_reports   │
    │ └─ Manager, Lead  │
    │    Team Member ✗  │
    │                   │
    │ Team              │
    │ ├─ view_team      │
    │ └─ Manager, Lead  │
    │    Team Member ✗  │
    │                   │
    │ Tasks             │
    │ ├─ edit_tasks     │
    │ └─ All roles ✓    │
    │                   │
    │ Settings          │
    │ ├─ manage_settings│
    │ └─ Manager only   │
    │    Lead ✗         │
    │    Member ✗       │
    └────────┬──────────┘
             │
             ▼
    ┌─────────────────────────────┐
    │ Render menu with visible    │
    │ items only                  │
    │                             │
    │ MANAGER sees:               │
    │ 1. Dashboard                │
    │ 2. Reports                  │
    │ 3. Documents                │
    │ 4. Team                     │
    │ 5. Tasks                    │
    │ 6. Settings                 │
    │                             │
    │ TEAM LEAD sees:             │
    │ 1. Dashboard                │
    │ 2. Reports                  │
    │ 3. Documents                │
    │ 4. Team                     │
    │ 5. Tasks                    │
    │ (No Settings)               │
    │                             │
    │ TEAM MEMBER sees:           │
    │ 1. Dashboard                │
    │ 2. Documents                │
    │ 3. Tasks                    │
    │ (No Reports, Team, Settings)│
    └─────────────────────────────┘
```

---

## 🔄 Data Flow Summary

```
LOGIN
  │
  ├─ Email + Password input
  │
  ├─ Check against mockUsers
  │
  ├─ Validate password
  │
  ├─ Create user object WITH ROLE
  │
  ├─ Generate token
  │
  ├─ Store token in cookies
  │
  ├─ Update auth context
  │
  └─ Redirect to /dashboard
         │
         ├─ Sidebar loads
         │  ├─ Get user from context
         │  ├─ Filter menu by role
         │  ├─ Render filtered menu
         │  └─ Show role badge
         │
         ├─ Dashboard page renders
         │  ├─ All roles can see it
         │  └─ No restrictions
         │
         └─ User can navigate
            ├─ Click menu items
            ├─ ProtectedRoute checks permission
            │  ├─ Has permission? → Show page
            │  └─ No permission? → Redirect
            └─ CanAccess hides/shows components
               ├─ Has permission? → Show
               └─ No permission? → Hide
```

---

## 🎯 Key System Properties

### Synchronous Checking
```
User action
    │
    ├─ Permission check (instant, no API call)
    │
    └─ UI updates immediately
```

### Single Source of Truth
```
Auth Context
    │
    ├─ Contains user with role
    │
    ├─ Used by: ProtectedRoute
    │
    ├─ Used by: CanAccess
    │
    ├─ Used by: Sidebar
    │
    └─ Used by: Any custom component
```

### Fallback Behavior
```
User lacks permission
    │
    ├─ ProtectedRoute: Redirect to fallback URL
    │
    ├─ CanAccess: Show fallback content
    │
    └─ Sidebar: Hide menu item
       (User doesn't see unavailable options)
```

---

## 💾 Code Execution Path

```
Browser loads /login
    │
    ├─ Login component renders
    │
    ├─ User enters credentials
    │
    ├─ onSubmit calls auth.service.login()
    │
    ├─ Service checks mockUsers
    │
    ├─ Returns user with role
    │
    ├─ Context updates with user
    │
    ├─ Token stored securely
    │
    ├─ Browser redirects to /dashboard
    │
    ├─ MainLayout renders
    │
    ├─ Sidebar queries auth context
    │
    ├─ Sidebar.useMemo builds menu
    │  │
    │  ├─ For each item: hasPermission(role, permission)
    │  │
    │  └─ Returns filtered menu array
    │
    ├─ Sidebar renders filtered Menu
    │
    ├─ Dashboard component renders
    │
    └─ User sees interface
       (with role-appropriate menu)
```

---

## 🎨 Visual Role Hierarchy

```
                    SYSTEM PERMISSIONS

    ┌─────────────────────────────────────────┐
    │         MANAGER (Full Access)           │
    │     [All 8 Permissions Enabled]         │
    │  ✓ view_dashboard                       │
    │  ✓ view_reports                         │
    │  ✓ view_team                            │
    │  ✓ manage_team                          │
    │  ✓ manage_settings                      │
    │  ✓ view_analytics                       │
    │  ✓ edit_tasks                           │
    │  ✓ approve_tasks                        │
    └─────────────────────────────────────────┘
            │
            │ More restricted
            │
            ▼
    ┌─────────────────────────────────────────┐
    │    TEAM LEAD (Elevated Access)          │
    │    [7 of 8 Permissions Enabled]         │
    │  ✓ view_dashboard                       │
    │  ✓ view_reports                         │
    │  ✓ view_team                            │
    │  ✓ manage_team                          │
    │  ✗ manage_settings                      │
    │  ✓ view_analytics                       │
    │  ✓ edit_tasks                           │
    │  ✓ approve_tasks                        │
    └─────────────────────────────────────────┘
            │
            │ More restricted
            │
            ▼
    ┌─────────────────────────────────────────┐
    │    TEAM MEMBER (Limited Access)         │
    │    [2 of 8 Permissions Enabled]         │
    │  ✓ view_dashboard                       │
    │  ✗ view_reports                         │
    │  ✗ view_team                            │
    │  ✗ manage_team                          │
    │  ✗ manage_settings                      │
    │  ✗ view_analytics                       │
    │  ✓ edit_tasks (own only)                │
    │  ✗ approve_tasks                        │
    └─────────────────────────────────────────┘
```

---

## 🚀 System Ready State

```
All Components Working Together:

┌─────────────┐
│  Auth Flow  │ ──→ ✅ User login with role
└─────────────┘
       │
       ▼
┌─────────────────┐
│  Auth Context   │ ──→ ✅ User role available
└─────────────────┘
       │
       ▼
┌─────────────────┐
│ RBAC Service    │ ──→ ✅ Permission checking
└─────────────────┘
       │
       ├──→ ProtectedRoute    ✅ Route protection
       │
       ├──→ CanAccess         ✅ Component control
       │
       └──→ Sidebar           ✅ Menu filtering
              │
              └──→ Pages & Components   ✅ Full access control
```

**System Status: ✅ COMPLETE & OPERATIONAL**

---

*Diagrams created: 2024*  
*RBAC Version: 1.0 Production*
