# Architecture Documentation

## System Overview

This ERP Frontend follows a modular, scalable architecture designed for enterprise applications.

```
┌─────────────────────────────────────────────────────┐
│              Browser / Client Layer                 │
├─────────────────────────────────────────────────────┤
│  Pages (Login, Dashboard) + UI Components          │
├─────────────────────────────────────────────────────┤
│  React Context (Auth) + Custom Hooks               │
├─────────────────────────────────────────────────────┤
│  Services Layer (Auth, Dashboard, API)             │
├─────────────────────────────────────────────────────┤
│  Axios Client with Interceptors                    │
├─────────────────────────────────────────────────────┤
│           Backend API (REST/JSON)                  │
└─────────────────────────────────────────────────────┘
```

## Layer Breakdown

### 1. Presentation Layer (Pages & Components)

**Location**: `src/app/` and `src/components/`

Components are split into:
- **Layout Components**: MainLayout, Sidebar, Header
- **UI Components**: KPICard, Charts, Tables
- **Pages**: Dashboard, Login

**Responsibilities**:
- Render UI
- Handle user interactions
- Display data
- Show loading/error states

**Key Files**:
- `src/app/dashboard/page.tsx` - Main dashboard
- `src/app/login/page.tsx` - Authentication
- `src/components/layout/MainLayout.tsx` - Core layout
- `src/components/ui/*.tsx` - Reusable components

### 2. State Management Layer

**Location**: `src/context/` and `src/hooks/`

**Components**:
- **AuthContext**: Global authentication state
- **Custom Hooks**: useAuth, useDashboard
- **React Context API**: Used instead of Redux for simplicity

**Flow**:
```
Component
    ↓
Hook (useAuth, useDashboard)
    ↓
Context (AuthContext)
    ↓
Service Layer
```

**Key Files**:
- `src/context/auth.context.tsx` - Auth provider
- `src/hooks/useDashboard.ts` - Dashboard state
- `src/hooks/useAuth.ts` - Built via context

### 3. Service Layer

**Location**: `src/services/`

**Responsibilities**:
- Encapsulate business logic
- API communication
- Data transformation
- Error handling

**Services**:
1. **api.ts** - Axios instance with interceptors
2. **auth.service.ts** - Authentication logic
3. **dashboard.service.ts** - Dashboard data fetching

**Example Service Pattern**:
```typescript
// src/services/my-feature.service.ts
import api from './api';

export interface MyData {
  id: string;
  name: string;
}

export async function fetchData(): Promise<MyData[]> {
  try {
    const response = await api.get<MyData[]>('/endpoint');
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch');
  }
}
```

### 4. API Client Layer

**Location**: `src/services/api.ts`

**Features**:
- Centralized Axios instance
- Request interceptors (token injection)
- Response interceptors (error handling)
- Automatic retry logic (optional)
- Request/response logging

**Interceptor Flow**:
```
Request
  ↓
[Request Interceptor - Add Auth Token]
  ↓
API Call
  ↓
Response
  ↓
[Response Interceptor - Error Handling]
  ↓
Component
```

## Data Flow

### Authentication Flow

```
User submits login form
    ↓
LoginPage → useAuth.login()
    ↓
auth.service.login()
    ↓
API: POST /auth/login
    ↓
Response: {token, user}
    ↓
Store in localStorage + cookie
    ↓
Update AuthContext
    ↓
Redirect to dashboard
```

### Dashboard Data Flow

```
DashboardPage mounts
    ↓
useDashboard() hook initializes
    ↓
fetchAll() called
    ↓
dashboard.service.fetchDashboardData()
    ↓
Parallel requests:
  - api.get('/dashboard/summary')
  - api.get('/dashboard/sales-chart')
  - api.get('/dashboard/transactions')
    ↓
Response Interceptor checks status
  - 401? Clear auth, redirect to login
  - 403? Show permission error
  - 500? Show server error
    ↓
Update useDashboard state
    ↓
Components re-render with data
```

### Error Handling Flow

```
API Request Error
    ↓
Response Interceptor catches
    ↓
Status check:
  - 401 → clearToken() → redirect /login
  - 403 → reject with permission error
  - 500 → reject with server error
  - Network error → reject with connectivity error
    ↓
Service catches error
    ↓
Component catches error
    ↓
Display ErrorFallback component
    ↓
User clicks retry → retry function called
```

## Component Hierarchy

```
Layout
  ├── Sidebar
  │   ├── Menu Items
  │   └── User Section
  ├── Header
  └── Content
      └── Page (Dashboard)
          ├── Row 1: KPI Cards
          │   ├── KPICard (Revenue)
          │   ├── KPICard (Orders)
          │   ├── KPICard (Customers)
          │   └── KPICard (Conversion)
          ├── Row 2: Chart + Stats
          │   ├── SalesChart
          │   └── QuickStats
          └── Row 3: Transactions
              └── TransactionsTable
```

