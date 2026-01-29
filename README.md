# ERP Frontend

A professional, production-ready Enterprise Resource Planning (ERP) frontend built with Next.js, React, TypeScript, Tailwind CSS, and Ant Design.

## Features

- ✅ **Authentication System** - Secure login with JWT token management
- ✅ **API Integration** - Centralized Axios client with interceptors
- ✅ **Dashboard** - Real-time KPI cards, sales charts, and transaction tables
- ✅ **Error Handling** - Comprehensive error boundaries and fallback UI
- ✅ **Loading States** - Skeleton loaders for better UX
- ✅ **Responsive Design** - Mobile-first approach with Tailwind CSS
- ✅ **Type Safety** - Full TypeScript support
- ✅ **Scalable Architecture** - Modular, reusable components and services

## Tech Stack

- **Frontend Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Ant Design
- **HTTP Client**: Axios
- **State Management**: React Context API + Custom Hooks
- **Token Management**: js-cookie & localStorage

## Project Structure

```
src/
├── app/                      # Next.js app directory
│   ├── dashboard/           # Dashboard page
│   ├── login/              # Login page
│   ├── layout.tsx          # Root layout with AuthProvider
│   └── page.tsx            # Root redirect
├── components/
│   ├── layout/             # Layout components
│   │   ├── MainLayout.tsx
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   └── ui/                 # Reusable UI components
│       ├── KPICard.tsx
│       ├── SalesChart.tsx
│       ├── TransactionsTable.tsx
│       └── ErrorFallback.tsx
├── context/
│   └── auth.context.tsx    # Authentication context
├── hooks/
│   └── useDashboard.ts     # Dashboard data hook
├── modules/
│   ├── dashboard/          # Dashboard module (expandable)
│   └── auth/              # Auth module (expandable)
├── services/
│   ├── api.ts             # Axios instance & interceptors
│   ├── auth.service.ts    # Authentication service
│   └── dashboard.service.ts # Dashboard API calls
└── types/
    └── (custom types)
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your backend API URL:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - Default login credentials (for demo):
     - Email: `demo@example.com`
     - Password: `password123`

## Development

### Running the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
npm start
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

## API Integration Guide

### Authentication

All protected API requests automatically include the JWT token in the `Authorization` header:

```typescript
Authorization: Bearer <token>
```

The token is stored in both `localStorage` and cookies for redundancy.

### Error Handling

The API client handles the following scenarios:

- **401 Unauthorized**: Clears token and redirects to login
- **403 Forbidden**: Shows permission error message
- **500 Server Error**: Shows server error message
- **Network Errors**: Shows network connectivity message

### Making API Calls

Use the centralized API client:

```typescript
import api from '@/services/api';

// GET request
const response = await api.get('/endpoint');

// POST request
const response = await api.post('/endpoint', data);

// PUT request
const response = await api.put('/endpoint', data);

// DELETE request
const response = await api.delete('/endpoint');
```

## Service Layer

### Authentication Service (`auth.service.ts`)

Handles user login, logout, and token management:

```typescript
import { login, logout, getAuthToken, isAuthenticated } from '@/services/auth.service';

// Login
const response = await login({ email: 'user@example.com', password: 'password' });

// Check if authenticated
if (isAuthenticated()) {
  // User is logged in
}

// Logout
await logout();
```

### Dashboard Service (`dashboard.service.ts`)

Fetches dashboard data:

```typescript
import {
  fetchDashboardData,
  fetchDashboardSummary,
  fetchSalesChart,
  fetchTransactions,
} from '@/services/dashboard.service';

// Fetch all dashboard data
const data = await fetchDashboardData();

// Fetch individual sections
const summary = await fetchDashboardSummary();
const chart = await fetchSalesChart();
const transactions = await fetchTransactions();
```

## Hooks

### useAuth

Access authentication state and methods:

```typescript
import { useAuth } from '@/context/auth.context';

export function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  return (
    <div>
      {isAuthenticated && <p>Welcome, {user?.name}!</p>}
    </div>
  );
}
```

### useDashboard

Manage dashboard data:

```typescript
import { useDashboard } from '@/hooks/useDashboard';

export function DashboardWidget() {
  const {
    summary,
    salesChart,
    transactions,
    isLoading,
    error,
    retry,
  } = useDashboard();
  
  return (
    <>
      {isLoading && <Skeleton />}
      {error && <ErrorFallback onRetry={retry} />}
      {summary && <KPICard data={summary} />}
    </>
  );
}
```

## Backend API Requirements

The frontend expects the following API endpoints:

### Authentication

```
POST   /auth/login              - Login user
POST   /auth/logout             - Logout user
GET    /auth/me                 - Get current user
```

### Dashboard

```
GET    /dashboard/summary       - Get KPI summary
GET    /dashboard/sales-chart   - Get sales chart data
GET    /dashboard/transactions  - Get recent transactions
```

### Response Format

**Success Response:**
```json
{
  "status": "success",
  "data": { /* response data */ }
}
```

**Error Response:**
```json
{
  "status": "error",
  "message": "Error message",
  "code": "ERROR_CODE"
}
```

## Adding New Modules

To add a new feature/module:

1. **Create module folder**
   ```
   src/modules/my-feature/
   ```

2. **Create service**
   ```typescript
   // src/services/my-feature.service.ts
   import api from './api';
   
   export async function fetchData() {
     return api.get('/my-feature');
   }
   ```

3. **Create hook** (if needed)
   ```typescript
   // src/hooks/useMyFeature.ts
   export function useMyFeature() {
     const [data, setData] = useState(null);
     // implementation
   }
   ```

4. **Create components**
   ```typescript
   // src/components/MyFeature.tsx
   import { useMyFeature } from '@/hooks/useMyFeature';
   ```

5. **Create page**
   ```typescript
   // src/app/my-feature/page.tsx
   export default function MyFeaturePage() {
     return <MyFeature />;
   }
   ```

## Performance Optimization

- **Code Splitting**: Next.js automatically splits code by route
- **Image Optimization**: Use Next.js Image component
- **Lazy Loading**: Components are lazy loaded as needed
- **Skeleton Loaders**: Provides better perceived performance
- **Error Boundaries**: Prevents entire app from crashing

## Security Best Practices

✅ **Implemented:**
- JWT token management with secure storage
- CORS handling via backend
- Input validation in forms
- Error boundaries for sensitive operations

✅ **Recommended for Production:**
- Use httpOnly cookies for token storage
- Implement CSRF protection
- Add rate limiting on login attempts
- Use HTTPS only
- Implement session timeout
- Add two-factor authentication

## Troubleshooting

### API Connection Issues

1. Verify backend is running
2. Check `NEXT_PUBLIC_API_BASE_URL` in `.env.local`
3. Check browser console for CORS errors
4. Ensure backend is properly configured for CORS

### Login Issues

1. Verify credentials are correct
2. Check network tab for API response
3. Clear localStorage and cookies
4. Check backend logs for authentication errors

### Data Not Loading

1. Check browser console for errors
2. Verify API endpoints exist on backend
3. Check network tab for API calls
4. Verify authentication token is valid

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Check browser console for errors
4. Verify backend API is running and responding correctly

---

**Built with ❤️ for enterprise software**