## State Management Pattern

### Context-based State

```typescript
// Create Context
const Context = createContext<State>();

// Provider Component
export function Provider({ children }) {
  const [state, setState] = useState();
  return (
    <Context.Provider value={{ state, setState }}>
      {children}
    </Context.Provider>
  );
}

// Custom Hook
export function useContext() {
  return useContext(Context);
}

// Usage
function Component() {
  const { state } = useContext();
}
```

## Service Expansion Pattern

When adding new features, follow this pattern:

```
1. Create Service
   └── src/services/feature.service.ts
       - Define interfaces
       - Create API functions
       - Handle errors

2. Create Hook (if needed)
   └── src/hooks/useFeature.ts
       - Manage state
       - Call service
       - Handle loading/error

3. Create Components
   └── src/components/Feature*.tsx
       - Use hook
       - Render UI
       - Handle interactions

4. Create Page
   └── src/app/feature/page.tsx
       - Use components
       - Apply layout
       - Handle auth

5. Add to Navigation
   └── src/components/layout/Sidebar.tsx
       - Add menu item
       - Link to route
```

## API Contract

### Request Format
```typescript
interface ApiRequest {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers: {
    'Content-Type': 'application/json';
    'Authorization': 'Bearer <token>';  // Auto-injected
  };
  body?: object;
}
```

### Response Format
```typescript
interface SuccessResponse<T> {
  status: 'success';
  data: T;
}

interface ErrorResponse {
  status: 'error';
  message: string;
  code?: string;
}
```

## Authentication Flow

### Token Storage
```
localStorage.setItem('erp_auth_token', token)
document.cookie = 'erp_auth_token=' + token
```

### Token Lifecycle
```
1. Login → Request /auth/login
2. Response includes token
3. Store token in localStorage + cookie
4. Attach to future requests
5. On 401 → Clear tokens
6. On 401 → Redirect to login
7. Logout → Clear tokens + request /auth/logout
```

## Error Boundaries

### Global Error Handling
```
API Error
  ↓
Response Interceptor
  ↓
Service Error Handler
  ↓
Component Error Boundary (optional)
  ↓
User sees ErrorFallback
```

### Local Error Handling
```
try-catch in components
  ↓
Show error message
  ↓
Provide retry option
```

## Performance Considerations

### Code Splitting
- Next.js automatically splits by route
- Dynamic imports for large components
- Lazy load components on demand

### Image Optimization
- Use Next.js Image component
- Auto-optimization of sizes
- Lazy loading

### Bundle Size
- Tree-shaking removes unused code
- Dynamic imports reduce initial load
- Ant Design imports tree-shake

## Scalability Patterns

### Adding New Module
```
src/
├── modules/new-feature/
├── services/new-feature.service.ts
├── hooks/useNewFeature.ts
├── components/NewFeature/
└── app/new-feature/page.tsx
```

### Adding Authentication Layers
```
1. Extend AuthContext
2. Add new auth service functions
3. Update API interceptors if needed
4. Create auth pages/components
```

### Adding Data Sources
```
1. Create service for new API
2. Create hooks for state management
3. Create components to display data
4. Integrate into pages
```

## Testing Architecture

### Recommended Testing Stack
```
Unit Tests: Jest
Component Tests: React Testing Library
E2E Tests: Playwright or Cypress
```

### Testing Patterns
```typescript
// Mock API
jest.mock('@/services/api');

// Test hook
import { renderHook } from '@testing-library/react';
const { result } = renderHook(() => useDashboard());

// Test component
import { render } from '@testing-library/react';
render(<KPICard {...props} />);
```

## Security Architecture

### Authentication
- JWT tokens
- Secure storage
- Token refresh support
- 401 handling

### CORS
- Handled by backend
- Credentials included
- Proper headers configured

### Data Protection
- Input validation
- XSS protection (React)
- HTTPS in production
- Secure headers

## Monitoring & Debugging

### Development Tools
- Browser DevTools
- React DevTools
- Network tab
- Console logging

### Production Monitoring
- Error tracking (Sentry)
- Performance monitoring
- Analytics
- Logs aggregation

### Debugging Pattern
```typescript
// Add console logs
console.log('Fetching data:', endpoint);

// Use debugger
debugger;

// Add error logging
console.error('Error:', error);

// Check network tab
// Check Redux DevTools / Context logs
```

---

**This architecture is designed for:**
- ✅ Scalability
- ✅ Maintainability
- ✅ Testability
- ✅ Separation of Concerns
- ✅ Reusability
- ✅ Team Collaboration
